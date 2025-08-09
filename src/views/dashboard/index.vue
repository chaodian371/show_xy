<template>
  <div class="dashboard-container">
    <div class="welcome-banner">
      <div class="welcome-info">
        <h2>欢迎回来，{{ userInfo.name }}</h2>
        <p>{{ userInfo.level }} | {{ userInfo.major }} | 学号: {{ userInfo.studentId }}</p>
        <p>导师：{{ userInfo.tutor }}</p>
      </div>
      <div class="power-overview">
        <p>您的综合实力指数：<span class="power-score">{{ userInfo.powerScore }}</span></p>
        <p>同专业排名：<span class="rank">{{ userInfo.rank }}</span></p>
        <div class="view-toggle">
          <el-radio-group v-model="activeView" size="small">
            <el-radio-button label="sixPowers">六维能力评估雷达图</el-radio-button>
            <el-radio-button label="growthTrack">成长轨迹动态图谱</el-radio-button>
          </el-radio-group>
        </div>
      </div>
    </div>

    <!-- 六力对比视图 -->
    <div v-show="activeView === 'sixPowers'" class="powers-view">
      <div class="powers-container">
        <div class="power-chart-container">
          <div class="panel-header">
            <h3>六维能力评估雷达图</h3>
          </div>
          <div class="panel-body">
            <div class="chart-container">
              <v-chart :option="sixPowersRadarOption" autoresize />
            </div>
          </div>
        </div>

        <div class="powers-details">
          <div v-for="(power, index) in detailedPowers" :key="index" class="power-detail-card" :class="power.className">
            <div class="power-header">
              <h3>{{ power.name }} ({{ power.score }}/100)</h3>
            </div>
            <div class="power-metrics">
              <div v-for="(metric, mIndex) in power.metrics" :key="mIndex" class="power-metric-item">
                <div class="metric-label">{{ metric.label }}</div>
                <div class="metric-value">{{ metric.value }}</div>
                <div v-if="metric.progress" class="metric-progress">
                  <el-progress
                    :percentage="metric.progress" 
                      :color="power.color"
                      :show-text="false"
                      :stroke-width="8"
                  />
                </div>
                <div v-if="metric.segments" class="metric-segments">
                  <div v-for="(segment, sIndex) in metric.segments" :key="sIndex" 
                       class="segment" :style="{ width: segment.width + '%', backgroundColor: segment.color }">
                    {{ segment.label }} {{ segment.value }}
                </div>
              </div>
            </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 成长轨迹动态图谱视图 -->
    <div v-show="activeView === 'growthTrack'" class="growth-view">
      <div class="student-info">
        <p>当前综合能力指数: <span class="score-highlight">{{ userInfo.powerScore }}/100</span> (超过同专业{{ userInfo.rank }}博士生)</p>
        <div class="tags">
          <span class="tag">学术影响力</span>
          <span class="tag">科研转化力</span>
          <span class="tag">待提升:</span>
          <span class="tag">团队管理</span>
        </div>
      </div>

      <div class="growth-content-container">
        <div class="growth-chart-panel">
      <div class="panel-header">
        <h3>成长轨迹动态图谱</h3>
            <el-radio-group v-model="growthFilterView" size="small">
              <el-radio-button label="all">全部阶段</el-radio-button>
              <el-radio-button label="course">课程阶段</el-radio-button>
              <el-radio-button label="qualification">资格考试</el-radio-button>
              <el-radio-button label="thesis">论文阶段</el-radio-button>
              <el-radio-button label="graduation">毕业准备</el-radio-button>
        </el-radio-group>
      </div>
      <div class="panel-body">
        <div class="chart-container">
              <v-chart 
                v-if="dataReady" 
                ref="growthChartRef" 
                :option="growthChartOption" 
                autoresize 
                @click="handleChartClick"
              />
              <div v-else class="chart-loading">
                <el-icon class="is-loading"><loading /></el-icon>
                <span>加载中...</span>
        </div>
      </div>
    </div>
          </div>

        <div class="milestones-panel">
          <h3>关键科研里程碑</h3>
          
          <!-- 使用Element Plus的Timeline组件替换原来的时间轴 -->
          <div class="timeline-container">
            <el-timeline>
              <el-timeline-item
                v-for="(milestone, index) in milestones"
                  :key="index"
                :ref="el => { if(el) timelineItemRefs[index] = el }"
                :timestamp="milestone.date"
                :type="milestone.phaseNumber.toString().replace('结束', '') === '1' ? 'primary' : 
                      milestone.phaseNumber.toString().replace('结束', '') === '2' ? 'success' : 
                      milestone.phaseNumber.toString().replace('结束', '') === '3' ? 'warning' : 'danger'"
                placement="top"
                :hollow="false"
              >
                <el-card class="milestone-card">
                  <template #header>
                    <div class="milestone-header">
                      <div class="phase-tag">博{{ milestone.phaseNumber }}</div>
                      <h4>{{ milestone.title }}</h4>
          </div>
                  </template>
                  <div class="milestone-content">
                    <div class="tags">
                      <span v-for="(tag, tIndex) in milestone.tags" :key="tIndex" class="tag-small" :class="tag.class">
                        {{ tag.text }}
                      </span>
        </div>
      </div>
                </el-card>
              </el-timeline-item>
            </el-timeline>
          </div>
                </div>
                </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted, nextTick, watch } from 'vue'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { LineChart, RadarChart } from 'echarts/charts'
import {
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent,
  MarkPointComponent,
  MarkLineComponent
} from 'echarts/components'
import VChart from 'vue-echarts'
import { getUserInfo, getSixPowersRadar, getDetailedPowers, getGrowthChart, getMilestones } from '@/api/dashboard'
import { Loading } from '@element-plus/icons-vue'

// 注册 ECharts 组件
use([
  CanvasRenderer,
  LineChart,
  RadarChart,
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent,
  MarkPointComponent,
  MarkLineComponent
])

// 当前激活的视图
const activeView = ref('sixPowers')

// 用户信息
const userInfo = ref({
  name: '',
  level: '',
  major: '',
  studentId: '',
  tutor: '',
  powerScore: 0,
  rank: ''
})

// 六力雷达图数据
const sixPowersData = ref({
  studentValues: [],
  avgValues: []
})

// 详细能力数据
const detailedPowers = ref([])

// 成长轨迹过滤视图
const growthFilterView = ref('all')

// 成长轨迹图表数据
const chartData = ref({
  dates: [],
  researchPower: [],
  transformPower: [],
  leadershipPower: [],
  avgResearchPower: []
})

// 里程碑数据
const milestones = ref([])

// 存储chart实例的引用
const growthChartRef = ref(null)

// 里程碑元素的引用
const timelineItemRefs = ref([])

// 数据是否准备就绪
const dataReady = ref(false)

// 处理图表点击事件
const handleChartClick = (params) => {
  console.log('Chart clicked:', params);
  
  if (params.componentType === 'markPoint') {
    // 提取日期部分
    const dateStr = params.name.split(' ')[0];
    
    // 查找对应的里程碑索引
    const milestoneIndex = milestones.value.findIndex(m => {
      const dateMatch = m.date.match(/(\d{4})年(\d{1,2})月/);
      if (dateMatch) {
        const year = dateMatch[1];
        const month = dateMatch[2].padStart(2, '0');
        return `${year}.${month}` === dateStr;
      }
      return false;
    });
    
    console.log('Found milestone index:', milestoneIndex);
    
    if (milestoneIndex !== -1) {
      // 滚动到对应的里程碑
      const timelineItems = document.querySelectorAll('.milestones-panel .el-timeline-item');
      if (timelineItems[milestoneIndex]) {
        timelineItems[milestoneIndex].scrollIntoView({ behavior: 'smooth', block: 'start' });
        // 添加高亮效果
        timelineItems.forEach(item => item.classList.remove('highlight-milestone'));
        timelineItems[milestoneIndex].classList.add('highlight-milestone');
      }
    }
  }
}

// 获取数据
onMounted(async () => {
  try {
    // 并行获取所有数据
    const [userInfoRes, radarRes, powersRes, chartRes, milestonesRes] = await Promise.all([
      getUserInfo(),
      getSixPowersRadar(),
      getDetailedPowers(),
      getGrowthChart(),
      getMilestones()
    ]);
    
    // 设置数据
    userInfo.value = userInfoRes.data;
    sixPowersData.value = radarRes.data;
    detailedPowers.value = powersRes.data;
    chartData.value = chartRes.data;
    milestones.value = milestonesRes.data;
    
    console.log('All data loaded:', {
      dates: chartData.value.dates,
      milestones: milestones.value
    });
    
    // 标记数据已准备就绪
    dataReady.value = true;
  } catch (error) {
    console.error('获取数据失败:', error);
    // 即使失败也标记为准备完毕，以便显示空图表或错误状态
    dataReady.value = true;
  }
});

// 六力雷达图配置
const sixPowersRadarOption = computed(() => {
  return {
    tooltip: {
      trigger: 'item'
    },
    legend: {
      data: ['当前学生', '院系平均'],
      bottom: '0%'
    },
    radar: {
      indicator: [
        { name: '硬实力', max: 100 },
        { name: '转化力', max: 100 },
        { name: '软实力', max: 100 },
        { name: '发展力', max: 100 },
        { name: '平衡力', max: 100 },
        { name: '模范力', max: 100 }
      ],
      radius: '65%',
      center: ['50%', '50%'],
      splitNumber: 5,
      splitArea: {
        areaStyle: {
          color: ['rgba(235, 238, 245, 0.2)'],
          shadowColor: 'rgba(0, 0, 0, 0.1)',
          shadowBlur: 10
        }
      },
      axisLine: {
        lineStyle: {
          color: 'rgba(211, 216, 231, 0.8)'
        }
      },
      splitLine: {
        lineStyle: {
          color: 'rgba(211, 216, 231, 0.8)'
        }
      }
    },
    series: [
      {
        name: '能力对比',
        type: 'radar',
        data: [
          {
            value: sixPowersData.value.studentValues,
            name: '当前学生',
            areaStyle: {
              color: 'rgba(64, 158, 255, 0.3)'
            },
            lineStyle: {
              width: 2,
              color: '#409EFF'
            },
            itemStyle: {
              color: '#409EFF'
            }
          },
          {
            value: sixPowersData.value.avgValues,
            name: '院系平均',
            areaStyle: {
              color: 'rgba(255, 182, 193, 0.3)'
            },
            lineStyle: {
              width: 2,
              color: '#F56C6C'
            },
            itemStyle: {
              color: '#F56C6C'
            }
          }
        ]
      }
    ]
  }
})

// 根据里程碑数据创建标记点数据
const createMarkPoints = () => {
  if (!chartData.value?.dates?.length || !milestones.value?.length) {
    return [];
  }
  
  const markPoints = [];
  
  milestones.value.forEach(milestone => {
    const dateMatch = milestone.date.match(/(\d{4})年(\d{1,2})月/);
    if (dateMatch) {
      const year = dateMatch[1];
      const month = dateMatch[2].padStart(2, '0');
      const formattedDate = `${year}.${month}`;
      
      // 查找最接近的日期
      let bestIndex = -1;
      let minDiff = Infinity;
      
      chartData.value.dates.forEach((date, idx) => {
        const [chartYear, chartMonth] = date.split('.');
        const chartDate = new Date(parseInt(chartYear), parseInt(chartMonth) - 1);
        const milestoneDate = new Date(parseInt(year), parseInt(month) - 1);
        
        const diff = Math.abs(chartDate.getTime() - milestoneDate.getTime());
        if (diff < minDiff) {
          minDiff = diff;
          bestIndex = idx;
        }
      });
      
      if (bestIndex !== -1) {
        // 将阿拉伯数字转换为罗马数字
        let phaseNumber = milestone.phaseNumber.toString().replace('结束', '');
        let romanNumeral = '';
        
        switch(phaseNumber) {
          case '1': romanNumeral = 'I'; break;
          case '2': romanNumeral = 'II'; break;
          case '3': romanNumeral = 'III'; break;
          case '4': romanNumeral = 'IV'; break;
          case '5': romanNumeral = 'V'; break;
          default: romanNumeral = phaseNumber;
        }
        
        markPoints.push({
          name: formattedDate + ' ' + milestone.title,
          coord: [chartData.value.dates[bestIndex], chartData.value.researchPower[bestIndex]],
          value: romanNumeral, // 使用罗马数字
          itemStyle: {
            color: milestone.phaseNumber.toString().replace('结束', '') === '1' ? '#409EFF' : 
                  milestone.phaseNumber.toString().replace('结束', '') === '2' ? '#67C23A' : 
                  milestone.phaseNumber.toString().replace('结束', '') === '3' ? '#E6A23C' : 
                  milestone.phaseNumber.toString().replace('结束', '') === '4' ? '#F56C6C' : 
                  '#9C27B0' // 博五使用紫色
          }
        });
      }
    }
  });
  
  return markPoints;
};

// 成长轨迹图表配置
const growthChartOption = computed(() => {
  if (!dataReady.value) {
    return { series: [] };
  }
  
  // 创建标记点数据
  const markPoints = createMarkPoints();
  console.log('Created mark points for chart:', markPoints);
  
  // 计算标记线位置
  const calculateMarkLines = () => {
    if (!chartData.value?.dates?.length) return [];
    
    // 获取关键的日期索引
    const totalPoints = chartData.value.dates.length;
    
    // 计算关键里程碑的位置
    const getMilestoneIndex = (year, month) => {
      const targetDate = `${year}.${month.toString().padStart(2, '0')}`;
      return chartData.value.dates.findIndex(date => date === targetDate);
    };
    
    const markLinePositions = [];
    
    // 博一结束 - 2021.06
    const phase1Index = getMilestoneIndex(2021, 6);
    if (phase1Index !== -1) {
      markLinePositions.push([
        { xAxis: chartData.value.dates[phase1Index], yAxis: chartData.value.researchPower[phase1Index] }, 
        { xAxis: chartData.value.dates[phase1Index], yAxis: 0 }
      ]);
    }
    
    // 博二 - 2022.05
    const phase2Index = getMilestoneIndex(2022, 5);
    if (phase2Index !== -1) {
      markLinePositions.push([
        { xAxis: chartData.value.dates[phase2Index], yAxis: chartData.value.researchPower[phase2Index] }, 
        { xAxis: chartData.value.dates[phase2Index], yAxis: 0 }
      ]);
    }
    
    // 博三 - 2023.02
    const phase3Index = getMilestoneIndex(2023, 2);
    if (phase3Index !== -1) {
      markLinePositions.push([
        { xAxis: chartData.value.dates[phase3Index], yAxis: chartData.value.researchPower[phase3Index] }, 
        { xAxis: chartData.value.dates[phase3Index], yAxis: 0 }
      ]);
    }
    
    // 博四 - 2023.11
    const phase4Index = getMilestoneIndex(2023, 11);
    if (phase4Index !== -1) {
      markLinePositions.push([
        { xAxis: chartData.value.dates[phase4Index], yAxis: chartData.value.researchPower[phase4Index] }, 
        { xAxis: chartData.value.dates[phase4Index], yAxis: 0 }
      ]);
    }
    
    // 博五/毕业 - 2025.06 (最后一个时间点)
    if (totalPoints > 0) {
      const graduationIndex = getMilestoneIndex(2025, 6);
      if (graduationIndex !== -1) {
        markLinePositions.push([
          { xAxis: chartData.value.dates[graduationIndex], yAxis: chartData.value.researchPower[graduationIndex] }, 
          { xAxis: chartData.value.dates[graduationIndex], yAxis: 0 }
        ]);
      }
    }
    
    return markLinePositions;
  };
  
    return {
      tooltip: {
      trigger: 'axis',
      formatter: function(params) {
        // 判断是否是标记点
        const isMarkPoint = params.some(param => param.componentSubType === 'markPoint');
        
        if (isMarkPoint) {
          const markPoint = params.find(param => param.componentSubType === 'markPoint');
          if (markPoint) {
            // 从名称中提取日期和标题
            const parts = markPoint.name.split(' ');
            const date = parts[0];
            const title = parts.slice(1).join(' ');
            
            return `${title}<br/>阶段：博${markPoint.value}<br/>时间：${date}`;
          }
        }
        
        return params[0].axisValue + '<br/>' + 
               params.map(item => {
                 if (item.componentSubType !== 'markPoint') {
                   return item.marker + item.seriesName + ': ' + item.value;
                 }
                 return '';
               }).filter(item => item !== '').join('<br/>');
      }
      },
      legend: {
      data: ['科研硬实力', '成果转化力', '团队领导力', '专业平均科研硬实力', '关键节点'],
        right: '10%'
      },
      grid: {
        left: '3%',
        right: '4%',
        bottom: '3%',
        containLabel: true
      },
      xAxis: {
        type: 'category',
        boundaryGap: false,
      data: chartData.value.dates,
      axisLabel: {
        interval: 'auto',
        rotate: 45,
        formatter: function(value) {
          return value;
        }
      }
      },
      yAxis: {
        type: 'value',
      min: 40,
        max: 100
      },
    dataZoom: [
      {
        type: 'slider',
        start: 0,
        end: 100,
        bottom: 10
      },
      {
        type: 'inside',
        start: 0,
        end: 100
      }
    ],
      series: [
        {
        name: '科研硬实力',
          type: 'line',
          smooth: true,
        data: chartData.value.researchPower,
        lineStyle: {
          width: 3,
          color: '#6236FF'
        },
        itemStyle: {
          color: '#6236FF'
        },
          markPoint: {
          symbol: 'pin',
          symbolSize: 40,
          label: {
            formatter: function(param) {
              return param.value; // 显示罗马数字
            },
            color: '#fff',
            fontSize: 14,
            fontWeight: 'bold'
          },
          data: markPoints,
          emphasis: {
            itemStyle: {
              shadowBlur: 10,
              shadowColor: 'rgba(0, 0, 0, 0.5)'
            }
          }
        },
        markLine: {
          symbol: ['none', 'none'],
          label: { show: false },
          lineStyle: { type: 'dashed', color: '#F56C6C' },
          data: calculateMarkLines()
        }
      },
      {
        name: '成果转化力',
        type: 'line',
        smooth: true,
        data: chartData.value.transformPower,
        lineStyle: {
          width: 3,
          color: '#FF9A00'
        },
        itemStyle: {
          color: '#FF9A00'
        }
      },
      {
        name: '团队领导力',
        type: 'line',
        smooth: true,
        data: chartData.value.leadershipPower,
          lineStyle: {
            width: 3,
          color: '#4CD263'
          },
          itemStyle: {
          color: '#4CD263'
          }
        },
        {
        name: '专业平均科研硬实力',
          type: 'line',
          smooth: true,
        data: chartData.value.avgResearchPower,
          lineStyle: {
            width: 2,
            type: 'dashed',
            color: '#909399'
          },
          itemStyle: {
            color: '#909399'
          }
      },
      // 添加一个虚拟系列用于图例展示关键节点
      {
        name: '关键节点',
        type: 'scatter',
        symbolSize: 0, // 设置为0，这样不会显示实际点
              itemStyle: {
          color: 'transparent'
        },
        markPoint: {
          symbol: 'pin',
          symbolSize: 15,
          label: {
            show: false
          },
          data: [{
            x: '10%',
            y: '10%',
            value: '',
              itemStyle: {
              color: '#409EFF'
            }
          }]
        }
      }
    ]
  };
});
</script>

<style lang="scss" scoped>
.dashboard-container {
  .welcome-banner {
    background: linear-gradient(135deg, #1976d2, #64b5f6);
    border-radius: 8px;
    color: white;
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    padding: 24px;
    margin-bottom: 20px;

    .welcome-info {
      h2 {
        font-size: 22px;
        margin: 0 0 8px 0;
      }
      p {
        margin: 4px 0;
        opacity: 0.9;
      }
    }

    .power-overview {
      text-align: right;
      display: flex;
      flex-direction: column;
      align-items: flex-end;

      .power-score {
        font-size: 24px;
        font-weight: 600;
      }

      .rank {
        font-weight: 600;
      }
      
      .view-toggle {
        margin-top: 10px;
        
        .el-radio-group {
          background-color: rgba(255, 255, 255, 0.15);
          padding: 3px;
          border-radius: 4px;
          
          .el-radio-button__inner {
            background-color: transparent;
            color: white;
            border: none;
            
            &:hover {
              background-color: rgba(255, 255, 255, 0.2);
            }
          }
          
          .el-radio-button__original-radio:checked + .el-radio-button__inner {
            background-color: rgba(255, 255, 255, 0.85);
            color: #1976d2;
            box-shadow: none;
          }
        }
      }
    }
  }

  /* 删除原来的view-toggle样式 */
  /* .view-toggle {
    display: flex;
    justify-content: center;
    margin-bottom: 20px;
  } */

  // 六力对比视图样式
  .powers-view {
    .powers-container {
      display: flex;
      gap: 20px;
      margin-bottom: 20px;
      
      @media (max-width: 1200px) {
        flex-direction: column;
      }
      
      .power-chart-container {
        background-color: #fff;
        border-radius: 8px;
        box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
        padding: 20px;
        flex: 1;
        min-width: 0;
        
        .chart-container {
          height: 560px;
        }
      }

      .powers-details {
        flex: 1;
        min-width: 0;
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 0px 10px;
        max-height: 640px;
        overflow-y: auto;
        padding-right: 5px;

        /* 响应式布局设置 */
        @media (max-width: 1200px) {
          grid-template-columns: repeat(2, 1fr);
        }
        
        @media (max-width: 768px) {
          grid-template-columns: 1fr;
        }

        .power-detail-card {
          background-color: #fff;
          border-radius: 8px;
          box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
          padding: 10px;
          height: auto;
          max-height: 200px;
          display: flex;
          flex-direction: column;
          overflow: hidden;
          
          &.hard-power { border-left: 4px solid #6236FF; }
          &.transform-power { border-left: 4px solid #FF9A00; }
          &.soft-power { border-left: 4px solid #3C95FF; }
          &.development-power { border-left: 4px solid #4CD263; }
          &.balance-power { border-left: 4px solid #909399; }
          &.model-power { border-left: 4px solid #9C27B0; }
          
          .power-header {
            margin-bottom: 5px;
            h3 {
              font-size: 14px;
              margin: 0;
              white-space: nowrap;
              overflow: hidden;
              text-overflow: ellipsis;
            }
          }

          .power-metrics {
            flex: 1;
            overflow: hidden;
            
            .power-metric-item {
              display: flex;
              justify-content: space-between;
              align-items: center;
              padding: 3px 0;
              border-bottom: 1px solid #EBEEF5;
              flex-wrap: wrap;
              
              &:last-child {
                border-bottom: none;
              }
              
              .metric-label {
                flex: 3;
                font-size: 12px;
                color: #606266;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
              }
              
              .metric-value {
                flex: 1;
                text-align: right;
                font-weight: 600;
                font-size: 12px;
              }

              .metric-progress {
                flex-basis: 100%;
                margin-top: 3px;
                
                .el-progress {
                  margin-bottom: 0;
                }
              }
              
              .metric-segments {
                flex-basis: 100%;
                display: flex;
                height: 16px;
                margin-top: 3px;
                border-radius: 4px;
                overflow: hidden;
                
                .segment {
                  display: flex;
                  align-items: center;
                  justify-content: center;
                  color: white;
                  font-size: 11px;
                  white-space: nowrap;
                }
              }
            }
          }
        }
      }
    }
    
    .milestones-panel {
      background-color: #fff;
      border-radius: 8px;
      box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
      padding: 20px;
      
      h3 {
        margin-top: 0;
    margin-bottom: 20px;
  }

      .timeline-container {
        padding: 10px;
        
        .el-timeline {
          padding-left: 0;
          
          .el-timeline-item {
            padding-bottom: 30px;
            
            &:last-child {
              padding-bottom: 0;
            }
            
            .el-timeline-item__node {
              &.el-timeline-item__node--primary { background-color: #409EFF; }
              &.el-timeline-item__node--success { background-color: #67C23A; }
              &.el-timeline-item__node--warning { background-color: #E6A23C; }
              &.el-timeline-item__node--danger { background-color: #F56C6C; }
            }
            
            .el-timeline-item__timestamp {
              font-size: 14px;
              font-weight: 500;
              margin-top: 8px;
    color: #606266;
            }
            
            .milestone-card {
              margin-left: 10px;
              box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.05);
              border-radius: 8px;
              
              .milestone-header {
                display: flex;
                align-items: center;
                
                .phase-tag {
                  background-color: #f0f9eb;
                  color: #67c23a;
                  padding: 2px 6px;
                  border-radius: 4px;
                  font-size: 12px;
                  margin-right: 10px;
                }
                
                h4 {
                  margin: 0;
                  font-size: 16px;
                  flex: 1;
                  color: #303133;
                }
              }
              
              .milestone-content {
                padding-top: 10px;
                
                .tags {
      display: flex;
                  flex-wrap: wrap;
                  
                  .tag-small {
                    font-size: 12px;
                    padding: 3px 8px;
                    border-radius: 3px;
                    margin-right: 5px;
                    margin-bottom: 5px;
                    
                    &.tag-course {
                      background-color: #ecf5ff;
                      color: #409EFF;
                    }
                    
                    &.tag-certification {
                      background-color: #f0f9eb;
                      color: #67c23a;
                    }
                    
                    &.tag-research {
                      background-color: #fdf6ec;
                      color: #e6a23c;
                    }
                    
                    &.tag-paper {
                      background-color: #f0f2ff;
                      color: #6236FF;
                    }
                    
                    &.tag-breakthrough {
                      background-color: #e7f9ff;
                      color: #26C6DA;
                    }
                    
                    &.tag-patent {
                      background-color: #fcf5ff;
                      color: #9C27B0;
                    }
                    
                    &.tag-transform {
                      background-color: #fff8e6;
                      color: #FF9800;
                    }
                    
                    &.tag-degree {
                      background-color: #f1e5ff;
                      color: #9C27B0;
                    }
                    
                    &.tag-defense {
                      background-color: #e8eaff;
                      color: #3f51b5;
                    }
                    
                    &.tag-achievement {
                      background-color: #e3f2fd;
                      color: #2196f3;
                    }
                  }
                }
              }
            }
          }
        }
      }
    }
  }

  // 成长轨迹视图样式
  .growth-view {
    .student-info {
      background-color: #fff;
      border-radius: 8px;
      box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
      padding: 20px;
      margin-bottom: 20px;
      
      p {
        font-size: 16px;
        margin: 10px 0;
        
        .score-highlight {
          font-weight: 600;
          color: #409EFF;
        }
      }
      
      .tags {
        margin-top: 10px;
        
        .tag {
          display: inline-block;
          background-color: #F2F6FC;
          color: #409EFF;
          padding: 5px 10px;
          border-radius: 4px;
          margin-right: 10px;
          margin-bottom: 5px;
          font-size: 14px;
          
          &:nth-child(1) {
            background-color: #f0f9eb;
            color: #67c23a;
          }
          
          &:nth-child(2) {
            background-color: #fdf6ec;
            color: #e6a23c;
          }
          
          &:nth-child(3) {
            background-color: #f4f4f5;
        color: #909399;
          }
          
          &:nth-child(4) {
            background-color: #fef0f0;
            color: #f56c6c;
          }
        }
      }
    }
    
    .growth-content-container {
      display: flex;
      gap: 20px;
      
      @media (max-width: 1200px) {
        flex-direction: column;
      }
    }
    
    .growth-chart-panel {
      background-color: #fff;
      border-radius: 8px;
      box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
      padding: 20px;
      flex: 1;
      
      .panel-header {
        display: flex;
        justify-content: space-between;
      align-items: center;
        margin-bottom: 20px;
        
        h3 {
          margin: 0;
        }
      }
      
      .chart-container {
        position: relative;
        height: 500px;
        
        .chart-loading {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background-color: rgba(255, 255, 255, 0.7);
          z-index: 10;
          
          .el-icon {
            font-size: 2rem;
            margin-bottom: 1rem;
            color: #409EFF;
          }
        }
      }
    }
    
    .milestones-panel {
      background-color: #fff;
      border-radius: 8px;
      box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
      padding: 20px;
      flex: 1;
      max-width: 450px;
      overflow-y: auto;
      max-height: 600px;
      
      @media (max-width: 1200px) {
        max-width: 100%;
      }
      
      h3 {
        margin-top: 0;
        margin-bottom: 20px;
      }
      
      .timeline-container {
        padding: 10px;
        
        .el-timeline {
          padding-left: 0;
          
          .el-timeline-item {
            padding-bottom: 30px;

      &:last-child {
              padding-bottom: 0;
            }
            
            .el-timeline-item__node {
              &.el-timeline-item__node--primary { background-color: #409EFF; }
              &.el-timeline-item__node--success { background-color: #67C23A; }
              &.el-timeline-item__node--warning { background-color: #E6A23C; }
              &.el-timeline-item__node--danger { background-color: #F56C6C; }
            }
            
            .el-timeline-item__timestamp {
              font-size: 14px;
          font-weight: 500;
              margin-top: 8px;
              color: #606266;
            }
            
            .milestone-card {
              margin-left: 10px;
              box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.05);
              border-radius: 8px;
              
              .milestone-header {
                display: flex;
                align-items: center;
                
                .phase-tag {
                  background-color: #f0f9eb;
                  color: #67c23a;
                  padding: 2px 6px;
                  border-radius: 4px;
          font-size: 12px;
                  margin-right: 10px;
                }
                
                h4 {
                  margin: 0;
                  font-size: 16px;
                  flex: 1;
                  color: #303133;
                }
              }
              
              .milestone-content {
                padding-top: 10px;
                
                .tags {
                  display: flex;
                  flex-wrap: wrap;
                  
                  .tag-small {
          font-size: 12px;
                    padding: 3px 8px;
                    border-radius: 3px;
                    margin-right: 5px;
                    margin-bottom: 5px;
                    
                    &.tag-course {
                      background-color: #ecf5ff;
                      color: #409EFF;
                    }
                    
                    &.tag-certification {
                      background-color: #f0f9eb;
                      color: #67c23a;
                    }
                    
                    &.tag-research {
                      background-color: #fdf6ec;
                      color: #e6a23c;
                    }
                    
                    &.tag-paper {
                      background-color: #f0f2ff;
                      color: #6236FF;
                    }
                    
                    &.tag-breakthrough {
                      background-color: #e7f9ff;
                      color: #26C6DA;
                    }
                    
                    &.tag-patent {
                      background-color: #fcf5ff;
                      color: #9C27B0;
                    }
                    
                    &.tag-transform {
                      background-color: #fff8e6;
                      color: #FF9800;
                    }
                    
                    &.tag-degree {
                      background-color: #f1e5ff;
                      color: #9C27B0;
                    }
                    
                    &.tag-defense {
                      background-color: #e8eaff;
                      color: #3f51b5;
                    }
                    
                    &.tag-achievement {
                      background-color: #e3f2fd;
                      color: #2196f3;
                    }
                  }
                }
              }
            }
          }
        }
      }
      
      // 删除旧的时间轴样式
      .timeline-axis {
        display: none;
      }
      
      .milestones-container {
        display: none;
      }
    }
  }

  @media (max-width: 1200px) {
    .dashboard-container {
      .powers-view .powers-container {
        flex-direction: column;
      }
    }
  }
}

.growth-view {
  .milestones-panel {
    .timeline-container {
      .el-timeline {
        .el-timeline-item {
          &.highlight-milestone {
            .el-timeline-item__node {
              transform: scale(1.5);
              transition: transform 0.3s ease;
              box-shadow: 0 0 10px rgba(0, 0, 0, 0.3);
            }
            
            .milestone-card {
              box-shadow: 0 0 15px rgba(0, 100, 255, 0.3);
              border: 1px solid #409EFF;
              transform: translateX(5px);
              transition: all 0.3s ease;
            }
          }
        }
      }
    }
  }
}
</style>