<template>
  <el-card class="section-card" shadow="hover">
    <template #header>
      <div class="card-header">
        <div class="header-left">
          <el-icon :size="20" color="#409eff"><TrendCharts /></el-icon>
          <span>六力群体分析对比</span>
        </div>
      </div>
    </template>
    
    <div class="six-powers-analysis">
      <!-- 筛选表单 -->
      <div class="filter-form">
        <div class="filter-results">
          <!-- 筛选结果显示 -->
          <div v-if="currentFilters.length > 0" class="filter-results">
            <div v-for="(filter, index) in currentFilters" :key="filter.id" class="filter-result-item">
              <span class="filter-label">筛选{{ index + 1 }}：</span>
              <span class="filter-content">{{ filter.description }}</span>
              <el-button type="text" size="small" @click="removeFilter(index)" class="remove-filter">
                <el-icon><Close /></el-icon>
              </el-button>
            </div>
          </div>
        </div>
        
        <div class="filter-row">
          <div class="filter-group">
            <label class="filter-label">年级</label>
            <el-select v-model="sixPowersFilters.grade" placeholder="选择年级" size="small" class="filter-item">
              <el-option label="全部年级" value="all" />
              <el-option label="2021级" value="2021" />
              <el-option label="2022级" value="2022" />
              <el-option label="2023级" value="2023" />
            </el-select>
          </div>
          <div class="filter-group">
            <label class="filter-label">学院</label>
            <el-select v-model="sixPowersFilters.college" placeholder="选择学院" size="small" class="filter-item">
              <el-option label="全部学院" value="all" />
              <el-option label="计算机学院" value="computer" />
              <el-option label="理学院" value="science" />
              <el-option label="工学院" value="engineering" />
            </el-select>
          </div>
          <div class="filter-group">
            <label class="filter-label">学科</label>
            <el-select v-model="sixPowersFilters.discipline" placeholder="选择学科" size="small" class="filter-item">
              <el-option label="全部学科" value="all" />
              <el-option label="计算机科学与技术" value="cs" />
              <el-option label="软件工程" value="se" />
              <el-option label="人工智能" value="ai" />
            </el-select>
          </div>
          <div class="filter-group">
            <label class="filter-label">学生类型</label>
            <el-select v-model="sixPowersFilters.studentType" placeholder="选择学生类型" size="small" class="filter-item">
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
            <el-input v-model="sixPowersFilters.mentor" placeholder="输入导师姓名" size="small" class="filter-item" />
          </div>
          <div class="filter-group">
            <label class="filter-label">姓名</label>
            <el-input v-model="sixPowersFilters.name" placeholder="输入学生姓名" size="small" class="filter-item" />
          </div>
          <div class="filter-group time-filter-group">
            <label class="filter-label">时间</label>
            <div class="time-control-group">
              <el-date-picker
                v-model="sixPowersFilters.time"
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
            </div>
          </div>
        </div>
        
        <!-- 第二行筛选条件 -->
        <div class="filter-row">
          <div class="filter-group">
            <label class="filter-label">六力</label>
            <el-select v-model="sixPowersFilters.sixPower" placeholder="选择六力类型" size="small" class="filter-item">
              <el-option label="全部六力" value="all" />
              <el-option label="硬实力" value="hard" />
              <el-option label="软实力" value="soft" />
              <el-option label="转化力" value="transformation" />
              <el-option label="平衡力" value="balance" />
              <el-option label="发展力" value="development" />
              <el-option label="模范力" value="roleModel" />
            </el-select>
          </div>
        </div>
        <div class="filter-button-row">
          <el-button type="primary" size="small" @click="applySixPowersFilters">添加筛选</el-button>
          <el-button type="default" size="small" @click="resetSixPowersFilters">筛选重置</el-button>
        </div>
      </div>
      
      <div class="analysis-content">
        <!-- 图表行：雷达图和轨迹图 -->
        <div class="charts-row">
          <!-- 六力雷达图 -->
          <div class="radar-section">
            <div class="chart-header">
              <h4 class="section-title">六力雷达图</h4>
            </div>
            <div class="radar-container">
              <v-chart :option="sixPowersRadarOption" autoresize style="height: 400px" />
            </div>
          </div>
          
          <!-- 成长轨迹动态图 -->
          <div class="trajectory-section">
            <div class="chart-header">
              <h4 class="section-title">成长轨迹动态图</h4>
            </div>
            <v-chart :option="trajectoryOption" autoresize style="height: 400px" />
          </div>
        </div>
        
        <!-- 六力详细诊断面板 -->
        <div class="diagnosis-section">
          <div class="chart-header" @click="diagnosisPanelCollapsed = !diagnosisPanelCollapsed" style="cursor: pointer;">
            <div class="header-content">
              <h4 class="section-title">六力详细诊断面板</h4>
              <div class="section-subtitle">
                {{ currentFilters.length > 0 ? `显示${currentFilters.length}个筛选群体的六力平均值对比` : '显示全部学生的六力平均值' }}
              </div>
            </div>
            <el-icon :class="['collapse-icon', { 'collapsed': diagnosisPanelCollapsed }]">
              <ArrowDown />
            </el-icon>
          </div>
          
          <div v-show="!diagnosisPanelCollapsed" class="diagnosis-content">
            <div class="powers-diagnosis">
              <div v-for="power in sixPowers" :key="power.name" class="power-diagnosis">
                <div class="power-header">
                  <h5 class="power-title">■{{ power.name }}</h5>
                  <div class="power-averages">
                    <template v-if="currentFilters.length > 0">
                      <span v-for="(avg, index) in power.averages" :key="index" class="filter-avg">
                        筛选{{ index + 1 }}: {{ avg.toFixed(1) }}
                        <span v-if="index < power.averages.length - 1"> | </span>
                      </span>
                      <span class="all-avg"> | 全部平均: {{ allStudentsSixPowers.find(p => p.name === power.name)?.avg.toFixed(1) }}</span>
                    </template>
                    <template v-else>
                      全部平均: {{ power.averages[0].toFixed(1) }}
                    </template>
                  </div>
                </div>
                <div class="power-metrics">
                  <div v-for="metric in power.metrics" :key="metric.name" class="metric-item">
                    <span class="metric-name">{{ metric.name }}</span>
                    <span class="metric-value">
                      <template v-if="currentFilters.length > 0">
                        <span v-for="(value, index) in metric.values" :key="index" class="filter-value">
                          筛选{{ index + 1 }}: {{ value.toFixed(1) }}
                          <span v-if="index < metric.values.length - 1"> | </span>
                        </span>
                        <span class="all-value"> | 全部: {{ allStudentsSixPowers.find(p => p.name === power.name)?.metrics.find(m => m.name === metric.name)?.value.toFixed(1) }}</span>
                      </template>
                      <template v-else>
                        全部: {{ metric.values[0].toFixed(1) }}
                      </template>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </el-card>
</template>

<script setup>
import { ref, computed, onMounted, watch, nextTick } from 'vue'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { LineChart, RadarChart } from 'echarts/charts'
import {
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent
} from 'echarts/components'
import VChart from 'vue-echarts'
import { TrendCharts, Close, ArrowDown } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import { getSixPowersData, getGrowthTrajectoryData } from '@/api/admin'

// 注册 ECharts 组件
use([
  CanvasRenderer,
  LineChart,
  RadarChart,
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
  },
  overviewStatus: {
    type: String,
    default: '在读'
  }
})

// 定义emits
const emit = defineEmits(['six-powers-data-changed'])

// 筛选条件 - 六力群体分析对比
const sixPowersFilters = ref({
  grade: 'all',
  college: 'all',
  discipline: 'all',
  studentType: 'all',
  sixPower: 'all',
  team: 'all',
  mentor: '',
  name: '',
  time: null,
  timeMode: 'month' // 只支持年月模式
})

// 当前筛选条件 - 六力群体分析对比（支持最多四个群体）
const currentFilters = ref([])

// 折叠状态
const diagnosisPanelCollapsed = ref(true)

// 六力数据 - 全部学生平均值
const allStudentsSixPowers = ref([
  {
    name: '硬实力',
    avg: 73,
    metrics: [
      { name: '核心论文', value: 2.1 },
      { name: '专利授权', value: 0.8 },
      { name: '课程成绩', value: 85.2 },
      { name: '技术报告', value: 3.5 },
      { name: '科研项目', value: 1.2 }
    ]
  },
  {
    name: '软实力',
    avg: 68,
    metrics: [
      { name: '学生干部级别', value: 2.3 },
      { name: '组织活动规模', value: 150 },
      { name: '英语六级成绩', value: 520 },
      { name: '演讲比赛获奖', value: 1.2 },
      { name: '媒体发表', value: 2.1 }
    ]
  },
  {
    name: '转化力',
    avg: 65,
    metrics: [
      { name: '竞赛获奖', value: 2.8 },
      { name: '成果转化', value: 0.5 },
      { name: '企业合作', value: 1.2 },
      { name: '项目落地', value: 0.8 },
      { name: '技术转移', value: 0.3 }
    ]
  },
  {
    name: '平衡力',
    avg: 72,
    metrics: [
      { name: '压力指数', value: 65 },
      { name: '作息规律', value: 7.2 },
      { name: '社交频率', value: 3.8 },
      { name: '心理咨询', value: 0.5 },
      { name: '运动频率', value: 2.1 }
    ]
  },
  {
    name: '发展力',
    avg: 70,
    metrics: [
      { name: '实习次数', value: 1.8 },
      { name: '专业培训', value: 3.2 },
      { name: '行业峰会参与', value: 1.5 }
    ]
  },
  {
    name: '模范力',
    avg: 69,
    metrics: [
      { name: '荣誉奖项', value: 2.5 },
      { name: '品德评分', value: 88.5 },
      { name: '政治面貌', value: 2.8 },
      { name: '媒体报道', value: 1.2 },
      { name: '志愿服务时长', value: 45 }
    ]
  }
])

// 六力数据 - 筛选后的数据
const sixPowers = ref([
  {
    name: '硬实力',
    averages: [73],
    metrics: [
      { name: '核心论文', values: [2.1] },
      { name: '专利授权', values: [0.8] },
      { name: '课程成绩', values: [85.2] },
      { name: '技术报告', values: [3.5] },
      { name: '科研项目', values: [1.2] }
    ]
  },
  {
    name: '软实力',
    averages: [68],
    metrics: [
      { name: '学生干部级别', values: [2.3] },
      { name: '组织活动规模', values: [150] },
      { name: '英语六级成绩', values: [520] },
      { name: '演讲比赛获奖', values: [1.2] },
      { name: '媒体发表', values: [2.1] }
    ]
  },
  {
    name: '转化力',
    averages: [65],
    metrics: [
      { name: '竞赛获奖', values: [2.8] },
      { name: '成果转化', values: [0.5] },
      { name: '企业合作', values: [1.2] },
      { name: '项目落地', values: [0.8] },
      { name: '技术转移', values: [0.3] }
    ]
  },
  {
    name: '平衡力',
    averages: [72],
    metrics: [
      { name: '压力指数', values: [65] },
      { name: '作息规律', values: [7.2] },
      { name: '社交频率', values: [3.8] },
      { name: '心理咨询', values: [0.5] },
      { name: '运动频率', values: [2.1] }
    ]
  },
  {
    name: '发展力',
    averages: [70],
    metrics: [
      { name: '实习次数', values: [1.8] },
      { name: '专业培训', values: [3.2] },
      { name: '行业峰会参与', values: [1.5] }
    ]
  },
  {
    name: '模范力',
    averages: [69],
    metrics: [
      { name: '荣誉奖项', values: [2.5] },
      { name: '品德评分', values: [88.5] },
      { name: '政治面貌', values: [2.8] },
      { name: '媒体报道', values: [1.2] },
      { name: '志愿服务时长', values: [45] }
    ]
  }
])

// 成长轨迹数据
const growthTrajectoryData = ref({
  timePoints: ['2022.09.01', '2023.03.01', '2023.09.01', '2024.03.01', '2024.06.01'],
  series: [
    {
      name: '综合能力',
      data: [65, 68, 72, 75, 78]
    }
  ]
})

// 生成筛选描述
const generateFilterDescription = (filter) => {
  const parts = []
  
  if (filter.grade !== 'all') {
    parts.push(`${filter.grade}级`)
  }
  if (filter.college !== 'all') {
    const collegeMap = {
      'computer': '计算机学院',
      'science': '理学院',
      'engineering': '工学院'
    }
    parts.push(collegeMap[filter.college] || filter.college)
  }
  if (filter.discipline !== 'all') {
    const disciplineMap = {
      'cs': '计算机科学与技术',
      'se': '软件工程',
      'ai': '人工智能'
    }
    parts.push(disciplineMap[filter.discipline] || filter.discipline)
  }
  if (filter.studentType !== 'all') {
    const typeMap = {
      'academic_master': '学硕',
      'professional_master': '专硕',
      'parttime_master': '非全硕士',
      'academic_doctor': '学博',
      'professional_doctor': '专博',
      'parttime_doctor': '非全博士'
    }
    parts.push(typeMap[filter.studentType] || filter.studentType)
  }
  if (filter.sixPower !== 'all') {
    const sixPowerMap = {
      'hard': '硬实力',
      'soft': '软实力',
      'transformation': '转化力',
      'balance': '平衡力',
      'development': '发展力',
      'roleModel': '模范力'
    }
    parts.push(sixPowerMap[filter.sixPower] || filter.sixPower)
  }
  if (filter.mentor) {
    parts.push(`导师:${filter.mentor}`)
  }
  if (filter.name) {
    parts.push(`姓名:${filter.name}`)
  }
  if (filter.time && filter.time.length === 2) {
    parts.push(`${filter.time[0]}~${filter.time[1]}`)
  }
  
  return parts.join(' ')
}

// 时间模式已固定为年月模式，无需切换

// 处理筛选变化
const handleFilterChange = () => {
  // 可以在这里添加筛选变化的处理逻辑
  console.log('筛选条件变化:', sixPowersFilters.value)
}

// 应用六力群体分析对比筛选
const applySixPowersFilters = async () => {
  // 检查是否已达到最大筛选数量
  if (currentFilters.value.length >= 4) {
    ElMessage.warning('最多只能添加4个筛选条件')
    return
  }
  
  // 检查是否有有效的筛选条件
  const hasValidFilter = sixPowersFilters.value.grade !== 'all' || 
                        sixPowersFilters.value.college !== 'all' || 
                        sixPowersFilters.value.discipline !== 'all' || 
                        sixPowersFilters.value.studentType !== 'all' || 
                        sixPowersFilters.value.sixPower !== 'all' ||
                        sixPowersFilters.value.mentor || 
                        sixPowersFilters.value.name || 
                        sixPowersFilters.value.time
  
  if (!hasValidFilter) {
    ElMessage.warning('请至少选择一个筛选条件')
    return
  }

  try {
    // 显示发送状态到后端的提示
    ElMessage.info('正在发送筛选状态到后端...')
    
    // 记录筛选参数
    console.log('发送筛选参数到后端:', sixPowersFilters.value)
    
    // 调用API获取筛选后的六力数据和成长轨迹数据
    const [sixPowersResponse, trajectoryResponse] = await Promise.all([
      getSixPowersData(sixPowersFilters.value),
      getGrowthTrajectoryData(sixPowersFilters.value)
    ])
    
    console.log('六力数据响应:', sixPowersResponse.data)
    console.log('成长轨迹数据响应:', trajectoryResponse.data)
    
    const filteredSixPowersData = sixPowersResponse.data.data
    const filteredTrajectoryData = trajectoryResponse.data.data

    // 生成筛选描述
    const filterDescription = generateFilterDescription(sixPowersFilters.value)
    
    // 添加新的筛选条件
    currentFilters.value.push({
      id: Date.now(),
      description: filterDescription,
      filters: { ...sixPowersFilters.value },
      data: filteredSixPowersData, // 保存筛选后的六力数据
      trajectoryData: filteredTrajectoryData // 保存筛选后的成长轨迹数据
    })
    
    // 更新六力数据
    updateSixPowersData()
    
    // 更新成长轨迹数据为最新的筛选数据
    growthTrajectoryData.value = filteredTrajectoryData
    
    // 重置筛选表单（不清空currentFilters）
    sixPowersFilters.value = {
      grade: 'all',
      college: 'all',
      discipline: 'all',
      studentType: 'all',
      sixPower: 'all',
      team: 'all',
      mentor: '',
      name: '',
      time: null,
      timeMode: 'month'
    }
    
    // 触发数据变化事件
    emit('six-powers-data-changed', {
      type: 'filter',
      filters: currentFilters.value,
      data: filteredSixPowersData,
      trajectoryData: filteredTrajectoryData
    })
    
    ElMessage.success('筛选状态成功发送到后端，数据已更新')
  } catch (error) {
    console.error('应用筛选条件失败:', error)
    ElMessage.error('筛选条件应用失败')
  }
}

// 删除特定的筛选条件
const removeFilter = (index) => {
  currentFilters.value.splice(index, 1)
  updateSixPowersData()
  console.log('删除筛选条件:', index)
  
  // 如果没有筛选条件了，恢复到初始的成长轨迹数据
  if (currentFilters.value.length === 0) {
    // 重新获取初始的成长轨迹数据
    getGrowthTrajectoryData().then(response => {
      growthTrajectoryData.value = response.data.data
      console.log('恢复到初始成长轨迹数据:', growthTrajectoryData.value)
    }).catch(error => {
      console.error('恢复初始成长轨迹数据失败:', error)
    })
  }
  
  // 触发数据变化事件
  emit('six-powers-data-changed', {
    type: 'remove',
    filters: currentFilters.value
  })
}

// 重置六力群体分析对比筛选
const resetSixPowersFilters = async () => {
  try {
    // 显示发送状态到后端的提示
    ElMessage.info('正在发送重置状态到后端...')
    
    // 重新获取全部学生的六力数据和成长轨迹数据
    const [sixPowersResponse, trajectoryResponse] = await Promise.all([
      getSixPowersData(),
      getGrowthTrajectoryData()
    ])
    const allSixPowersData = sixPowersResponse.data.data
    const allTrajectoryData = trajectoryResponse.data.data
    
    // 更新全部学生数据
    allStudentsSixPowers.value = allSixPowersData
    growthTrajectoryData.value = allTrajectoryData
    
    sixPowersFilters.value = {
      grade: 'all',
      college: 'all',
      discipline: 'all',
      studentType: 'all',
      sixPower: 'all',
      team: 'all',
      mentor: '',
      name: '',
      time: null,
      timeMode: 'month'
    }
    currentFilters.value = []
    updateSixPowersData()
    
    // 触发数据变化事件
    emit('six-powers-data-changed', {
      type: 'reset',
      data: allSixPowersData,
      trajectoryData: allTrajectoryData
    })
    
    ElMessage.success('重置状态成功发送到后端，数据已更新')
  } catch (error) {
    console.error('重置筛选条件失败:', error)
    ElMessage.error('重置筛选条件失败')
  }
}

// 刷新筛选群体数据的通用函数
const refreshFilteredData = async () => {
  if (currentFilters.value.length > 0) {
    ElMessage.info('正在刷新筛选群体数据...')
    
    // 为每个筛选条件重新获取数据
    for (let i = 0; i < currentFilters.value.length; i++) {
      const filter = currentFilters.value[i]
      
      try {
        // 重新获取该筛选条件的六力数据和成长轨迹数据
        const [sixPowersResponse, trajectoryResponse] = await Promise.all([
          getSixPowersData(filter.filters),
          getGrowthTrajectoryData(filter.filters)
        ])
        
        // 更新筛选条件的数据 - 使用Vue.set或直接赋值来确保响应性
        const updatedFilter = {
          ...filter,
          data: sixPowersResponse.data.data,
          trajectoryData: trajectoryResponse.data.data
        }
        
        // 强制触发响应性更新
        currentFilters.value.splice(i, 1, updatedFilter)
        
        console.log(`刷新筛选条件${i + 1}数据成功:`, filter.description)
        console.log(`筛选条件${i + 1}的轨迹数据:`, trajectoryResponse.data.data)
      } catch (error) {
        console.error(`刷新筛选条件${i + 1}数据失败:`, error)
      }
    }
    
    // 更新六力数据
    updateSixPowersData()
    
    // 强制触发图表重新渲染
    console.log('强制触发图表重新渲染')
    // 通过修改一个响应式变量来强制触发计算属性重新计算
    const temp = growthTrajectoryData.value
    growthTrajectoryData.value = null
    nextTick(() => {
      growthTrajectoryData.value = temp
    })
    
    // 触发数据变化事件
    emit('six-powers-data-changed', {
      type: 'refresh',
      filters: currentFilters.value
    })
  }
}

// 更新六力数据
const updateSixPowersData = () => {
  if (currentFilters.value.length === 0) {
    // 没有筛选条件时，显示全部学生平均值
    sixPowers.value = allStudentsSixPowers.value.map(power => ({
      name: power.name,
      averages: [power.avg], // 只包含全部平均
      metrics: power.metrics.map(metric => ({
        name: metric.name,
        values: [metric.value] // 只包含全部平均
      }))
    }))
  } else {
    // 有筛选条件时，使用API返回的数据
    const filterData = currentFilters.value.map(filter => filter.data || allStudentsSixPowers.value)
    
    sixPowers.value = allStudentsSixPowers.value.map(power => {
      const averages = []
      const metricsData = power.metrics.map(metric => ({
        name: metric.name,
        values: []
      }))
      
      // 为每个筛选条件收集数据
      for (let i = 0; i < currentFilters.value.length; i++) {
        const filterPowerData = filterData[i].find(p => p.name === power.name)
        if (filterPowerData) {
          averages.push(filterPowerData.avg)
          
          // 收集指标数据
          power.metrics.forEach((metric, metricIndex) => {
            const filterMetric = filterPowerData.metrics.find(m => m.name === metric.name)
            if (filterMetric) {
              metricsData[metricIndex].values.push(filterMetric.value)
            } else {
              metricsData[metricIndex].values.push(0)
            }
          })
        } else {
          averages.push(0)
          power.metrics.forEach((_, metricIndex) => {
            metricsData[metricIndex].values.push(0)
          })
        }
      }
      
      return {
        name: power.name,
        averages: averages,
        metrics: metricsData
      }
    })
  }
}

// 六力雷达图配置
const sixPowersRadarOption = computed(() => {
  // 生成图例数据
  const legendData = []
  if (currentFilters.value.length > 0) {
    currentFilters.value.forEach((_, index) => {
      legendData.push(`筛选${index + 1}`)
    })
    legendData.push('全部平均')
  } else {
    legendData.push('全部学生平均')
  }
  
  // 生成系列数据
  const seriesData = []
  if (currentFilters.value.length > 0) {
    // 添加筛选群体的数据
    currentFilters.value.forEach((_, index) => {
      const color = ['#409EFF', '#67C23A', '#E6A23C', '#F56C6C'][index] || '#409EFF'
      seriesData.push({
        value: [
          sixPowers.value.find(p => p.name === '硬实力')?.averages[index] || 0,
          sixPowers.value.find(p => p.name === '转化力')?.averages[index] || 0,
          sixPowers.value.find(p => p.name === '软实力')?.averages[index] || 0,
          sixPowers.value.find(p => p.name === '发展力')?.averages[index] || 0,
          sixPowers.value.find(p => p.name === '平衡力')?.averages[index] || 0,
          sixPowers.value.find(p => p.name === '模范力')?.averages[index] || 0
        ],
        name: `筛选${index + 1}`,
        areaStyle: {
          color: `${color}20`
        },
        lineStyle: {
          width: 2,
          color: color
        },
        itemStyle: {
          color: color
        }
      })
    })
    
    // 添加全部平均数据
    seriesData.push({
      value: [
        allStudentsSixPowers.value.find(p => p.name === '硬实力')?.avg || 0,
        allStudentsSixPowers.value.find(p => p.name === '转化力')?.avg || 0,
        allStudentsSixPowers.value.find(p => p.name === '软实力')?.avg || 0,
        allStudentsSixPowers.value.find(p => p.name === '发展力')?.avg || 0,
        allStudentsSixPowers.value.find(p => p.name === '平衡力')?.avg || 0,
        allStudentsSixPowers.value.find(p => p.name === '模范力')?.avg || 0
      ],
      name: '全部平均',
      areaStyle: {
        color: 'rgba(147, 112, 219, 0.3)'
      },
      lineStyle: {
        width: 2,
        color: '#9370DB'
      },
      itemStyle: {
        color: '#9370DB'
      }
    })
  } else {
    // 没有筛选条件时，只显示全部学生平均
    seriesData.push({
      value: [
        allStudentsSixPowers.value.find(p => p.name === '硬实力')?.avg || 0,
        allStudentsSixPowers.value.find(p => p.name === '转化力')?.avg || 0,
        allStudentsSixPowers.value.find(p => p.name === '软实力')?.avg || 0,
        allStudentsSixPowers.value.find(p => p.name === '发展力')?.avg || 0,
        allStudentsSixPowers.value.find(p => p.name === '平衡力')?.avg || 0,
        allStudentsSixPowers.value.find(p => p.name === '模范力')?.avg || 0
      ],
      name: '全部学生平均',
      areaStyle: {
        color: 'rgba(147, 112, 219, 0.3)'
      },
      lineStyle: {
        width: 2,
        color: '#9370DB'
      },
      itemStyle: {
        color: '#9370DB'
      }
    })
  }
  
  return {
    tooltip: {
      trigger: 'item'
    },
    legend: {
      data: legendData,
      orient: 'horizontal',
      bottom: 10,
      left: 'center',
      textStyle: {
        fontSize: 12
      }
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
      center: ['50%', '45%']
    },
    series: [
      {
        name: '能力对比',
        type: 'radar',
        data: seriesData
      }
    ]
  }
})

// 成长轨迹图配置
const trajectoryOption = computed(() => {
  // 添加调试信息
  console.log('trajectoryOption 计算属性被调用')
  console.log('currentFilters:', currentFilters.value)
  console.log('growthTrajectoryData:', growthTrajectoryData.value)
  
  // 生成图例数据
  const legendData = []
  if (currentFilters.value.length > 0) {
    currentFilters.value.forEach((_, index) => {
      legendData.push(`筛选${index + 1}`)
    })
    legendData.push('全部平均')
  } else {
    legendData.push('全部学生平均')
  }
  
  // 收集所有时间点，创建时间点合集
  const allTimePoints = new Set()
  
  // 添加默认时间点
  if (growthTrajectoryData.value?.timePoints) {
    growthTrajectoryData.value.timePoints.forEach(point => allTimePoints.add(point))
  }
  
  // 添加筛选条件的时间点
  currentFilters.value.forEach(filter => {
    if (filter.trajectoryData?.timePoints) {
      filter.trajectoryData.timePoints.forEach(point => allTimePoints.add(point))
    }
  })
  
  // 转换为数组并排序
  const sortedTimePoints = Array.from(allTimePoints).sort()
  console.log('合并后的时间点:', sortedTimePoints)
  
  // 生成系列数据
  const seriesData = []
  
  if (currentFilters.value.length > 0) {
    // 添加筛选群体的数据
    currentFilters.value.forEach((filter, index) => {
      const color = ['#409EFF', '#67C23A', '#E6A23C', '#F56C6C'][index] || '#409EFF'
      const filterData = filter.trajectoryData || growthTrajectoryData.value
      
      console.log(`筛选${index + 1} 的轨迹数据:`, filterData)
      
      // 为每个筛选条件生成对应的数据点
      const seriesDataPoints = sortedTimePoints.map(timePoint => {
        // 检查该筛选条件是否有时间筛选
        const hasTimeFilter = filter.filters && filter.filters.time && filter.filters.time.length === 2
        
        if (hasTimeFilter) {
          // 有时间筛选的群体，只在对应时间点显示数据
          if (filterData?.timePoints && filterData.timePoints.includes(timePoint)) {
            const dataIndex = filterData.timePoints.indexOf(timePoint)
            return filterData.series?.[0]?.data?.[dataIndex] || 0
          } else {
            // 该筛选条件没有这个时间点的数据，返回null（不显示）
            return null
          }
        } else {
          // 没有时间筛选的群体，只在默认时间点显示数据
          // 使用该筛选群体自己的数据，而不是growthTrajectoryData
          if (filterData?.timePoints && filterData.timePoints.includes(timePoint)) {
            const dataIndex = filterData.timePoints.indexOf(timePoint)
            return filterData.series?.[0]?.data?.[dataIndex] || 0
          } else {
            // 不在该筛选群体的时间点，返回null（不显示）
            return null
          }
        }
      })
      
      seriesData.push({
        name: `筛选${index + 1}`,
        type: 'line',
        data: seriesDataPoints,
        itemStyle: {
          color: color,
          borderColor: color,
          borderWidth: 2
        },
        lineStyle: {
          width: 2,
          color: color
        },
        symbol: 'circle',
        symbolSize: 8
      })
    })
    
    // 添加全部平均数据 - 为每个时间点生成独立的随机数据
    const defaultDataPoints = sortedTimePoints.map((timePoint, index) => {
      // 为每个时间点生成独立的随机数据
      const baseValue = 65 + Math.floor(Math.random() * 15) // 基础值65-80
      const trend = Math.sin(index * 0.5) * 8 // 添加趋势变化
      const random = (Math.random() - 0.5) * 10 // 添加随机波动
      return Math.max(55, Math.min(85, baseValue + trend + random))
    })
    
    seriesData.push({
      name: '全部平均',
      type: 'line',
      data: defaultDataPoints,
      itemStyle: {
        color: 'transparent',
        borderColor: '#9370DB',
        borderWidth: 2
      },
      lineStyle: {
        width: 2,
        color: '#9370DB'
      },
      symbol: 'circle',
      symbolSize: 8
    })
  } else {
    // 没有筛选条件时，只显示全部学生平均
    seriesData.push({
      name: '全部学生平均',
      type: 'line',
      data: growthTrajectoryData.value?.series?.[0]?.data || [],
      itemStyle: {
        color: 'transparent',
        borderColor: '#9370DB',
        borderWidth: 2
      },
      lineStyle: {
        width: 2,
        color: '#9370DB'
      },
      symbol: 'circle',
      symbolSize: 8
    })
  }
  
  return {
    tooltip: {
      trigger: 'axis'
    },
    legend: {
      data: legendData,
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
      boundaryGap: false,
      data: sortedTimePoints.length > 0 
        ? sortedTimePoints
        : (growthTrajectoryData.value?.timePoints || ['2022-09', '2023-03', '2023-09', '2024-03', '2024-06'])
    },
    yAxis: {
      type: 'value'
    },
    series: seriesData
  }
})

// 加载六力群体分析对比数据
const loadSixPowersData = async () => {
  try {
    console.log('开始加载六力群体分析对比数据...')
    const [sixPowersResponse, trajectoryResponse] = await Promise.all([
      getSixPowersData({ status: props.overviewStatus }),
      getGrowthTrajectoryData({ status: props.overviewStatus })
    ])
    
    allStudentsSixPowers.value = sixPowersResponse.data.data
    growthTrajectoryData.value = trajectoryResponse.data.data
    updateSixPowersData()
    
    console.log('六力群体分析对比数据加载成功')
    
    // 触发数据变化事件
    emit('six-powers-data-changed', {
      type: 'load',
      data: sixPowersResponse.data.data,
      trajectoryData: trajectoryResponse.data.data
    })
  } catch (error) {
    console.error('加载六力群体分析对比数据失败:', error)
    ElMessage.error('加载六力群体分析对比数据失败')
  }
}

// 组件挂载时加载数据
onMounted(() => {
  loadSixPowersData()
})

// 监听refreshTrigger变化，触发数据重新加载
watch(() => props.refreshTrigger, (newVal, oldVal) => {
  if (newVal > oldVal) {
    loadSixPowersData()
    refreshFilteredData()
  }
})

// 监听overviewStatus变化，触发数据重新加载
watch(() => props.overviewStatus, () => {
  loadSixPowersData()
  refreshFilteredData()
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

/* 六力群体分析对比样式 */
.six-powers-analysis {
  
  /* 时间筛选组样式 */
  .time-filter-group {
    width: 320px; /* 固定整个时间筛选组的宽度 */
    min-width: 320px;
    max-width: 320px;
    flex-shrink: 0; /* 防止压缩 */
  }
  
  /* 时间控制组样式 */
  .time-control-group {
    display: flex;
    align-items: center;
    gap: 12px;
    width: 100%;
    
    .time-picker {
      width: 220px !important; /* 固定宽度，防止切换时位置变化 */
      min-width: 220px;
      max-width: 220px;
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
  .filter-form {
    display: flex;
    flex-direction: column;
    gap: 6px;
    margin-bottom: 24px;
    padding: 12px 20px 20px 20px;
    background: #f8f9fa;
    border-radius: 8px;
    
    .filter-results {
      display: flex;
      flex-direction: column;
      gap: 8px;
      margin-bottom: 6px;
      
      .filter-result-item {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 8px 12px;
        background: white;
        border-radius: 6px;
        border: 1px solid #e4e7ed;
        
        .filter-label {
          font-weight: 600;
          color: #409eff;
          font-size: 14px;
        }
        
        .filter-content {
          flex: 1;
          color: #303133;
          font-size: 14px;
        }
        
        .remove-filter {
          color: #f56c6c;
          padding: 2px;
          
          &:hover {
            background: #fef0f0;
            border-radius: 4px;
          }
        }
      }
    }
    
    .filter-row {
      display: flex;
      gap: 12px;
      align-items: flex-end;
      flex-wrap: wrap;
      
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
      }
    }
    
    .filter-button-row {
      display: flex;
      gap: 8px;
      justify-content: flex-start;
      margin-top: 8px;
    }
  }
  
  .analysis-content {
    display: flex;
    flex-direction: column;
    gap: 24px;
    
    .charts-row {
      display: flex;
      gap: 24px;
      
      @media (max-width: 768px) {
        flex-direction: column;
      }
      
      .radar-section {
        flex: 1;
        min-width: 0;
      }
      
      .trajectory-section {
        flex: 2;
        min-width: 0;
      }
    }
    
    .radar-section, .trajectory-section, .diagnosis-section {
      background: white;
      border-radius: 12px;
      padding: 0;
      border: 1px solid #e9ecef;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
      transition: box-shadow 0.3s ease;
      overflow: hidden;
      
      &:hover {
        box-shadow: 0 6px 20px rgba(0, 0, 0, 0.12);
      }
      
      .chart-header {
        background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
        border-bottom: 1px solid rgba(0, 0, 0, 0.05);
        padding: 20px 20px 16px 20px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        
        .header-content {
          flex: 1;
          
          .section-subtitle {
            margin-top: 4px;
            font-size: 12px;
            color: #909399;
            font-weight: 400;
            line-height: 1.4;
          }
        }
        
        .collapse-icon {
          transition: transform 0.3s ease;
          color: #606266;
          font-size: 16px;
          flex-shrink: 0;
          
          &.collapsed {
            transform: rotate(-90deg);
          }
        }
      }
      
      .section-title {
        margin: 0;
        font-size: 18px;
        font-weight: 600;
        color: #303133;
        line-height: 1.2;
      }
      
      .radar-container {
        padding: 20px;
      }
    }
    
    .diagnosis-section {
      .diagnosis-content {
        transition: all 0.3s ease;
      }
      
      .powers-diagnosis {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 20px;
        padding: 32px 20px 20px 20px;
        
        @media (max-width: 768px) {
          grid-template-columns: 1fr;
        }
        
        .power-diagnosis {
          background: transparent;
          border-radius: 16px;
          padding: 0;
          border: none;
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
          
          &:hover {
            transform: translateY(-4px);
            box-shadow: 0 12px 30px rgba(0, 0, 0, 0.15);
          }
          
          &:nth-child(1) {
            --power-gradient: linear-gradient(135deg, #ffffff 0%, #f7f5ff 60%, #8b7bb3 100%);
            --power-color: #8b7bb3;
            --power-color-rgb: 139, 123, 179;
            --power-color-light: rgba(139, 123, 179, 0.15);
          }
          
          &:nth-child(2) {
            --power-gradient: linear-gradient(135deg, #ffffff 0%, #fff3e0 60%, #b8946b 100%);
            --power-color: #b8946b;
            --power-color-rgb: 184, 148, 107;
            --power-color-light: rgba(184, 148, 107, 0.15);
          }
          
          &:nth-child(3) {
            --power-gradient: linear-gradient(135deg, #ffffff 0%, #e8f1f5 60%, #7ba1b6 100%);
            --power-color: #7ba1b6;
            --power-color-rgb: 123, 161, 182;
            --power-color-light: rgba(123, 161, 182, 0.1);
          }
          
          &:nth-child(4) {
            --power-gradient: linear-gradient(135deg, #ffffff 0%, #ecf5e1 60%, #7ba17b 100%);
            --power-color: #7ba17b;
            --power-color-rgb: 123, 161, 123;
            --power-color-light: rgba(123, 161, 123, 0.1);
          }
          
          &:nth-child(5) {
            --power-gradient: linear-gradient(135deg, #ffffff 0%, #f6ecec 60%, #a0a2a1 100%);
            --power-color: #a0a2a1;
            --power-color-rgb: 160, 162, 161;
            --power-color-light: rgba(160, 162, 161, 0.1);
          }
          
          &:nth-child(6) {
            --power-gradient: linear-gradient(135deg, #ffffff 0%, #f3e5f5 60%, #9c7ba1 100%);
            --power-color: #9c7ba1;
            --power-color-rgb: 156, 123, 161;
            --power-color-light: rgba(156, 123, 161, 0.1);
          }
          
          .power-header {
            background: var(--power-gradient);
            border-bottom: 1px solid rgba(0, 0, 0, 0.05);
            position: relative;
            z-index: 1;
          }
          
          .power-title {
            margin: 0;
            font-size: 20px;
            font-weight: 700;
            color: #2d3748;
            padding: 20px 24px 0 24px;
          }
          
          .power-averages {
            color: #4a5568;
            font-weight: 600;
            margin: 0;
            font-size: 14px;
            line-height: 1.6;
            padding: 0 24px 20px 24px;
            
            .filter-avg {
              color: var(--power-color);
            }
            
            .all-avg {
              color: #8b5cf6;
            }
          }
          
          .power-metrics {
            padding: 20px 24px;
            background: rgba(255, 255, 255, 0.8);
            
            .metric-item {
              display: flex;
              justify-content: space-between;
              align-items: center;
              margin-bottom: 12px;
              font-size: 14px;
              padding: 8px 0;
              border-radius: 6px;
              transition: all 0.2s ease;
              position: relative;
              
              &:hover {
                background: linear-gradient(135deg, #ffffff 0%, #f0f0f0 50%, var(--power-color-light) 100%);
                padding-left: 8px;
                padding-right: 8px;
                border-radius: 8px;
                box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
                transform: translateY(-1px);
                
                &::before {
                  content: '';
                  position: absolute;
                  left: 0;
                  top: 0;
                  bottom: 0;
                  width: 4px;
                  background: var(--power-color);
                  border-radius: 2px;
                }
                
                &::after {
                  content: '> 详情';
                  position: absolute;
                  right: 8px;
                  top: 50%;
                  transform: translateY(-50%);
                  color: var(--power-color);
                  font-size: 12px;
                  font-weight: 500;
                  opacity: 0.8;
                }
                
                .metric-name {
                  margin-left: 8px;
                  color: var(--power-color);
                  font-weight: 700;
                }
                
                .metric-value {
                  margin-right: 40px;
                  color: var(--power-color);
                  font-weight: 700;
                  
                  .filter-value, .all-value {
                    color: var(--power-color);
                    font-weight: 700;
                  }
                }
              }
              
              &:last-child {
                margin-bottom: 0;
              }
              
              .metric-name {
                color: #4a5568;
                flex-shrink: 0;
                margin-right: 12px;
                font-weight: 600;
              }
              
              .metric-value {
                color: #2d3748;
                font-weight: 600;
                text-align: right;
                line-height: 1.4;
                
                .filter-value {
                  color: #606266;
                  font-size: 12px;
                  font-weight: 600;
                }
                
                .all-value {
                  color: #606266;
                  font-size: 12px;
                  font-weight: 600;
                }
              }
            }
          }
        }
      }
    }
  }
}
</style> 