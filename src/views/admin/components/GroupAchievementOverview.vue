<template>
  <div class="group-achievement-overview">
    <el-card class="section-card" shadow="hover">
      <template #header>
        <div class="card-header">
          <div class="header-left">
            <el-icon :size="20" color="#409eff"><TrophyBase /></el-icon>
            <span>创新成果概览</span>
          </div>
        </div>
      </template>
      
      <!-- 筛选控制栏 -->
      <div class="filter-controls">
        <!-- 当前筛选条件显示 -->
        <div v-if="showCurrentFilter" class="current-filter-banner">
          <span class="filter-text">当前筛选: {{ currentFilter }}</span>
          <el-icon class="clear-filter-icon" @click="resetFilters">
            <Close />
          </el-icon>
        </div>
        
        <div class="filter-row">
          <div class="filter-group">
            <label class="filter-label">年级</label>
            <el-select v-model="selectedGrade" placeholder="选择年级" size="small" class="filter-item" clearable @change="handleFilterChange">
              <el-option label="全部年级" value="all" />
              <el-option label="2021级" value="2021" />
              <el-option label="2022级" value="2022" />
              <el-option label="2023级" value="2023" />
            </el-select>
          </div>
          
          <div class="filter-group">
            <label class="filter-label">学院</label>
            <el-select v-model="selectedCollege" placeholder="选择学院" size="small" class="filter-item" clearable @change="handleFilterChange">
              <el-option 
                v-for="college in colleges" 
                :key="college" 
                :label="college" 
                :value="college"
              />
            </el-select>
          </div>
          
          <div class="filter-group">
            <label class="filter-label">学科</label>
            <el-select v-model="selectedDiscipline" placeholder="选择学科" size="small" class="filter-item" clearable @change="handleFilterChange">
              <el-option 
                v-for="discipline in disciplines" 
                :key="discipline" 
                :label="discipline" 
                :value="discipline"
              />
            </el-select>
          </div>
          
          <div class="filter-group">
            <label class="filter-label">学生类型</label>
            <el-select v-model="selectedStudentType" placeholder="选择学生类型" size="small" class="filter-item" clearable @change="handleFilterChange">
              <el-option label="全部类型" value="all" />
              <el-option label="学硕" value="academic_master" />
              <el-option label="专硕" value="professional_master" />
              <el-option label="非全硕士" value="parttime_master" />
              <el-option label="学博" value="academic_doctor" />
              <el-option label="专博" value="professional_doctor" />
              <el-option label="非全博士" value="parttime_doctor" />
            </el-select>
          </div>
          
          <div class="filter-group">
            <label class="filter-label">导师</label>
            <el-input v-model="selectedMentor" placeholder="输入导师姓名" size="small" class="filter-item" @input="handleFilterChange" />
          </div>
          
          <div class="filter-group">
            <label class="filter-label">姓名</label>
            <el-input v-model="selectedName" placeholder="输入学生姓名" size="small" class="filter-item" @input="handleFilterChange" />
          </div>
          
          <div class="filter-group time-filter-group">
            <label class="filter-label">时间</label>
            <div class="time-control-group">
              <el-date-picker
                v-if="timeMode === 'year'"
                v-model="selectedDateRange"
                type="yearrange"
                range-separator="至"
                start-placeholder="开始年份"
                end-placeholder="结束年份"
                format="YYYY"
                value-format="YYYY"
                size="small"
                class="filter-item time-picker"
                @change="handleFilterChange"
              />
              <el-date-picker
                v-else
                v-model="selectedDateRange"
                type="monthrange"
                range-separator="至"
                start-placeholder="开始年月"
                end-placeholder="结束年月"
                format="YYYY-MM"
                value-format="YYYY-MM"
                size="small"
                class="filter-item time-picker"
                @change="handleFilterChange"
              />
              <el-button-group class="time-mode-toggle">
                <el-button 
                  :type="timeMode === 'year' ? 'primary' : ''"
                  size="small"
                  @click="switchTimeMode('year')"
                >
                  年份
                </el-button>
                <el-button 
                  :type="timeMode === 'month' ? 'primary' : ''"
                  size="small"
                  @click="switchTimeMode('month')"
                >
                  年月
                </el-button>
              </el-button-group>
            </div>
          </div>
        </div>
        
        <!-- 按钮行 -->
        <div class="filter-button-row">
          <el-button type="primary" size="small" @click="applyFilter">应用筛选</el-button>
          <el-button size="small" @click="resetFilters">筛选重置</el-button>
        </div>
      </div>
      
      <div class="achievement-content">
        <!-- 论文成果和项目成果并排展示 -->
        <div class="charts-row">
          <!-- 论文成果模块 -->
          <div class="chart-section">
            <div class="section-header">
              <div class="section-title">
                <el-icon><Document /></el-icon>
                <span>论文成果</span>
              </div>
            </div>
            <div class="chart-container">
              <div ref="paperChartRef" class="chart"></div>
            </div>
          </div>
          
          <!-- 项目成果模块 -->
          <div class="chart-section">
            <div class="section-header">
              <div class="section-title">
                <el-icon><Briefcase /></el-icon>
                <span>双创项目成果</span>
              </div>
            </div>
            <div class="chart-container">
              <div ref="projectChartRef" class="chart"></div>
            </div>
          </div>
        </div>

        <!-- 新增：专利成果、竞赛成果 -->
        <div class="charts-row">
          <!-- 专利成果模块 -->
          <div class="chart-section patent-section">
            <div class="section-header">
              <div class="section-title">
                <el-icon><Files /></el-icon>
                <span>专利成果</span>
              </div>
            </div>
            <div class="chart-container">
              <div ref="patentChartRef" class="chart"></div>
            </div>
          </div>
          
          <!-- 竞赛成果模块 -->
          <div class="chart-section competition-section">
            <div class="section-header">
              <div class="section-title">
                <el-icon><Medal /></el-icon>
                <span>竞赛成果</span>
              </div>
            </div>
            <div class="chart-container">
              <div ref="competitionChartRef" class="chart"></div>
            </div>
          </div>
          
          <!-- 标准成果模块 - 已注释 -->
          <!-- <div class="chart-section standard-section">
            <div class="section-header">
              <div class="section-title">
                <el-icon><Setting /></el-icon>
                <span>标准成果</span>
              </div>
            </div>
            <div class="chart-container">
              <div ref="standardChartRef" class="chart"></div>
            </div>
          </div> -->
        </div>
      </div>
      

    </el-card>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted, nextTick, computed, watch } from 'vue'
import { TrophyBase, Document, Briefcase, Files, Medal, Setting, Star, ArrowLeft, ArrowRight, Close } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import * as echarts from 'echarts'
import { 
  getGroupAchievementPaperData,
  getGroupAchievementProjectData,
  getGroupAchievementPatentData,
  getGroupAchievementCompetitionData,
  // getGroupAchievementStandardData, // 标准成果API - 已注释
  getGroupAchievementFilterOptions
} from '@/api/group-profile'

// 定义props
const props = defineProps({
  loading: {
    type: Boolean,
    default: false
  },
  refreshTrigger: {
    type: Number,
    default: 0
  }
})

// 定义emits
const emit = defineEmits(['achievement-data-changed'])

// 数据状态
const achievementData = ref({
  paperData: null,
  projectData: null,
  patentData: null,
  competitionData: null,
  // standardData: null, // 标准成果数据 - 已注释
  filterOptions: null
})

const loading = ref(false)
const error = ref(null)

// 筛选相关响应式数据
const selectedGrade = ref('all')
const selectedCollege = ref('')
const selectedDiscipline = ref('')
const selectedStudentType = ref('all')
const selectedMentor = ref('')
const selectedName = ref('')
const selectedDateRange = ref([])

// 时间模式控制
const timeMode = ref('year') // 'year' | 'month'

// 当前筛选条件显示
const currentFilter = ref('')
const showCurrentFilter = ref(false)

// 筛选选项数据
const colleges = ref([])
const disciplines = ref([])
const teams = ref([])
const teachers = ref([])

// 图表引用
const paperChartRef = ref(null)
const projectChartRef = ref(null)
const patentChartRef = ref(null)
const competitionChartRef = ref(null)
// const standardChartRef = ref(null) // 标准成果图表引用 - 已注释

// 图表实例
let paperChartInstance = null
let projectChartInstance = null
let patentChartInstance = null
let competitionChartInstance = null
// let standardChartInstance = null // 标准成果图表实例 - 已注释

// 当前年份
const currentYear = new Date().getFullYear()

// 切换时间模式
const switchTimeMode = (mode) => {
  timeMode.value = mode
  // 切换模式时清空日期选择
  selectedDateRange.value = []
  handleFilterChange()
}

// 设置默认时间范围（清空时间选择）
const setDefaultDateRange = () => {
  // 不设置默认值，让用户手动选择
  selectedDateRange.value = []
}

// **新增：统一堆叠柱悬停高亮的工具函数**
/**
 * 为堆叠柱图添加整体悬停效果：同一 stack 同一年份的所有 bar 共同高亮
 * @param {echarts.ECharts} chartInstance - 已初始化并 setOption 的图表实例
 */
const addStackHoverEffect = (chartInstance) => {
  if (!chartInstance) return
  // 先移除可能已存在的监听，避免重复绑定
  chartInstance.off('mouseover')
  chartInstance.off('mouseout')

  // 鼠标移入：高亮同 stack、同 dataIndex 的所有柱子
  chartInstance.on('mouseover', (params) => {
    if (params.seriesType !== 'bar') return
    const option = chartInstance.getOption()
    const { dataIndex, seriesIndex } = params
    const targetStack = option.series[seriesIndex].stack

    option.series.forEach((serie, idx) => {
      if (serie.type === 'bar') {
        chartInstance.dispatchAction({
          type: serie.stack === targetStack ? 'highlight' : 'downplay',
          seriesIndex: idx,
          dataIndex
        })
      }
    })
  })

  // 鼠标移出：取消高亮
  chartInstance.on('mouseout', (params) => {
    if (params.seriesType !== 'bar') return
    const option = chartInstance.getOption()
    const { dataIndex } = params

    option.series.forEach((serie, idx) => {
      if (serie.type === 'bar') {
        chartInstance.dispatchAction({
          type: 'downplay',
          seriesIndex: idx,
          dataIndex
        })
      }
    })
  })
}

// 初始化论文成果图表
const initPaperChart = () => {
  if (!paperChartRef.value) return
  
  if (paperChartInstance) {
    paperChartInstance.dispose()
  }
  
  const paperData = achievementData.value.paperData
  if (!paperData || !paperData.categories || !paperData.categories.journal || !paperData.categories.conference || !paperData.data) return
  
  paperChartInstance = echarts.init(paperChartRef.value)
  
  // 构建期刊论文系列（颠倒顺序）
  const journalSeries = paperData.categories.journal.slice().reverse().map((category, reverseIndex) => {
    const originalIndex = paperData.categories.journal.length - 1 - reverseIndex
    return {
      name: `期刊-${category}`,
      type: 'bar',
      stack: 'journal',
      data: paperData.data.map((item, yearIndex) => {
        const value = item.journal[originalIndex]
        // 计算该年份中，从当前系列开始往上累加，找到第一个非零值的位置
        let isTopOfStack = false
        if (value > 0) {
          // 检查当前系列及以上的所有系列在该年份是否都为0
          let hasNonZeroAbove = false
          for (let i = reverseIndex + 1; i < paperData.categories.journal.length; i++) {
            const checkIndex = paperData.categories.journal.length - 1 - i
            if (item.journal[checkIndex] > 0) {
              hasNonZeroAbove = true
              break
            }
          }
          isTopOfStack = !hasNonZeroAbove
        }
        
        return {
          value,
          itemStyle: {
            borderRadius: isTopOfStack ? [6, 6, 0, 0] : 0
          }
        }
      }),
      itemStyle: {
        color: paperData.colors.journal[originalIndex]
      },
      emphasis: {
        itemStyle: {
          shadowBlur: 15,
          shadowColor: `${paperData.colors.journal[originalIndex]}66`, // 添加透明度
          shadowOffsetX: 0,
          shadowOffsetY: 0
        }
      },
      barWidth: '35%',
      xAxisIndex: 0,
      yAxisIndex: 0
    }
  })
  
  // 构建会议论文系列（颠倒顺序）
  const conferenceSeries = paperData.categories.conference.slice().reverse().map((category, reverseIndex) => {
    const originalIndex = paperData.categories.conference.length - 1 - reverseIndex
    return {
      name: `会议-${category}`,
      type: 'bar',
      stack: 'conference',
      data: paperData.data.map((item, yearIndex) => {
        const value = item.conference[originalIndex]
        // 计算该年份中，从当前系列开始往上累加，找到第一个非零值的位置
        let isTopOfStack = false
        if (value > 0) {
          // 检查当前系列及以上的所有系列在该年份是否都为0
          let hasNonZeroAbove = false
          for (let i = reverseIndex + 1; i < paperData.categories.conference.length; i++) {
            const checkIndex = paperData.categories.conference.length - 1 - i
            if (item.conference[checkIndex] > 0) {
              hasNonZeroAbove = true
              break
            }
          }
          isTopOfStack = !hasNonZeroAbove
        }
        
        return {
          value,
          itemStyle: {
            borderRadius: isTopOfStack ? [6, 6, 0, 0] : 0
          }
        }
      }),
      itemStyle: {
        color: paperData.colors.conference[originalIndex]
      },
      emphasis: {
        itemStyle: {
          shadowBlur: 15,
          shadowColor: `${paperData.colors.conference[originalIndex]}66`, // 添加透明度
          shadowOffsetX: 0,
          shadowOffsetY: 0
        }
      },
      barWidth: '35%',
      xAxisIndex: 0,
      yAxisIndex: 0
    }
  })
  
  // 趋势线系列
  const trendSeries = [
    {
      name: '期刊论文趋势',
      type: 'line',
      data: paperData.data.map(item => item.journalTotal),
      itemStyle: { 
        color: '#c0392b', // 使用与期刊一区相同的深红色
        borderColor: '#fff',
        borderWidth: 2
      },
      lineStyle: { 
        width: 3,
        type: 'solid'
      },
      symbol: 'circle',
      symbolSize: 8,
      smooth: false,
      emphasis: {
        itemStyle: {
          shadowBlur: 10,
          shadowColor: 'rgba(192, 57, 43, 0.3)'
        }
      },
      xAxisIndex: 0,
      yAxisIndex: 0
    },
    {
      name: '会议论文趋势',
      type: 'line',
      data: paperData.data.map(item => item.conferenceTotal),
      itemStyle: { 
        color: '#1e3a8a', // 使用与CCF-A相同的深蓝色
        borderColor: '#fff',
        borderWidth: 2
      },
      lineStyle: { 
        width: 3,
        type: 'solid'
      },
      symbol: 'circle',
      symbolSize: 8,
      smooth: false,
      emphasis: {
        itemStyle: {
          shadowBlur: 10,
          shadowColor: 'rgba(30, 58, 138, 0.3)'
        }
      },
      xAxisIndex: 0,
      yAxisIndex: 0
    }
  ]
  
  const option = {
    tooltip: {
      trigger: 'item',
      backgroundColor: 'rgba(255, 255, 255, 0.95)',
      borderColor: '#e4e7ed',
      borderWidth: 1,
      borderRadius: 8,
      padding: [8, 12],
      textStyle: {
        fontSize: 12,
        color: '#606266'
      },
      formatter: function(params) {
        // 堆叠柱：展示该年所有等级的数量
        if (params.seriesType === 'bar') {
          const option = paperChartInstance.getOption();
          const yearIndex = params.dataIndex;
          // 判断是期刊还是会议
          let stackType = '';
          if (params.seriesName.includes('期刊')) stackType = 'journal';
          if (params.seriesName.includes('会议')) stackType = 'conference';
          if (stackType) {
            // 找出所有属于该 stack 的系列
            const stackSeries = option.series.filter(s => s.stack === stackType);
            // 直接使用原始顺序，颠倒显示
            const categories = stackType === 'journal' ? paperData.categories.journal : paperData.categories.conference;
            const colors = stackType === 'journal' ? paperData.colors.journal : paperData.colors.conference;
            let html = `<div style=\"font-weight:600;color:#303133;margin-bottom:4px;\">${params.name}年</div>`;
            html += `<div style=\"margin-bottom:4px;\">各级${stackType === 'journal' ? '期刊论文' : '会议论文'}：</div>`;
            html += '<ul style=\"padding-left:0;margin:0;list-style:none;\">';
            stackSeries.forEach((serie, idx) => {
              // 直接使用索引，颠倒显示顺序
              const catIdx = idx;
              // 获取正确的数值，因为数据现在是对象格式
              const dataValue = serie.data[yearIndex];
              const value = typeof dataValue === 'object' ? dataValue.value : dataValue;
              html += `<li style=\"display:flex;align-items:center;gap:6px;margin-bottom:2px;\">`
                + `<span style=\"display:inline-block;width:8px;height:8px;border-radius:50%;background-color:${colors[catIdx]};\"></span>`
                + `<span>${categories[catIdx]}: <strong>${value}</strong> 篇</span>`
                + `</li>`;
            });
            html += '</ul>';
            return html;
          }
        } else if (params.seriesType === 'line') {
          if (params.seriesName.includes('期刊')) {
            return `<div style="font-weight: 600; color: #303133; margin-bottom: 4px;">${params.name}年</div>
                   <div style="display: flex; align-items: center; gap: 6px;">
                     <span style="display: inline-block; width: 8px; height: 8px; border-radius: 50%; background-color: ${params.color};"></span>
                     <span>期刊论文总计: <strong>${params.value}</strong>篇</span>
                   </div>`
          } else if (params.seriesName.includes('会议')) {
            return `<div style="font-weight: 600; color: #303133; margin-bottom: 4px;">${params.name}年</div>
                   <div style="display: flex; align-items: center; gap: 6px;">
                     <span style="display: inline-block; width: 8px; height: 8px; border-radius: 50%; background-color: ${params.color};"></span>
                     <span>会议论文总计: <strong>${params.value}</strong>篇</span>
                   </div>`
          }
        }
        return `${params.name}: ${params.value}`
      }
    },
    legend: {
      data: [
        ...paperData.categories.journal.map(cat => `期刊-${cat}`),
        ...paperData.categories.conference.map(cat => `会议-${cat}`),
        '期刊论文趋势',
        '会议论文趋势'
      ],
      bottom: 0,
      type: 'scroll'
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '10%',
      top: '15%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: paperData.data.map(item => item.period)
    },
    yAxis: {
      type: 'value',
      name: '论文数量',
      nameTextStyle: {
        color: '#666'
      }
    },
    series: [...journalSeries, ...conferenceSeries, ...trendSeries]
  }
  
  paperChartInstance.setOption(option)
  // **调用新增函数：使同一堆叠柱整体高亮**
  addStackHoverEffect(paperChartInstance)
}

// 初始化项目成果图表
const initProjectChart = () => {
  if (!projectChartRef.value) return
  
  if (projectChartInstance) {
    projectChartInstance.dispose()
  }
  
  const projectData = achievementData.value.projectData
  if (!projectData || !projectData.categories || !projectData.data || !projectData.colors) return
  
  projectChartInstance = echarts.init(projectChartRef.value)
  
  // 构建项目数量系列（颠倒顺序）
  const countSeries = projectData.categories.slice().reverse().map((category, reverseIndex) => {
    const originalIndex = projectData.categories.length - 1 - reverseIndex
    return {
      name: `数量-${category}`,
      type: 'bar',
      stack: 'count',
      data: projectData.data.map((item, yearIndex) => {
        const value = item.counts[originalIndex]
        // 计算该年份中，从当前系列开始往上累加，找到第一个非零值的位置
        let isTopOfStack = false
        if (value > 0) {
          // 检查当前系列及以上的所有系列在该年份是否都为0
          let hasNonZeroAbove = false
          for (let i = reverseIndex + 1; i < projectData.categories.length; i++) {
            const checkIndex = projectData.categories.length - 1 - i
            if (item.counts[checkIndex] > 0) {
              hasNonZeroAbove = true
              break
            }
          }
          isTopOfStack = !hasNonZeroAbove
        }
        
        return {
          value,
          itemStyle: {
            borderRadius: isTopOfStack ? [6, 6, 0, 0] : 0
          }
        }
      }),
      itemStyle: {
        color: projectData.colors[originalIndex]
      },
      emphasis: {
        itemStyle: {
          shadowBlur: 15,
          shadowColor: `${projectData.colors[originalIndex]}66`, // 添加透明度
          shadowOffsetX: 0,
          shadowOffsetY: 0
        }
      },
      barWidth: '35%',
      yAxisIndex: 0
    }
  })
  
  // 项目经费系列已删除
  
  // 趋势线系列
  const trendSeries = [
    {
      name: '项目数量趋势',
      type: 'line',
      data: projectData.data.map(item => item.totalCounts),
      itemStyle: { 
        color: '#5f3dc4', // 使用与国家级项目相同的深紫色
        borderColor: '#fff',
        borderWidth: 2
      },
      lineStyle: { 
        width: 3,
        type: 'solid'
      },
      symbol: 'circle',
      symbolSize: 8,
      smooth: false,
      emphasis: {
        itemStyle: {
          shadowBlur: 10,
          shadowColor: 'rgba(108, 92, 231, 0.3)'
        }
      }
    }
  ]
  
  const option = {
    tooltip: {
      trigger: 'item',
      backgroundColor: 'rgba(255, 255, 255, 0.95)',
      borderColor: '#e4e7ed',
      borderWidth: 1,
      borderRadius: 8,
      padding: [8, 12],
      textStyle: {
        fontSize: 12,
        color: '#606266'
      },
      formatter: function(params) {
        // 堆叠柱：展示该年所有等级的数量
        if (params.seriesType === 'bar') {
          const option = projectChartInstance.getOption();
          const yearIndex = params.dataIndex;
          // 判断是项目数量
          if (params.seriesName.startsWith('数量-')) {
            // 找出所有属于 count stack 的系列
            const stackSeries = option.series.filter(s => s.stack === 'count');
            // 直接使用原始顺序，颠倒显示
            const categories = projectData.categories;
            const colors = projectData.colors;
            let html = `<div style=\"font-weight:600;color:#303133;margin-bottom:4px;\">${params.name}年</div>`;
            html += `<div style=\"margin-bottom:4px;\">各级项目数量：</div>`;
            html += '<ul style=\"padding-left:0;margin:0;list-style:none;\">';
            stackSeries.forEach((serie, idx) => {
              // 直接使用索引，颠倒显示顺序
              const catIdx = idx;
              // 获取正确的数值，因为数据现在是对象格式
              const dataValue = serie.data[yearIndex];
              const value = typeof dataValue === 'object' ? dataValue.value : dataValue;
              html += `<li style=\"display:flex;align-items:center;gap:6px;margin-bottom:2px;\">`
                + `<span style=\"display:inline-block;width:8px;height:8px;border-radius:50%;background-color:${colors[catIdx]};\"></span>`
                + `<span>${categories[catIdx]}: <strong>${value}</strong> 项</span>`
                + `</li>`;
            });
            html += '</ul>';
            return html;
          }
          
        } else if (params.seriesType === 'line') {
          if (params.seriesName.includes('数量')) {
            return `<div style="font-weight: 600; color: #303133; margin-bottom: 4px;">${params.name}年</div>
                   <div style="display: flex; align-items: center; gap: 6px;">
                     <span style="display: inline-block; width: 8px; height: 8px; border-radius: 50%; background-color: ${params.color};"></span>
                     <span>项目数量总计: <strong>${params.value}</strong>项</span>
                   </div>`
          }
        }
        return `${params.name}: ${params.value}`
      }
    },
    legend: {
      data: [
        ...projectData.categories.map(cat => `数量-${cat}`),
        '项目数量趋势'
      ],
      bottom: 0,
      type: 'scroll'
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '10%',
      top: '15%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: projectData.data.map(item => item.period)
    },
    yAxis: {
      type: 'value',
      name: '项目数量',
      nameTextStyle: {
        color: '#666'
      },
      axisLabel: {
        color: '#666'
      }
    },
    series: [...countSeries, ...trendSeries]
  }
  
  projectChartInstance.setOption(option)
  // **调用新增函数：使同一堆叠柱整体高亮**
  addStackHoverEffect(projectChartInstance)
}

// 初始化专利成果图表
const initPatentChart = () => {
  if (!patentChartRef.value) return
  
  if (patentChartInstance) {
    patentChartInstance.dispose()
  }
  
  const patentData = achievementData.value.patentData
  if (!patentData || !patentData.categories || !patentData.data || !patentData.colors) return
  
  patentChartInstance = echarts.init(patentChartRef.value)
  
  // 构建专利系列（颠倒顺序）
  const patentSeries = patentData.categories.slice().reverse().map((category, reverseIndex) => {
    const originalIndex = patentData.categories.length - 1 - reverseIndex
    return {
      name: category,
      type: 'bar',
      stack: 'patent',
      data: patentData.data.map((item, yearIndex) => {
        const value = item.counts[originalIndex]
        // 计算该年份中，从当前系列开始往上累加，找到第一个非零值的位置
        let isTopOfStack = false
        if (value > 0) {
          // 检查当前系列及以上的所有系列在该年份是否都为0
          let hasNonZeroAbove = false
          for (let i = reverseIndex + 1; i < patentData.categories.length; i++) {
            const checkIndex = patentData.categories.length - 1 - i
            if (item.counts[checkIndex] > 0) {
              hasNonZeroAbove = true
              break
            }
          }
          isTopOfStack = !hasNonZeroAbove
        }
        
        return {
          value,
          itemStyle: {
            borderRadius: isTopOfStack ? [6, 6, 0, 0] : 0
          }
        }
      }),
      itemStyle: {
        color: patentData.colors[originalIndex]
      },
      emphasis: {
        itemStyle: {
          shadowBlur: 15,
          shadowColor: `${patentData.colors[originalIndex]}66`,
          shadowOffsetX: 0,
          shadowOffsetY: 0
        }
      },
      barWidth: '35%'
    }
  })
  
  // 趋势线系列
  const trendSeries = [{
    name: '专利总数趋势',
    type: 'line',
    data: patentData.data.map(item => item.totalCounts),
    itemStyle: { 
      color: '#e67e22', // 使用与授权相同的深橙色
      borderColor: '#fff',
      borderWidth: 2
    },
    lineStyle: { 
      width: 3,
      type: 'solid'
    },
    symbol: 'circle',
    symbolSize: 8,
    smooth: false,
    emphasis: {
      itemStyle: {
        shadowBlur: 10,
        shadowColor: 'rgba(230, 126, 34, 0.3)'
      }
    }
  }]
  
  const option = {
    tooltip: {
      trigger: 'item',
      backgroundColor: 'rgba(255, 255, 255, 0.95)',
      borderColor: '#e4e7ed',
      borderWidth: 1,
      borderRadius: 8,
      padding: [8, 12],
      textStyle: {
        fontSize: 12,
        color: '#606266'
      },
      formatter: function(params) {
        if (params.seriesType === 'bar') {
          const option = patentChartInstance.getOption();
          const yearIndex = params.dataIndex;
          const stackSeries = option.series.filter(s => s.stack === 'patent');
          const categories = patentData.categories;
          const colors = patentData.colors;
          let html = `<div style=\"font-weight:600;color:#303133;margin-bottom:4px;\">${params.name}年</div>`;
          html += `<div style=\"margin-bottom:4px;\">专利状态：</div>`;
          html += '<ul style=\"padding-left:0;margin:0;list-style:none;\">';
          stackSeries.forEach((serie, idx) => {
            const catIdx = idx;
            const dataValue = serie.data[yearIndex];
            const value = typeof dataValue === 'object' ? dataValue.value : dataValue;
            html += `<li style=\"display:flex;align-items:center;gap:6px;margin-bottom:2px;\">`
              + `<span style=\"display:inline-block;width:8px;height:8px;border-radius:50%;background-color:${colors[catIdx]};\"></span>`
              + `<span>${categories[catIdx]}: <strong>${value}</strong> 项</span>`
              + `</li>`;
          });
          html += '</ul>';
          return html;
        } else if (params.seriesType === 'line') {
          return `<div style="font-weight: 600; color: #303133; margin-bottom: 4px;">${params.name}年</div>
                 <div style="display: flex; align-items: center; gap: 6px;">
                   <span style="display: inline-block; width: 8px; height: 8px; border-radius: 50%; background-color: ${params.color};"></span>
                   <span>专利总数: <strong>${params.value}</strong>项</span>
                 </div>`
        }
        return `${params.name}: ${params.value}`
      }
    },
    legend: {
      data: [...patentData.categories, '专利总数趋势'],
      bottom: 0,
      type: 'scroll'
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '10%',
      top: '15%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: patentData.data.map(item => item.period)
    },
    yAxis: {
      type: 'value',
      name: '专利数量',
      nameTextStyle: {
        color: '#666'
      }
    },
    series: [...patentSeries, ...trendSeries]
  }
  
  patentChartInstance.setOption(option)
  addStackHoverEffect(patentChartInstance)
}

// 初始化竞赛成果图表
const initCompetitionChart = () => {
  if (!competitionChartRef.value) return
  
  if (competitionChartInstance) {
    competitionChartInstance.dispose()
  }
  
  const competitionData = achievementData.value.competitionData
  if (!competitionData || !competitionData.categories || !competitionData.categories.international || !competitionData.categories.provincial || !competitionData.data || !competitionData.colors) return
  
  competitionChartInstance = echarts.init(competitionChartRef.value)
  
  // 构建国际/国家级竞赛系列（颠倒顺序）
  const internationalSeries = competitionData.categories.international.slice().reverse().map((category, reverseIndex) => {
    const originalIndex = competitionData.categories.international.length - 1 - reverseIndex
    return {
      name: `国际/国家级-${category}`,
      type: 'bar',
      stack: 'international',
      data: competitionData.data.map((item, yearIndex) => {
        const value = item.international[originalIndex]
        let isTopOfStack = false
        if (value > 0) {
          let hasNonZeroAbove = false
          for (let i = reverseIndex + 1; i < competitionData.categories.international.length; i++) {
            const checkIndex = competitionData.categories.international.length - 1 - i
            if (item.international[checkIndex] > 0) {
              hasNonZeroAbove = true
              break
            }
          }
          isTopOfStack = !hasNonZeroAbove
        }
        
        return {
          value,
          itemStyle: {
            borderRadius: isTopOfStack ? [6, 6, 0, 0] : 0
          }
        }
      }),
      itemStyle: {
        color: competitionData.colors.international[originalIndex]
      },
      emphasis: {
        itemStyle: {
          shadowBlur: 15,
          shadowColor: `${competitionData.colors.international[originalIndex]}66`,
          shadowOffsetX: 0,
          shadowOffsetY: 0
        }
      },
      barWidth: '35%',
      xAxisIndex: 0,
      yAxisIndex: 0
    }
  })
  
  // 构建省级/校级竞赛系列（颠倒顺序）
  const provincialSeries = competitionData.categories.provincial.slice().reverse().map((category, reverseIndex) => {
    const originalIndex = competitionData.categories.provincial.length - 1 - reverseIndex
    return {
      name: `省级/校级-${category}`,
      type: 'bar',
      stack: 'provincial',
      data: competitionData.data.map((item, yearIndex) => {
        const value = item.provincial[originalIndex]
        let isTopOfStack = false
        if (value > 0) {
          let hasNonZeroAbove = false
          for (let i = reverseIndex + 1; i < competitionData.categories.provincial.length; i++) {
            const checkIndex = competitionData.categories.provincial.length - 1 - i
            if (item.provincial[checkIndex] > 0) {
              hasNonZeroAbove = true
              break
            }
          }
          isTopOfStack = !hasNonZeroAbove
        }
        
        return {
          value,
          itemStyle: {
            borderRadius: isTopOfStack ? [6, 6, 0, 0] : 0
          }
        }
      }),
      itemStyle: {
        color: competitionData.colors.provincial[originalIndex]
      },
      emphasis: {
        itemStyle: {
          shadowBlur: 15,
          shadowColor: `${competitionData.colors.provincial[originalIndex]}66`,
          shadowOffsetX: 0,
          shadowOffsetY: 0
        }
      },
      barWidth: '35%',
      xAxisIndex: 0,
      yAxisIndex: 0
    }
  })
  
  // 趋势线系列
  const trendSeries = [
    {
      name: '国际/国家级趋势',
      type: 'line',
      data: competitionData.data.map(item => item.internationalTotal),
      itemStyle: { 
        color: '#c0392b', // 使用与国际级一等奖相同的深红色
        borderColor: '#fff',
        borderWidth: 2
      },
      lineStyle: { 
        width: 3,
        type: 'solid'
      },
      symbol: 'circle',
      symbolSize: 8,
      smooth: false,
      emphasis: {
        itemStyle: {
          shadowBlur: 10,
          shadowColor: 'rgba(192, 57, 43, 0.3)'
        }
      },
      xAxisIndex: 0,
      yAxisIndex: 0
    },
    {
      name: '省级/校级趋势',
      type: 'line',
      data: competitionData.data.map(item => item.provincialTotal),
      itemStyle: { 
        color: '#27ae60', // 使用与省级一等奖相同的深绿色
        borderColor: '#fff',
        borderWidth: 2
      },
      lineStyle: { 
        width: 3,
        type: 'solid'
      },
      symbol: 'diamond',
      symbolSize: 10,
      smooth: false,
      emphasis: {
        itemStyle: {
          shadowBlur: 10,
          shadowColor: 'rgba(39, 174, 96, 0.3)'
        }
      },
      xAxisIndex: 0,
      yAxisIndex: 0
    }
  ]
  
  const option = {
    tooltip: {
      trigger: 'item',
      backgroundColor: 'rgba(255, 255, 255, 0.95)',
      borderColor: '#e4e7ed',
      borderWidth: 1,
      borderRadius: 8,
      padding: [8, 12],
      textStyle: {
        fontSize: 12,
        color: '#606266'
      },
      formatter: function(params) {
        if (params.seriesType === 'bar') {
          const option = competitionChartInstance.getOption();
          const yearIndex = params.dataIndex;
          let stackType = '';
          if (params.seriesName.includes('国际/国家级')) stackType = 'international';
          if (params.seriesName.includes('省级/校级')) stackType = 'provincial';
          
          if (stackType) {
            const stackSeries = option.series.filter(s => s.stack === stackType);
            const categories = stackType === 'international' ? competitionData.categories.international : competitionData.categories.provincial;
            const colors = stackType === 'international' ? competitionData.colors.international : competitionData.colors.provincial;
            let html = `<div style=\"font-weight:600;color:#303133;margin-bottom:4px;\">${params.name}年</div>`;
            html += `<div style=\"margin-bottom:4px;\">${stackType === 'international' ? '国际/国家级' : '省级/校级'}竞赛：</div>`;
            html += '<ul style=\"padding-left:0;margin:0;list-style:none;\">';
            stackSeries.forEach((serie, idx) => {
              const catIdx = idx;
              const dataValue = serie.data[yearIndex];
              const value = typeof dataValue === 'object' ? dataValue.value : dataValue;
              html += `<li style=\"display:flex;align-items:center;gap:6px;margin-bottom:2px;\">`
                + `<span style=\"display:inline-block;width:8px;height:8px;border-radius:50%;background-color:${colors[catIdx]};\"></span>`
                + `<span>${categories[catIdx]}: <strong>${value}</strong> 项</span>`
                + `</li>`;
            });
            html += '</ul>';
            return html;
          }
        } else if (params.seriesType === 'line') {
          if (params.seriesName.includes('国际/国家级')) {
            return `<div style="font-weight: 600; color: #303133; margin-bottom: 4px;">${params.name}年</div>
                   <div style="display: flex; align-items: center; gap: 6px;">
                     <span style="display: inline-block; width: 8px; height: 8px; border-radius: 50%; background-color: ${params.color};"></span>
                     <span>国际/国家级总计: <strong>${params.value}</strong>项</span>
                   </div>`
          } else if (params.seriesName.includes('省级/校级')) {
            return `<div style="font-weight: 600; color: #303133; margin-bottom: 4px;">${params.name}年</div>
                   <div style="display: flex; align-items: center; gap: 6px;">
                     <span style="display: inline-block; width: 8px; height: 8px; border-radius: 50%; background-color: ${params.color};"></span>
                     <span>省级/校级总计: <strong>${params.value}</strong>项</span>
                   </div>`
          }
        }
        return `${params.name}: ${params.value}`
      }
    },
    legend: {
      data: [
        ...competitionData.categories.international.map(cat => `国际/国家级-${cat}`),
        ...competitionData.categories.provincial.map(cat => `省级/校级-${cat}`),
        '国际/国家级趋势',
        '省级/校级趋势'
      ],
      bottom: 0,
      type: 'scroll'
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '10%',
      top: '15%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: competitionData.data.map(item => item.period)
    },
    yAxis: {
      type: 'value',
      name: '竞赛数量',
      nameTextStyle: {
        color: '#666'
      }
    },
    series: [...internationalSeries, ...provincialSeries, ...trendSeries]
  }
  
  competitionChartInstance.setOption(option)
  addStackHoverEffect(competitionChartInstance)
}

// 初始化标准成果图表 - 已注释
// const initStandardChart = () => {
//   if (!standardChartRef.value) return
//   
//   if (standardChartInstance) {
//     standardChartInstance.dispose()
//   }
//   
//   const standardData = achievementData.value.standardData
//   if (!standardData || !standardData.categories || !standardData.data || !standardData.colors) return
//   
//   standardChartInstance = echarts.init(standardChartRef.value)
//   
//   // 构建标准系列（颠倒顺序）
//   const standardSeries = standardData.categories.slice().reverse().map((category, reverseIndex) => {
//     const originalIndex = standardData.categories.length - 1 - reverseIndex
//     return {
//       name: category,
//       type: 'bar',
//       stack: 'standard',
//       data: standardData.data.map((item, yearIndex) => {
//         const value = item.counts[originalIndex]
//         let isTopOfStack = false
//         if (value > 0) {
//           let hasNonZeroAbove = false
//           for (let i = reverseIndex + 1; i < standardData.categories.length; i++) {
//             const checkIndex = standardData.categories.length - 1 - i
//             if (item.counts[checkIndex] > 0) {
//               hasNonZeroAbove = true
//               break
//           }
//           isTopOfStack = !hasNonZeroAbove
//         }
//         
//         return {
//           value,
//           itemStyle: {
//             borderRadius: isTopOfStack ? [6, 6, 0, 0] : 0
//           }
//         }
//       }),
//       itemStyle: {
//         color: standardData.colors[originalIndex]
//       },
//       emphasis: {
//         itemStyle: {
//           shadowBlur: 15,
//           shadowColor: `${standardData.colors[originalIndex]}66`,
//           shadowOffsetX: 0,
//           shadowOffsetY: 0
//         }
//       },
//       barWidth: '35%'
//     }
//   })
//   
//   // 趋势线系列
//   const trendSeries = [{
//     name: '标准总数趋势',
//     type: 'line',
//     data: standardData.data.map(item => item.totalCounts),
//     itemStyle: { 
//       color: '#2c3e50', // 使用与国际标准相同的深蓝色
//       borderColor: '#fff',
//       borderWidth: 2
//     },
//     lineStyle: { 
//       width: 3,
//       type: 'solid'
//     },
//     symbol: 'circle',
//     symbolSize: 8,
//     smooth: false,
//     emphasis: {
//       itemStyle: {
//         shadowBlur: 10,
//         shadowColor: 'rgba(44, 62, 80, 0.3)'
//       }
//     }
//   }]
//   
//   const option = {
//     tooltip: {
//       trigger: 'item',
//       backgroundColor: 'rgba(255, 255, 255, 0.95)',
//       borderColor: '#e4e7ed',
//       borderWidth: 1,
//       borderRadius: 8,
//       padding: [8, 12],
//       textStyle: {
//         fontSize: 12,
//         color: '#606266'
//       },
//       formatter: function(params) {
//         if (params.seriesType === 'bar') {
//           const option = standardChartInstance.getOption();
//           const yearIndex = params.dataIndex;
//           const stackSeries = option.series.filter(s => s.stack === 'standard');
//           const categories = standardData.categories;
//           const colors = standardData.colors;
//           let html = `<div style=\"font-weight:600;color:#303133;margin-bottom:4px;\">${params.name}年</div>`;
//           html += `<div style=\"margin-bottom:4px;\">标准类型：</div>`;
//           html += '<ul style=\"padding-left:0;margin:0;list-style:none;\">';
//           stackSeries.forEach((serie, idx) => {
//             const catIdx = idx;
//             const dataValue = serie.data[yearIndex];
//             const value = typeof dataValue === 'object' ? dataValue.value : dataValue;
//             html += `<li style=\"display:flex;align-items:center;gap:6px;margin-bottom:2px;\">`
//               + `<span style=\"display:inline-block;width:8px;height:8px;border-radius:50%;background-color:${colors[catIdx]};\"></span>`
//               + `<span>${categories[catIdx]}: <strong>${value}</strong> 项</span>`
//               + `</li>`;
//           });
//           html += '</ul>';
//           return html;
//         } else if (params.seriesType === 'line') {
//           return `<div style="font-weight: 600; color: #303133; margin-bottom: 4px;">${params.name}年</div>
//                  <div style="display: flex; align-items: center; gap: 6px;">
//                    <span style="display: inline-block; width: 8px; height: 8px; border-radius: 50%; background-color: ${params.color};"></span>
//                    <span>标准总数: <strong>${params.value}</strong>项</span>
//                  </div>`
//         }
//         return `${params.name}: ${params.value}`
//       }
//     },
//     legend: {
//       data: [...standardData.categories, '标准总数趋势'],
//       bottom: 0,
//       type: 'scroll'
//     },
//     grid: {
//       left: '3%',
//       right: '4%',
//       bottom: '10%',
//       top: '15%',
//       containLabel: true
//     },
//     xAxis: {
//       type: 'category',
//       data: standardData.data.map(item => item.period)
//     },
//     yAxis: {
//       type: 'value',
//       name: '标准数量',
//       nameTextStyle: {
//         color: '#666'
//       }
//     },
//     series: [...standardSeries, ...trendSeries]
//   }
//   
//   standardChartInstance.setOption(option)
//   addStackHoverEffect(standardChartInstance)
// }

// 初始化所有图表
const initAllCharts = () => {
  nextTick(() => {
    try {
      console.log('开始初始化论文图表')
      initPaperChart()
      console.log('论文图表初始化完成')
      
      console.log('开始初始化项目图表')
      initProjectChart()
      console.log('项目图表初始化完成')
      
      console.log('开始初始化专利图表')
      initPatentChart()
      console.log('专利图表初始化完成')
      
      console.log('开始初始化竞赛图表')
      initCompetitionChart()
      console.log('竞赛图表初始化完成')
      
      // console.log('开始初始化标准图表') // 标准图表初始化 - 已注释
      // initStandardChart() // 标准图表初始化 - 已注释
      // console.log('标准图表初始化完成') // 标准图表初始化 - 已注释
      
      // 重新初始化时间轴，显示过滤后的成果 - 已注释
      // console.log('开始初始化时间轴')
      // initTimeline()
      // console.log('时间轴初始化完成')
    } catch (error) {
      console.error('图表初始化过程中出错:', error)
    }
  })
}

// 生成筛选条件描述
const generateFilterDescription = () => {
  const filters = []
  
  if (selectedGrade.value && selectedGrade.value !== 'all') {
    filters.push(`${selectedGrade.value}级`)
  }
  if (selectedCollege.value) {
    filters.push(selectedCollege.value)
  }
  if (selectedDiscipline.value) {
    filters.push(selectedDiscipline.value)
  }
  if (selectedStudentType.value && selectedStudentType.value !== 'all') {
    const typeMap = {
      'academic_master': '学硕',
      'professional_master': '专硕',
      'parttime_master': '非全硕士',
      'academic_doctor': '学博',
      'professional_doctor': '专博',
      'parttime_doctor': '非全博士'
    }
    filters.push(typeMap[selectedStudentType.value] || selectedStudentType.value)
  }
  if (selectedMentor.value) {
    filters.push(`导师: ${selectedMentor.value}`)
  }
  if (selectedName.value) {
    filters.push(`姓名: ${selectedName.value}`)
  }
  if (selectedDateRange.value && selectedDateRange.value.length === 2) {
    const startDate = selectedDateRange.value[0]
    const endDate = selectedDateRange.value[1]
    if (timeMode.value === 'year') {
      filters.push(`${startDate}年-${endDate}年`)
    } else {
      filters.push(`${startDate}-${endDate}`)
    }
  }
  
  return filters.length > 0 ? filters.join('、') : '全部'
}

// 获取筛选参数
const getFilterParams = () => {
  // 确保时间参数正确传递
  let dateRangeParam = null
  if (selectedDateRange.value && Array.isArray(selectedDateRange.value) && selectedDateRange.value.length === 2) {
    dateRangeParam = selectedDateRange.value
    console.log('有效的时间范围:', dateRangeParam)
  } else {
    console.log('无效的时间范围:', selectedDateRange.value)
  }
  
  const params = {
    grade: selectedGrade.value,
    college: selectedCollege.value,
    discipline: selectedDiscipline.value,
    studentType: selectedStudentType.value,
    mentor: selectedMentor.value,
    name: selectedName.value,
    timeMode: timeMode.value,
    dateRange: dateRangeParam
  }
  
  console.log('getFilterParams 返回的参数:', params)
  console.log('selectedDateRange.value:', selectedDateRange.value)
  console.log('dateRange 类型:', typeof params.dateRange)
  console.log('dateRange 是否为数组:', Array.isArray(params.dateRange))
  console.log('dateRange 值:', params.dateRange)
  
  return params
}

// 处理筛选变化（不显示筛选条件，只在应用时显示）
const handleFilterChange = () => {
  // 添加调试信息，查看时间选择器的值
  console.log('时间选择器变化 - selectedDateRange.value:', selectedDateRange.value)
  console.log('时间选择器变化 - timeMode.value:', timeMode.value)
  
  // 不实时更新筛选条件显示，只在应用筛选时显示
}

// 应用筛选（发送到后端）
const applyFilter = async () => {
  try {
    // 在清空筛选栏之前，先获取参数
    const params = getFilterParams()
    console.log('应用筛选参数:', params)
    
    // 保存当前时间筛选值，用于后续显示
    const currentTimeRange = selectedDateRange.value ? [...selectedDateRange.value] : null
    
    // 调用API获取筛选后的数据
    await loadAchievementData(params)
    console.log('筛选数据获取完成')
    
    // 更新筛选条件显示
    currentFilter.value = generateFilterDescription()
    showCurrentFilter.value = currentFilter.value !== '全部'
    
    // 清空筛选栏数据（保留时间选择，让用户看到当前筛选的时间）
    selectedGrade.value = 'all'
    selectedCollege.value = ''
    selectedDiscipline.value = ''
    selectedStudentType.value = 'all'
    selectedMentor.value = ''
    selectedName.value = ''
    
    // 恢复时间选择，让用户看到当前筛选的时间范围
    if (currentTimeRange && currentTimeRange.length === 2) {
      selectedDateRange.value = currentTimeRange
    }
    
    // 重新初始化图表，使用新获取的数据
    initAllCharts()
    console.log('图表重新初始化完成')
    
    ElMessage.success('筛选应用成功')
  } catch (error) {
    console.error('筛选数据失败:', error)
    ElMessage.error('筛选数据失败，请重试')
  }
}

// 加载成果数据
const loadAchievementData = async (params = {}) => {
  try {
    loading.value = true
    error.value = null
    
    // 并行获取所有类型的数据
    const [
      paperResponse,
      projectResponse,
      patentResponse,
      competitionResponse
      // standardResponse, // 标准成果响应 - 已注释
    ] = await Promise.all([
      getGroupAchievementPaperData(params),
      getGroupAchievementProjectData(params),
      getGroupAchievementPatentData(params),
      getGroupAchievementCompetitionData(params)
      // getGroupAchievementStandardData(params), // 标准成果API调用 - 已注释
    ])
    
    // 更新数据
    achievementData.value = {
      ...achievementData.value,
      paperData: paperResponse.data.data,
      projectData: projectResponse.data.data,
      patentData: patentResponse.data.data,
      competitionData: competitionResponse.data.data
      // standardData: standardResponse.data.data, // 标准成果数据 - 已注释
    }
    
    console.log('API响应数据:', {
      paperResponse: paperResponse,
      projectResponse: projectResponse,
      patentResponse: patentResponse,
      competitionResponse: competitionResponse
      // standardResponse: standardResponse, // 标准成果响应 - 已注释
    })
    
    console.log('更新后的achievementData:', achievementData.value)
    
    return achievementData.value
  } catch (err) {
    console.error('加载成果数据失败:', err)
    error.value = err.message || '加载成果数据失败'
    throw err
  } finally {
    loading.value = false
  }
}

// 重置筛选条件
const resetFilters = async () => {
  selectedGrade.value = 'all'
  selectedCollege.value = ''
  selectedDiscipline.value = ''
  selectedStudentType.value = 'all'
  selectedMentor.value = ''
  selectedName.value = ''
  timeMode.value = 'year'
  selectedDateRange.value = []
  
  // 更新筛选条件显示（重置后不显示）
  currentFilter.value = generateFilterDescription()
  showCurrentFilter.value = false
  
  // 调用API获取重置后的数据（传递默认时间参数）
  const resetParams = {
    timeMode: timeMode.value,
    dateRange: selectedDateRange.value.length === 2 ? selectedDateRange.value : ['2020', '2024']
  }
  await loadAchievementData(resetParams)
  console.log('筛选重置完成')
  
  // 重新初始化图表
  initAllCharts()
  console.log('图表重新初始化完成')
  
  ElMessage.success('筛选重置成功')
}

// 初始化筛选选项数据
const initializeFilterData = async () => {
  try {
    const response = await getGroupAchievementFilterOptions()
    const filterOptions = response.data.data
    
    if (filterOptions) {
      colleges.value = filterOptions.colleges || []
      disciplines.value = filterOptions.disciplines || []
      teams.value = filterOptions.teams || []
      teachers.value = filterOptions.teachers || []
    }
  } catch (error) {
    console.error('初始化筛选数据失败:', error)
  }
}

// 生命周期
onMounted(async () => {
  try {
    console.log('开始初始化群体成果概览组件')
    
    // 初始化筛选数据
    await initializeFilterData()
    console.log('筛选数据初始化完成')
    
    // 初始化时间筛选（不设置默认值）
    selectedDateRange.value = []
    console.log('时间筛选初始化完成（无默认值）')
    
    // 初始化筛选条件显示（初始不显示）
    currentFilter.value = generateFilterDescription()
    showCurrentFilter.value = false
    console.log('筛选条件显示初始化完成（初始不显示）')
    
    // 加载初始数据（传递默认时间参数）
    const initialParams = {
      timeMode: timeMode.value,
      dateRange: selectedDateRange.value.length === 2 ? selectedDateRange.value : ['2020', '2024']
    }
    await loadAchievementData(initialParams)
    console.log('初始数据加载完成')
    
    // 验证数据
    console.log('验证数据:', {
      paperData: !!achievementData.value.paperData,
      projectData: !!achievementData.value.projectData,
      patentData: !!achievementData.value.patentData,
      competitionData: !!achievementData.value.competitionData
      // standardData: !!achievementData.value.standardData, // 标准成果数据验证 - 已注释
    })
    
    // 延迟初始化图表，给数据加载更多时间
    setTimeout(() => {
      nextTick(() => {
        initAllCharts()
        console.log('图表初始化完成')
        

      })
    }, 100)
    
    // 监听窗口大小变化
    window.addEventListener('resize', () => {
      if (paperChartInstance) paperChartInstance.resize()
      if (projectChartInstance) projectChartInstance.resize()
      if (patentChartInstance) patentChartInstance.resize()
      if (competitionChartInstance) competitionChartInstance.resize()
      // if (standardChartInstance) standardChartInstance.resize() // 标准图表大小调整 - 已注释
    })
  } catch (error) {
    console.error('初始化失败:', error)
    // 显示错误信息给用户
    ElMessage.error('数据加载失败，请刷新页面重试')
  }
})

// 监听数据变化，确保数据加载完成后重新初始化图表
watch(() => achievementData.value, (newData) => {
  console.log('监听到成果数据变化，重新初始化图表:', newData)
  
  // 检查是否有足够的数据来初始化图表
  if (newData && (newData.paperData || newData.projectData || newData.patentData || newData.competitionData /* || newData.standardData */)) {
    nextTick(() => {
      try {
        // 重新初始化所有图表
        initAllCharts()
        console.log('数据变化后图表重新初始化完成')
        
        // 触发数据变化事件
        emit('achievement-data-changed', newData)
      } catch (error) {
        console.error('数据变化后图表初始化失败:', error)
      }
    })
  }
}, { deep: true })

// 监听refreshTrigger变化，重新加载数据
watch(() => props.refreshTrigger, async (newValue, oldValue) => {
  if (newValue !== oldValue && newValue > 0) {
    console.log('监听到刷新触发器变化，重新加载数据')
    try {
      // 重新加载数据（传递当前时间参数）
      const refreshParams = {
        timeMode: timeMode.value,
        dateRange: selectedDateRange.value.length === 2 ? selectedDateRange.value : ['2020', '2024']
      }
      await loadAchievementData(refreshParams)
      
      // 重新初始化筛选数据
      await initializeFilterData()
      
      // 重新初始化图表
      initAllCharts()
      
      console.log('数据刷新完成')
    } catch (error) {
      console.error('数据刷新失败:', error)
      ElMessage.error('数据刷新失败，请重试')
    }
  }
})

onUnmounted(() => {
  if (paperChartInstance) {
    paperChartInstance.dispose()
    paperChartInstance = null
  }
  if (projectChartInstance) {
    projectChartInstance.dispose()
    projectChartInstance = null
  }
  if (patentChartInstance) {
    patentChartInstance.dispose()
    patentChartInstance = null
  }
  if (competitionChartInstance) {
    competitionChartInstance.dispose()
    competitionChartInstance = null
  }
  // if (standardChartInstance) { // 标准图表清理 - 已注释
  //   standardChartInstance.dispose()
  //   standardChartInstance = null
  // }
  

  
  window.removeEventListener('resize', () => {})
})



// 初始化时间轴功能 - 已注释
// const initTimeline = () => {
//   nextTick(() => {
//     if (timelineWrapper.value) {
//       // 移除可能已存在的事件监听
//       timelineWrapper.value.removeEventListener('scroll', handleTimelineScroll)
//       // 添加新的事件监听
//       timelineWrapper.value.addEventListener('scroll', handleTimelineScroll)
//       
//       // 强制重新计算布局
//       timelineWrapper.value.style.display = 'none'
//       timelineWrapper.value.offsetHeight // 触发重排
//       timelineWrapper.value.style.display = 'block'
//       
//       // 初始化滑动状态
//       updateScrollState()
//     }
//   })
// }

</script>

<style scoped lang="scss">
.group-achievement-overview {
  margin: 24px 0;
}

.section-card {
  border-radius: 12px;
  border: none;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.05);
  
  :deep(.el-card__header) {
    background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
    border-bottom: 1px solid #e8e8e8;
    padding: 16px 20px;
  }
  
  :deep(.el-card__body) {
    padding: 24px;
  }
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  
  .header-left {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 18px;
    font-weight: 600;
    color: #303133;
  }
}

/* 筛选控制栏样式 */
.filter-controls {
  padding: 20px;
  margin-bottom: 0;
  background: #f8f9fa;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  
  .filter-row {
    display: flex;
    gap: 12px;
    align-items: flex-end;
    flex-wrap: wrap; /* 允许换行，适应不同屏幕宽度 */
  }
  
  .filter-button-row {
    display: flex;
    gap: 12px;
    align-items: center;
    justify-content: flex-start;
  }
  
  /* 当前筛选条件显示样式 */
  .current-filter-banner {
    display: flex;
    align-items: center;
    justify-content: space-between;
    background: #e6f7ff;
    border: 1px solid #91d5ff;
    border-radius: 6px;
    padding: 8px 12px;
    margin-bottom: 8px;
    
    .filter-text {
      font-size: 13px;
      color: #1890ff;
      font-weight: 500;
    }
    
    .clear-filter-icon {
      color: #ff4d4f;
      cursor: pointer;
      font-size: 14px;
      transition: all 0.3s ease;
      
      &:hover {
        color: #ff7875;
        transform: scale(1.1);
      }
    }
  }
  
  .filter-group {
    display: flex;
    flex-direction: column;
    gap: 6px;
    
    .filter-label {
      font-size: 12px;
      font-weight: 500;
      color: #606266;
      margin: 0;
    }
    
    .filter-item {
      min-width: 120px;
      max-width: 140px;
      
      &.el-date-editor {
        min-width: 180px;
        max-width: 200px;
      }
    }
    
    :deep(.el-select) {
      width: 160px;
      
      .el-input__wrapper {
        border-radius: 6px;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        transition: all 0.3s ease;
        
        &:hover {
          box-shadow: 0 2px 6px rgba(64, 158, 255, 0.2);
        }
        
        &.is-focus {
          box-shadow: 0 0 0 2px rgba(64, 158, 255, 0.2);
        }
      }
      
      .el-input__inner {
        font-size: 13px;
        font-weight: 500;
        color: #606266;
      }
    }
    
    /* 时间筛选组样式 */
    .time-filter-group {
      min-width: 280px;
      max-width: 320px;
    }
    
    .time-control-group {
      display: flex;
      align-items: center;
      gap: 12px;
      width: 100%;
      
      .time-picker {
        width: 180px !important; /* 减小宽度，与其他筛选栏保持在同一行 */
        min-width: 180px;
        max-width: 180px;
        flex-shrink: 0;
      }
      
      .time-mode-toggle {
        flex-shrink: 0;
        
        :deep(.el-button) {
          border-radius: 0;
          font-size: 12px;
          padding: 4px 8px;
          height: 28px;
          transition: all 0.3s ease;
          outline: none;
          
          &:hover {
            transform: translateY(-1px);
          }
          
          &:focus {
            outline: none;
            box-shadow: none;
          }
          
          &:first-child {
            border-radius: 4px 0 0 4px;
          }
          
          &:last-child {
            border-radius: 0 4px 4px 0;
          }
        }
      }
    }
    
    :deep(.el-date-editor) {
      width: 220px;
      
      .el-input__wrapper {
        border-radius: 6px;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
        transition: all 0.3s ease;
        
        &:hover {
          box-shadow: 0 2px 6px rgba(64, 158, 255, 0.2);
        }
        
        &.is-focus {
          box-shadow: 0 0 0 2px rgba(64, 158, 255, 0.2);
        }
      }
    }
  }
  
  .el-button {
    border-radius: 6px;
    box-shadow: 0 2px 4px rgba(64, 158, 255, 0.2);
    transition: all 0.3s ease;
    
    &:hover {
      transform: translateY(-1px);
      box-shadow: 0 4px 8px rgba(64, 158, 255, 0.3);
    }
  }
  
  /* 重置筛选按钮样式 */
  .reset-button-group {
    display: flex;
    justify-content: flex-start;
    align-items: center;
    
    .el-button {
      font-weight: 500;
      padding: 8px 16px;
    }
  }
}

/* 分割线样式，与创新成果概览保持一致 */
:deep(.el-divider) {
  margin: 20px 0 16px 0;
}

.full-width-divider {
  margin-left: -20px;
  width: calc(100% + 40px);
}

.achievement-content {
  .charts-row {
    display: flex;
    gap: 32px;
    margin-top: 0;
    
    /* 为第二行（专利、竞赛、标准成果）添加上边距 */
    &:nth-child(2) {
      margin-top: 32px;
    }
    
    .chart-section {
      flex: 1;
      display: flex;
      flex-direction: column;
      height: 350px;
      border: 1px solid #E4E7ED;
      border-radius: 8px;
      background: #fff;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
      transition: box-shadow 0.3s ease;
      overflow: hidden;
      
      &:hover {
        box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
      }
      
      .section-header {
        background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
        padding: 12px 20px;
        border-bottom: 1px solid #e4e7ed;
        
        .section-title {
          display: flex;
          align-items: center;
          gap: 10px;
          font-weight: 600;
          font-size: 15px;
          color: #2c3e50;
          
          .el-icon {
            color: #409eff;
            font-size: 18px;
          }
        }
      }
      
      .chart-container {
        flex: 1 1 auto;
        display: flex;
        align-items: stretch;
        padding: 12px 16px;
        
        .chart {
          width: 100%;
          height: 100%;
          background: #fff;
        }
      }
      
      /* 新增：竞赛成果模块占据更宽空间 */
      &.competition-section {
        flex: 1.7; /* 占据两倍宽度 */
      }
      
      /* 专利成果模块占据较小空间 */
      &.patent-section {
        flex: 1; /* 占据一倍宽度 */
      }
      
      /* 标准成果模块 - 已注释 */
      /* &.standard-section {
        flex: 1;
      } */
    }
  }
}

/* 响应式设计 */
@media (max-width: 1200px) {
  .achievement-content {
    .charts-row {
      flex-direction: column;
      gap: 16px;
      
      /* 在小屏幕上调整第二行的上边距 */
      &:nth-child(2) {
        margin-top: 16px;
      }
      
      .chart-section {
        /* 在小屏幕上取消flex比例设置 */
        &.competition-section,
        &.patent-section {
          flex: 1;
        }
        
        /* 标准成果模块 - 已注释 */
        /* &.standard-section {
          flex: 1;
        } */
        
        .section-header {
          padding: 14px 18px;
          
          .section-title {
            font-size: 14px;
            
            .el-icon {
              font-size: 16px;
            }
          }
        }
        
        .chart-container {
          flex: 1 1 auto;
          display: flex;
          align-items: stretch;
          padding: 18px;
          
          .chart {
            width: 100%;
            height: 100%;
          }
        }
      }
    }
  }
}

.achievement-content {
  margin-top: 24px;
  /* 移除大卡片的边框和背景，让四张卡片独立显示 */
  /* border: 1px solid #DCDFE6; */
  /* border-radius: 8px; */
  /* background: #fff; */
  /* box-shadow: none; */
  /* transition: box-shadow 0.3s ease; */
  /* overflow: hidden; */
  
  /* &:hover {
    box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  } */
  
  .section-header {
    background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
    padding: 12px 20px;
    border-bottom: 1px solid #e4e7ed;
    
    .section-title {
      display: flex;
      align-items: center;
      gap: 10px;
      font-weight: 600;
      font-size: 15px;
      color: #2c3e50;
      
      .el-icon {
        color: #f39c12;
        font-size: 18px;
      }
    }
  }
  
  .timeline-container {
    position: relative;
    padding: 10px 20px 15px 20px;
    
    .timeline-wrapper {
      overflow-x: auto;
      overflow-y: hidden;
      scrollbar-width: none;
      -ms-overflow-style: none;
      scroll-behavior: smooth;
      max-width: 100%;
      
      &::-webkit-scrollbar {
        display: none;
      }
      
      .timeline-track {
        position: relative;
        min-width: max-content;
        padding: 15px 0;
        padding-bottom: 10px;
        display: flex;
        align-items: center;
        width: max-content;
        
        .timeline-line {
          position: absolute;
          top: 50%;
          left: 0;
          right: 0;
          height: 2px;
          background: linear-gradient(90deg, #e4e7ed 0%, #409eff 50%, #e4e7ed 100%);
          transform: translateY(-50%);
          z-index: 1;
        }
        
        .achievement-cards {
          display: flex;
          gap: 40px;
          align-items: center;
          position: relative;
          z-index: 2;
          padding: 0 20px;
          min-width: max-content;
          
          .achievement-card-item {
            position: relative;
            min-width: 280px;
            max-width: 320px;
            background: #fff;
            border: 2px solid #e4e7ed;
            border-radius: 12px;
            padding: 20px;
            cursor: pointer;
            transition: all 0.3s ease;
            box-shadow: 0 1px 4px rgba(0, 0, 0, 0.05);
            flex-shrink: 0;
            width: 280px;
            
            &:hover {
              transform: translateY(-3px);
              box-shadow: 0 4px 15px rgba(0, 0, 0, 0.08);
              border-color: #409eff;
            }
            
            &.active {
              border-color: #f39c12;
              box-shadow: 0 4px 15px rgba(243, 156, 18, 0.2);
              transform: translateY(-3px);
            }
            
            .timeline-dot {
              position: absolute;
              top: -10px;
              left: 50%;
              transform: translateX(-50%);
              width: 20px;
              height: 20px;
              background: #409eff;
              border: 4px solid #fff;
              border-radius: 50%;
              box-shadow: 0 2px 8px rgba(64, 158, 255, 0.3);
              z-index: 3;
            }
            
            .achievement-content {
              position: relative; /* 为伪元素定位提供参考 */
              /* 重大成果样式调整 */
              
              .achievement-year {
                font-size: 18px;
                font-weight: 700;
                color: #409eff;
                margin-bottom: 8px;
                text-align: center;
              }
              
              .achievement-title {
                font-size: 16px;
                font-weight: 600;
                color: #2c3e50;
                margin-bottom: 6px;
                line-height: 1.4;
              }
              
              .achievement-type {
                font-size: 12px;
                color: #f39c12;
                background: rgba(243, 156, 18, 0.1);
                padding: 4px 8px;
                border-radius: 12px;
                display: inline-block;
                margin-bottom: 10px;
                font-weight: 500;
              }
              
              .achievement-description {
                font-size: 13px;
                color: #606266;
                line-height: 1.5;
                margin-bottom: 12px;
                max-height: 60px; /* 固定高度，约等于3行文字 */
                /* 隐藏滚动条 */
                overflow-y: auto;
                overflow-x: hidden;
                scrollbar-width: none; /* Firefox */
                -ms-overflow-style: none; /* IE 10+ */
                
                /* 隐藏 WebKit 滚动条 */
                &::-webkit-scrollbar {
                  display: none;
                }
                
                /* 添加渐变遮罩效果，让滚动更自然 */
                /* 隐藏滚动条 */
                &::-webkit-scrollbar {
                  display: none;
                }
                
                /* 添加渐变遮罩效果，让滚动更自然 */
                &::after {
                  content: '';
                  position: absolute;
                  bottom: 0;
                  left: 0;
                  right: 0;
                  height: 8px;
                  background: linear-gradient(transparent, rgba(255, 255, 255, 0.8));
                  pointer-events: none;
                }
              }
              
              .achievement-impact {
                display: flex;
                align-items: center;
                gap: 6px;
                
                .impact-label {
                  font-size: 12px;
                  color: #909399;
                }
                
                .impact-stars {
                  display: flex;
                  gap: 2px;
                  
                  .el-icon {
                    font-size: 14px;
                  }
                }
              }
            }
          }
        }
      }
    }
    
    .timeline-controls {
      display: flex;
      justify-content: center;
      gap: 12px;
      
      .el-button {
        box-shadow: 0 2px 8px rgba(64, 158, 255, 0.3);
        transition: all 0.3s ease;
        
        &:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 4px 12px rgba(64, 158, 255, 0.4);
        }
        
        &:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
      }
    }
  }
}

@media (max-width: 768px) {
  .achievement-card {
    :deep(.el-card__body) {
      padding: 16px;
    }
  }
  
  .card-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
    
    .left-section {
      font-size: 15px;
    }
    
    .right-section {
      align-self: flex-end;
      
      .el-button {
        font-size: 13px;
        padding: 6px 12px;
      }
    }
  }
  
  .filter-controls {
    flex-direction: column;
    align-items: stretch;
    gap: 12px;
    padding: 16px;
    
    .filter-group {
      flex-direction: column;
      align-items: flex-start;
      
      label {
        font-size: 13px;
        margin-bottom: 4px;
      }
      
      :deep(.el-select) {
        width: 100% !important;
      }
      
      .time-control-group {
        flex-direction: column;
        align-items: stretch;
        gap: 8px;
        
        .time-mode-toggle {
          align-self: flex-start;
        }
      }
      
      :deep(.el-date-editor) {
        width: 100% !important;
      }
    }
  }
  
  .achievement-content {
    .charts-row {
      .chart-section {
        .section-header {
          padding: 12px 16px;
          
          .section-title {
            font-size: 13px;
            gap: 8px;
            
            .el-icon {
              font-size: 15px;
            }
          }
        }
        
        .chart-container {
          flex: 1 1 auto;
          display: flex;
          align-items: stretch;
          padding: 15px;
          
          .chart {
            width: 100%;
            height: 100%;
          }
        }
      }
    }
  }
}
</style>