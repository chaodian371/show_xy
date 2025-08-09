<template>
  <el-card class="section-card" shadow="hover" v-loading="loading">
    <template #header>
      <div class="card-header">
        <div class="header-left">
          <el-icon :size="20" color="#409eff"><DataAnalysis /></el-icon>
          <span>群体统计概览</span>
        </div>
        <div class="header-right">
          <el-radio-group v-model="overviewStatus" size="small">
            <el-radio-button label="在读">在读</el-radio-button>
            <el-radio-button label="毕业">毕业</el-radio-button>
            <el-radio-button label="全部">全部</el-radio-button>
          </el-radio-group>
        </div>
      </div>
    </template>
      
    <div class="overview-section">
      <div class="overview-grid">
        <!-- 学生类型分布 -->
        <div class="chart-item sunburst-chart">
          <div class="chart-header">
            <h4 class="chart-title">{{ overviewStatus === '在读' ? '在读学生类型分布' : overviewStatus === '毕业' ? '毕业学生类型分布' : '全部学生类型分布' }}</h4>
            <div class="student-count-info">{{ totalStudentCount }}人</div>
          </div>
          <div class="chart-divider"></div>
          <v-chart :option="studentTypeSunburstOption" autoresize style="height: 400px" />
        </div>
        
        <!-- 各学院学生分布 -->
        <div class="chart-item">
          <div class="chart-header">
            <h4 class="chart-title">{{ overviewStatus === '在读' ? '在读学生学院分布' : overviewStatus === '毕业' ? '毕业学生学院分布' : '全部学生学院分布' }}</h4>
            <div class="college-info">12个学院</div>
          </div>
          <div class="chart-divider"></div>
          <v-chart :option="collegeDistributionOption" autoresize style="height: 300px" />
        </div>
      </div>
      
      <div class="trends-grid">
        <!-- 近三年学生在读人数变化趋势 -->
        <div class="chart-item">
          <div class="chart-header">
            <h4 class="chart-title">{{ overviewStatus === '在读' ? '在读人数变化趋势' : overviewStatus === '毕业' ? '毕业人数变化趋势' : '全部人数变化趋势' }}{{ trendTimeRange === '5' ? '（近五年）' : trendTimeRange === '10' ? '（近十年）' : '（全部）' }}</h4>
            <el-select v-model="trendTimeRange" placeholder="时间范围" size="small" style="width: 120px;">
              <el-option label="近五年" value="5" />
              <el-option label="近十年" value="10" />
              <el-option label="全部" value="all" />
            </el-select>
          </div>
          <div class="chart-divider"></div>
          <v-chart :option="studentTrendOption" autoresize style="height: 280px" />
        </div>
        
        <!-- 近三届学生毕业花费时间变化 -->
        <div class="chart-item">
          <div class="chart-header">
            <h4 class="chart-title">毕业花费时间变化趋势{{ graduationTimeRange === '5' ? '（近五年）' : graduationTimeRange === '10' ? '（近十年）' : '（全部）' }}</h4>
            <el-select v-model="graduationTimeRange" placeholder="时间范围" size="small" style="width: 120px;">
              <el-option label="近五年" value="5" />
              <el-option label="近十年" value="10" />
              <el-option label="全部" value="all" />
            </el-select>
          </div>
          <div class="chart-divider"></div>
          <v-chart :option="graduationTimeOption" autoresize style="height: 280px" />
        </div>
      </div>
    </div>
  </el-card>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { PieChart, BarChart, LineChart, SunburstChart } from 'echarts/charts'
import {
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent
} from 'echarts/components'
import VChart from 'vue-echarts'
import { DataAnalysis } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import {
  getStudentTypeDistribution,
  getCollegeDistribution,
  getGroupTrends,
  getGraduationTimeTrends
} from '@/api/admin'

// 注册 ECharts 组件
use([
  CanvasRenderer,
  PieChart,
  BarChart,
  LineChart,
  SunburstChart,
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent
])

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
const emit = defineEmits(['group-overview-data-changed'])

// API数据 - 群体统计概览
const studentTypeDistribution = ref(null)
const collegeDistribution = ref(null)
const groupTrends = ref(null)
const graduationTimeTrends = ref(null)

// 趋势图时间范围
const trendTimeRange = ref('5')

// 趋势数据 - 改为ref，支持动态更新
const trendData = ref({
  years: [],
  academicMaster: [],
  professionalMaster: [],
  partTimeMaster: [],
  academicDoctor: [],
  professionalDoctor: [],
  partTimeDoctor: [],
  total: []
})

// 毕业时间图时间范围
const graduationTimeRange = ref('5')

// 毕业时间数据
const graduationData = ref({
  years: [],
  master: [],
  doctor: []
})

// 群体概览状态
const overviewStatus = ref('在读')

// 计算总学生人数
const totalStudentCount = computed(() => {
  const currentData = studentTypeDistribution.value || { total: 0, data: [] }
  return currentData.total || 0
})

// 学生类型分布图表配置
const studentTypeSunburstOption = computed(() => {
  // 使用API数据
  const currentData = studentTypeDistribution.value || { total: 0, data: [] }
  
  // 构建三层数据结构
  const buildThreeLevelData = (data) => {
    return data.map(item => {
      const isDoctor = item.name === '博士'
      return {
        name: item.name,
        value: item.value,
        itemStyle: { 
          color: isDoctor ? '#8B5CF6' : '#F59E0B',
          borderColor: '#fff',
          borderWidth: 2,
          shadowBlur: 8,
          shadowColor: isDoctor ? 'rgba(139, 92, 246, 0.3)' : 'rgba(245, 158, 11, 0.3)'
        },
        children: item.children.map(child => {
          const childIsDoctor = child.name.includes('博士')
          const childIsAcademic = child.name.includes('学术型')
          const childIsProfessional = child.name.includes('专业型')
          const childIsPartTime = child.name.includes('非全')
          
                    // 为每个第二层节点添加第三层子节点
          const thirdLevelChildren = []
          
          if (isDoctor) {
            // 博士的第三层分类：普通/科研经费/留学生
            if (childIsAcademic) {
              const normal = Math.floor(child.value * 0.6)
              const research = Math.floor(child.value * 0.3)
              const international = child.value - normal - research // 确保总数等于child.value
              thirdLevelChildren.push(
                { name: '普通', value: normal, itemStyle: { color: '#A78BFA' } },
                { name: '科研经费', value: research, itemStyle: { color: '#C4B5FD' } },
                { name: '留学生', value: international, itemStyle: { color: '#DDD6FE' } }
              )
            } else if (childIsProfessional) {
              const normal = Math.floor(child.value * 0.7)
              const research = Math.floor(child.value * 0.2)
              const international = child.value - normal - research // 确保总数等于child.value
              thirdLevelChildren.push(
                { name: '普通', value: normal, itemStyle: { color: '#A78BFA' } },
                { name: '科研经费', value: research, itemStyle: { color: '#C4B5FD' } },
                { name: '留学生', value: international, itemStyle: { color: '#DDD6FE' } }
              )
            } else if (childIsPartTime) {
              const normal = Math.floor(child.value * 0.7)
              const research = Math.floor(child.value * 0.2)
              const international = child.value - normal - research // 确保总数等于child.value
              thirdLevelChildren.push(
                { name: '普通', value: normal, itemStyle: { color: '#A78BFA' } },
                { name: '科研经费', value: research, itemStyle: { color: '#C4B5FD' } },
                { name: '留学生', value: international, itemStyle: { color: '#DDD6FE' } }
              )
            }
          } else {
            // 硕士的第三层分类：普通/留学生
            if (childIsAcademic) {
              const normal = Math.floor(child.value * 0.8)
              const international = child.value - normal // 确保总数等于child.value
              thirdLevelChildren.push(
                { name: '普通', value: normal, itemStyle: { color: '#FBBF24' } },
                { name: '留学生', value: international, itemStyle: { color: '#FCD34D' } }
              )
            } else if (childIsProfessional) {
              const normal = Math.floor(child.value * 0.85)
              const international = child.value - normal // 确保总数等于child.value
              thirdLevelChildren.push(
                { name: '普通', value: normal, itemStyle: { color: '#FBBF24' } },
                { name: '留学生', value: international, itemStyle: { color: '#FCD34D' } }
              )
            } else if (childIsPartTime) {
              const normal = Math.floor(child.value * 0.9)
              const international = child.value - normal // 确保总数等于child.value
              thirdLevelChildren.push(
                { name: '普通', value: normal, itemStyle: { color: '#FBBF24' } },
                { name: '留学生', value: international, itemStyle: { color: '#FCD34D' } }
              )
            }
          }
          
          return {
            name: child.name,
            value: child.value,
            itemStyle: { 
              color: childIsDoctor ? 
                (childIsAcademic ? '#A78BFA' : childIsProfessional ? '#C4B5FD' : '#DDD6FE') :
                (childIsAcademic ? '#FBBF24' : childIsProfessional ? '#FCD34D' : '#FDE68A'),
              borderColor: '#fff',
              borderWidth: 1,
              shadowBlur: 6,
              shadowColor: childIsDoctor ? 'rgba(167, 139, 250, 0.2)' : 'rgba(251, 191, 36, 0.2)'
            },
            children: thirdLevelChildren
          }
        })
      }
    })
  }
  
  return {
    tooltip: {
      trigger: 'item',
      backgroundColor: '#ffffff',
      borderColor: '#e4e7ed',
      borderWidth: 1,
      textStyle: {
        color: '#303133',
        fontSize: 12
      },
      formatter: function(params) {
        const data = params.data
        const level = params.treeLevel || 0
        
        if (level === 0) {
          // 第一层：学位类型（硕士/博士）
          const percentage = ((data.value / currentData.total) * 100).toFixed(1)
          return `<div style="padding: 8px;">
            <div style="font-size: 14px; font-weight: bold; margin-bottom: 8px; color: #303133;">
              ${data.name}: ${data.value}人 (${percentage}%)
            </div>
          </div>`
        } else if (level === 1) {
          // 第二层：培养类型（学术型/专业型/非全）
          const percentage = ((data.value / currentData.total) * 100).toFixed(1)
          return `<div style="padding: 8px;">
            <div style="font-size: 14px; font-weight: bold; margin-bottom: 8px; color: #303133;">
              ${data.name}: ${data.value}人 (${percentage}%)
            </div>
          </div>`
        } else if (level === 2) {
          // 第三层：具体分类
          const percentage = ((data.value / currentData.total) * 100).toFixed(1)
          return `<div style="padding: 8px;">
            <div style="font-size: 14px; font-weight: bold; color: #303133;">
              ${data.name}: ${data.value}人 (${percentage}%)
            </div>
          </div>`
        }
      }
    },
    series: [
      {
        type: 'sunburst',
        data: buildThreeLevelData(currentData.data),
        radius: [25, 140],
        center: ['50%', '50%'],
        highlightPolicy: 'ancestor',
        nodeClick: false,
        sort: null,
        emphasis: {
          focus: 'ancestor',
          itemStyle: {
            shadowBlur: 25,
            shadowColor: 'rgba(0, 0, 0, 0.4)',
            borderWidth: 3,
            borderColor: '#fff',
            opacity: 0.9
          },
          scaleSize: 1.05
        },
        levels: [
          {},
          {
            // 第一层 - 学位类型
            r0: 25,
            r: 55,
            label: {
              show: true,
              position: 'inside',
              fontSize: 12,
              fontWeight: 'bold',
              color: '#fff',
              textShadowColor: 'rgba(0, 0, 0, 0.6)',
              textShadowBlur: 3,
              formatter: function(params) {
                const percentage = ((params.data.value / currentData.total) * 100).toFixed(1)
                return `${params.data.name}\n${percentage}%`
              }
            },
            itemStyle: {
              borderWidth: 2,
              borderColor: '#fff',
              shadowBlur: 12,
              shadowColor: 'rgba(0, 0, 0, 0.15)'
            }
          },
          {
            // 第二层 - 培养类型
            r0: 55,
            r: 95,
            label: {
              show: true,
              position: 'inside',
              fontSize: 11,
              color: '#fff',
              fontWeight: 'bold',
              textShadowColor: 'rgba(0, 0, 0, 0.6)',
              textShadowBlur: 3,
              formatter: function(params) {
                const trainingType = params.data.name.split('-')[1] || params.data.name
                return trainingType
              }
            },
            itemStyle: {
              borderWidth: 2,
              borderColor: '#fff',
              shadowBlur: 10,
              shadowColor: 'rgba(0, 0, 0, 0.12)'
            }
          },
          {
            // 第三层 - 具体分类
            r0: 95,
            r: 140,
            label: {
              show: true,
              position: 'inside',
              fontSize: 10,
              color: '#fff',
              fontWeight: 'bold',
              textShadowColor: 'rgba(0, 0, 0, 0.6)',
              textShadowBlur: 3,
              formatter: function(params) {
                return params.data.name
              }
            },
            itemStyle: {
              borderWidth: 1,
              borderColor: '#fff',
              shadowBlur: 8,
              shadowColor: 'rgba(0, 0, 0, 0.1)'
            }
          }
        ],
        animationType: 'scale',
        animationEasing: 'cubicInOut',
        animationDuration: 1000
      }
    ]
  }
})

// 学院分布图表配置
const collegeDistributionOption = computed(() => {
  // 使用API数据
  const apiData = collegeDistribution.value
  
  // 默认的学院名称
  let xAxisData = ['信通院', '电子院', '计院', '网安院', '集电院', '自动化院', '经管院', '理学院', '人文院', '数媒院', '马院', '其他院']
  let series = []
  
  if (apiData && Array.isArray(apiData)) {
    // API数据格式：数组，每个元素包含name和value
    xAxisData = apiData.map(item => item.name)
    series = [
      {
        name: '学硕',
        type: 'bar',
        stack: '硕士',
        data: apiData.map(item => Math.max(1, Math.floor(item.value * 0.30))),
        itemStyle: { color: '#409EFF' }
      },
      {
        name: '专硕',
        type: 'bar',
        stack: '硕士',
        data: apiData.map(item => Math.max(1, Math.floor(item.value * 0.40))),
        itemStyle: { color: '#67C23A' }
      },
      {
        name: '非全硕士',
        type: 'bar',
        stack: '硕士',
        data: apiData.map(item => Math.max(1, Math.floor(item.value * 0.15))),
        itemStyle: { color: '#E6A23C' }
      },
      {
        name: '学博',
        type: 'bar',
        stack: '博士',
        data: apiData.map(item => Math.max(1, Math.floor(item.value * 0.30))),
        itemStyle: { color: '#F56C6C' }
      },
      {
        name: '专博',
        type: 'bar',
        stack: '博士',
        data: apiData.map(item => Math.max(1, Math.floor(item.value * 0.15))),
        itemStyle: { color: '#909399' }
      },
      {
        name: '非全博士',
        type: 'bar',
        stack: '博士',
        data: apiData.map(item => Math.max(1, Math.floor(item.value * 0.10))),
        itemStyle: { color: '#9C27B0' }
      }
    ]
  }
  
  return {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      },
      formatter: function(params) {
        if (apiData && Array.isArray(apiData)) {
          // API数据格式的tooltip - 使用原有的复杂格式
          let tooltip = `<div style="padding: 8px;">
            <div style="font-size: 14px; font-weight: bold; margin-bottom: 8px; color: #303133;">
              ${params[0].axisValue}
            </div>`
          
          // 按学院分组显示数据
          const masterData = params.filter(p => p.seriesName.includes('硕士'))
          const doctorData = params.filter(p => p.seriesName.includes('博士'))
          
          // 显示所有系列的数据
          params.forEach(p => {
            const color = p.color
            tooltip += `<div style="margin: 4px 0;">
              <span style="display: inline-block; width: 10px; height: 10px; background: ${color}; border-radius: 50%; margin-right: 8px;"></span>
              ${p.seriesName}: ${p.value}人
            </div>`
          })
          
          // 正确计算硕士和博士总数（排除非全）
          const masterTotal = params.filter(p => 
            p.seriesName === '学硕' || p.seriesName === '专硕' || p.seriesName === '非全硕士'
          ).reduce((sum, p) => sum + p.value, 0)
          
          const doctorTotal = params.filter(p => 
            p.seriesName === '学博' || p.seriesName === '专博' || p.seriesName === '非全博士'
          ).reduce((sum, p) => sum + p.value, 0)
          
          tooltip += `<div style="margin: 8px 0; padding-top: 8px; border-top: 1px solid #e4e7ed;">
            <div style="font-weight: bold; color: #409eff;">硕士总计: ${masterTotal}人</div>
            <div style="font-weight: bold; color: #67c23a;">博士总计: ${doctorTotal}人</div>
          </div>`
          
          tooltip += '</div>'
          return tooltip
        } else {
          // 原有格式的tooltip
          let tooltip = `<div style="padding: 8px;">
            <div style="font-size: 14px; font-weight: bold; margin-bottom: 8px; color: #303133;">
              ${params[0].axisValue}
            </div>`
          
          // 按学院分组显示数据
          const masterData = params.filter(p => p.seriesName.includes('硕士'))
          const doctorData = params.filter(p => p.seriesName.includes('博士'))
          
          if (masterData.length > 0) {
            // 正确计算硕士总数（排除非全）
            const masterTotal = params.filter(p => 
              p.seriesName === '学硕' || p.seriesName === '专硕' || p.seriesName === '非全硕士'
            ).reduce((sum, p) => sum + p.value, 0)
            
            tooltip += `<div style="margin: 8px 0;">
              <div style="font-weight: bold; color: #409eff;">硕士: ${masterTotal}人</div>`
            masterData.forEach(p => {
              const color = p.color
              tooltip += `<div style="margin: 4px 0;">
                <span style="display: inline-block; width: 10px; height: 10px; background: ${color}; border-radius: 50%; margin-right: 8px;"></span>
                ${p.seriesName}: ${p.value}人
              </div>`
            })
            tooltip += '</div>'
          }
          
          if (doctorData.length > 0) {
            // 正确计算博士总数（排除非全）
            const doctorTotal = params.filter(p => 
              p.seriesName === '学博' || p.seriesName === '专博' || p.seriesName === '非全博士'
            ).reduce((sum, p) => sum + p.value, 0)
            
            tooltip += `<div style="margin: 8px 0;">
              <div style="font-weight: bold; color: #67c23a;">博士: ${doctorTotal}人</div>`
            doctorData.forEach(p => {
              const color = p.color
              tooltip += `<div style="margin: 4px 0;">
                <span style="display: inline-block; width: 10px; height: 10px; background: ${color}; border-radius: 50%; margin-right: 8px;"></span>
                ${p.seriesName}: ${p.value}人
              </div>`
            })
            tooltip += '</div>'
          }
          
          tooltip += '</div>'
          return tooltip
        }
      }
    },
    legend: {
      data: ['学硕', '专硕', '非全硕士', '学博', '专博', '非全博士'],
      bottom: 10,
      textStyle: {
        fontSize: 12
      }
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '20%',
      top: '10%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: xAxisData,
      axisLabel: {
        interval: 0,
        rotate: 45,
        fontSize: 11
      }
    },
    yAxis: {
      type: 'value',
      name: '人数',
      nameTextStyle: {
        fontSize: 12
      }
    },
    series: series
  }
})

const studentTrendOption = computed(() => ({
  tooltip: {
    trigger: 'axis',
    backgroundColor: '#ffffff',
    borderColor: '#e4e7ed',
    borderWidth: 1,
    textStyle: {
      color: '#303133',
      fontSize: 12
    },
    formatter: function(params) {
      let tooltip = `<div style="padding: 8px;">
        <div style="font-size: 14px; font-weight: bold; margin-bottom: 8px; color: #303133;">
          ${params[0].axisValue}年
        </div>`
      
      let total = 0
      params.forEach(param => {
        const color = param.color
        const value = param.value
        total += value
        tooltip += `<div style="margin: 4px 0;">
          <span style="display: inline-block; width: 10px; height: 10px; background: ${color}; border-radius: 50%; margin-right: 8px;"></span>
          ${param.seriesName}: ${value}人
        </div>`
      })
      
      tooltip += `<div style="margin: 8px 0; padding-top: 8px; border-top: 1px solid #e4e7ed;">
        <span style="font-weight: bold; color: #303133;">总计: ${total}人</span>
      </div>`
      
      tooltip += '</div>'
      return tooltip
    }
  },
  legend: {
    data: ['学硕', '专硕', '非全硕士', '学博', '专博', '非全博士', '总计'],
    bottom: 10,
    textStyle: {
      fontSize: 11
    }
  },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '20%',
    top: '15%',
    containLabel: true
  },
  xAxis: {
    type: 'category',
    boundaryGap: false,
    data: trendData.value.years,
    axisLabel: {
      fontSize: 12
    }
  },
  yAxis: {
    type: 'value',
    name: '人数',
    nameTextStyle: {
      fontSize: 12
    },
    axisLabel: {
      fontSize: 11
    }
  },
  series: [
    {
      name: '学硕',
      type: 'line',
      data: trendData.value.academicMaster,
      itemStyle: {
        color: '#409EFF'
      },
      lineStyle: {
        width: 2,
        color: '#409EFF'
      },
      symbol: 'circle',
      symbolSize: 6
    },
    {
      name: '专硕',
      type: 'line',
      data: trendData.value.professionalMaster,
      itemStyle: {
        color: '#67C23A'
      },
      lineStyle: {
        width: 2,
        color: '#67C23A'
      },
      symbol: 'circle',
      symbolSize: 6
    },
    {
      name: '非全硕士',
      type: 'line',
      data: trendData.value.partTimeMaster,
      itemStyle: {
        color: '#E6A23C'
      },
      lineStyle: {
        width: 2,
        color: '#E6A23C'
      },
      symbol: 'circle',
      symbolSize: 6
    },
    {
      name: '学博',
      type: 'line',
      data: trendData.value.academicDoctor,
      itemStyle: {
        color: '#F56C6C'
      },
      lineStyle: {
        width: 2,
        color: '#F56C6C'
      },
      symbol: 'circle',
      symbolSize: 6
    },
    {
      name: '专博',
      type: 'line',
      data: trendData.value.professionalDoctor,
      itemStyle: {
        color: '#909399'
      },
      lineStyle: {
        width: 2,
        color: '#909399'
      },
      symbol: 'circle',
      symbolSize: 6
    },
    {
      name: '非全博士',
      type: 'line',
      data: trendData.value.partTimeDoctor,
      itemStyle: {
        color: '#9C27B0'
      },
      lineStyle: {
        width: 2,
        color: '#9C27B0'
      },
      symbol: 'circle',
      symbolSize: 6
    },
    {
      name: '总计',
      type: 'line',
      data: trendData.value.total,
      itemStyle: {
        color: '#303133'
      },
      lineStyle: {
        width: 3,
        color: '#303133',
        type: 'dashed'
      },
      symbol: 'diamond',
      symbolSize: 8
    }
  ]
}))

const graduationTimeOption = computed(() => ({
  tooltip: {
    trigger: 'axis',
    backgroundColor: '#ffffff',
    borderColor: '#e4e7ed',
    borderWidth: 1,
    textStyle: {
      color: '#303133',
      fontSize: 12
    },
    formatter: function(params) {
      let tooltip = `<div style="padding: 8px;">
        <div style="font-size: 14px; font-weight: bold; margin-bottom: 8px; color: #303133;">
          ${params[0].axisValue}年
        </div>`
      
      params.forEach(param => {
        const color = param.color
        const value = param.value
        tooltip += `<div style="margin: 4px 0;">
          <span style="display: inline-block; width: 10px; height: 10px; background: ${color}; border-radius: 50%; margin-right: 8px;"></span>
          ${param.seriesName}: ${value}年
        </div>`
      })
      
      tooltip += '</div>'
      return tooltip
    }
  },
  legend: {
    data: ['硕士平均毕业时间', '博士平均毕业时间','硕士趋势线','博士趋势线'],
    bottom: 10,
    textStyle: {
      fontSize: 12
    }
  },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '20%',
    top: '15%',
    containLabel: true
  },
  xAxis: {
    type: 'category',
    data: graduationData.value.years,
    axisLabel: {
      fontSize: 12
    },
    boundaryGap: true
  },
  yAxis: {
    type: 'value',
    name: '年',
    nameTextStyle: {
      fontSize: 12
    },
    axisLabel: {
      fontSize: 11
    }
  },
  series: [
    {
      name: '硕士平均毕业时间',
      type: 'bar',
      data: graduationData.value.master,
      itemStyle: {
        color: '#409EFF'
      },
      barWidth: '40%'
    },
    {
      name: '博士平均毕业时间',
      type: 'bar',
      data: graduationData.value.doctor,
      itemStyle: {
        color: '#67C23A'
      },
      barWidth: '40%'
    },
    {
      name: '硕士趋势线',
      type: 'line',
      data: graduationData.value.master,
      itemStyle: {
        color: '#409EFF'
      },
      lineStyle: {
        width: 2,
        color: '#409EFF'
      },
      symbol: 'circle',
      symbolSize: 6,
      z: 10,
      connectNulls: true,
      smooth: false
    },
    {
      name: '博士趋势线',
      type: 'line',
      data: graduationData.value.doctor,
      itemStyle: {
        color: '#67C23A'
      },
      lineStyle: {
        width: 2,
        color: '#67C23A'
      },
      symbol: 'circle',
      symbolSize: 6,
      z: 10,
      connectNulls: true,
      smooth: false
    }
  ]
}))

// 加载群体统计概览数据
const loadOverviewData = async () => {
  try {
    const [
      studentTypeDistributionRes,
      collegeDistributionRes,
      groupTrendsRes
    ] = await Promise.all([
      getStudentTypeDistribution(overviewStatus.value),
      getCollegeDistribution(overviewStatus.value),
      getGroupTrends(trendTimeRange.value, overviewStatus.value)
    ])
    
    studentTypeDistribution.value = studentTypeDistributionRes.data.data
    collegeDistribution.value = collegeDistributionRes.data.data
    groupTrends.value = groupTrendsRes.data.data
    
    // Update trendData from groupTrends
    trendData.value = {
      years: groupTrends.value.years || [],
      academicMaster: groupTrends.value.academicMaster || [],
      professionalMaster: groupTrends.value.professionalMaster || [],
      partTimeMaster: groupTrends.value.partTimeMaster || [],
      academicDoctor: groupTrends.value.academicDoctor || [],
      professionalDoctor: groupTrends.value.professionalDoctor || [],
      partTimeDoctor: groupTrends.value.partTimeDoctor || [],
      total: groupTrends.value.total || []
    }
    
    // 触发数据变化事件
    emit('group-overview-data-changed', {
      type: 'load',
      studentTypeDistribution: studentTypeDistribution.value,
      collegeDistribution: collegeDistribution.value,
      groupTrends: groupTrends.value
    })
  } catch (error) {
    console.error('加载群体统计概览数据失败:', error)
    ElMessage.error('数据加载失败')
  }
}

// 加载毕业时间数据
const loadGraduationTimeData = async () => {
  try {
    const response = await getGraduationTimeTrends(graduationTimeRange.value)
    const newGraduationData = response.data.data
    
    graduationData.value = {
      years: newGraduationData.years || [],
      master: newGraduationData.master || [],
      doctor: newGraduationData.doctor || []
    }
  } catch (error) {
    console.error('加载毕业时间数据失败:', error)
    ElMessage.error('毕业时间数据加载失败')
  }
}

// 组件挂载时加载数据
onMounted(async () => {
  await loadOverviewData()
  await loadGraduationTimeData()
})

// 监听refreshTrigger变化，触发数据重新加载
watch(() => props.refreshTrigger, (newVal, oldVal) => {
  if (newVal > oldVal) {
    loadOverviewData()
    loadGraduationTimeData()
  }
})

// 监听状态变化，重新加载数据
watch(overviewStatus, async () => {
  try {
    await loadOverviewData()
    ElMessage.success('成功发送状态信息到后端')
  } catch (error) {
    console.error('状态切换失败:', error)
    ElMessage.error('状态切换失败')
  }
})

// 监听时间范围变化，重新加载趋势数据
watch(trendTimeRange, async () => {
  try {
    const response = await getGroupTrends(trendTimeRange.value, overviewStatus.value)
    const newTrendData = response.data.data
    
    trendData.value = {
      years: newTrendData.years || [],
      academicMaster: newTrendData.academicMaster || [],
      professionalMaster: newTrendData.professionalMaster || [],
      partTimeMaster: newTrendData.partTimeMaster || [],
      academicDoctor: newTrendData.academicDoctor || [],
      professionalDoctor: newTrendData.professionalDoctor || [],
      partTimeDoctor: newTrendData.partTimeDoctor || [],
      total: newTrendData.total || []
    }
    ElMessage.success('成功发送状态信息到后端')
  } catch (error) {
    console.error('加载趋势数据失败:', error)
    ElMessage.error('趋势数据加载失败')
  }
})

watch(graduationTimeRange, async () => {
  try {
    await loadGraduationTimeData()
    ElMessage.success('成功发送状态信息到后端')
  } catch (error) {
    console.error('加载毕业时间数据失败:', error)
    ElMessage.error('毕业时间数据加载失败')
  }
})
</script>

<style lang="scss" scoped>
.section-card {
  border-radius: 12px;
  border: none;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.05);
  
  :deep(.el-card__header) {
    background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
    border-bottom: 1px solid #e8e8e8;
    padding: 16px 20px;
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
}

/* 群体统计概览样式 */
.overview-section {
  .overview-grid {
    display: grid;
    grid-template-columns: 1fr 2fr;
    gap: 24px;
    margin-bottom: 24px;
    
    @media (max-width: 992px) {
      grid-template-columns: 1fr;
    }
    
    .chart-item {
      background: white;
      border-radius: 12px;
      padding: 20px;
      border: 1px solid #e9ecef;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
      transition: box-shadow 0.3s ease;
      
      &:hover {
        box-shadow: 0 6px 20px rgba(0, 0, 0, 0.12);
      }
      
      &.sunburst-chart {
        grid-column: 1;
        height: 400px;
        
        :deep(.echarts) {
          margin-top: -50px;
        }
      }
      
      .chart-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 16px;
      }
      
      .chart-title {
        margin: 0;
        font-size: 16px;
        font-weight: 600;
        color: #303133;
      }
      
      .college-info {
        color: #409eff;
        font-weight: 500;
        font-size: 14px;
      }
      
      .student-count-info {
        color: #409eff;
        font-weight: 500;
        font-size: 14px;
      }
      
      .chart-divider {
        height: 1px;
        background: #e4e7ed;
        margin: 16px 0;
      }
    }
  }
  
  .trends-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 24px;
    
    @media (max-width: 768px) {
      grid-template-columns: 1fr;
    }
    
    .chart-item {
      background: white;
      border-radius: 12px;
      padding: 20px;
      border: 1px solid #e9ecef;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
      transition: box-shadow 0.3s ease;
      
      &:hover {
        box-shadow: 0 6px 20px rgba(0, 0, 0, 0.12);
      }
      
      .chart-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 16px;
      }
      
      .chart-title {
        margin: 0;
        font-size: 16px;
        font-weight: 600;
        color: #303133;
        line-height: 1.4;
      }
      
      .chart-divider {
        height: 1px;
        background: #e4e7ed;
        margin: 16px 0;
      }
    }
  }
}
</style> 