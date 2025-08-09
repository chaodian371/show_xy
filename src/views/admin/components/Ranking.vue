<template>
  <el-card class="section-card" shadow="hover">
    <template #header>
      <div class="card-header">
        <div class="header-left">
          <el-icon :size="20" color="#409eff"><List /></el-icon>
          <span>学生分数排序表</span>
        </div>
      </div>
    </template>
    
    <div class="score-ranking">
      <!-- 筛选表单 -->
      <div class="filter-form">
        <!-- 筛选结果显示 -->
        <div v-if="scoreRankingCurrentFilter.hasFilter" class="filter-results">
          <div class="filter-result-item">
            <span class="filter-label">当前筛选：</span>
            <span class="filter-content">{{ scoreRankingCurrentFilter.description }}</span>
            <el-button type="text" size="small" @click="clearScoreRankingFilter" class="remove-filter">
              <el-icon><Close /></el-icon>
            </el-button>
          </div>
        </div>
        
        <div class="filter-row">
          <div class="filter-group">
            <label class="filter-label">年级</label>
            <el-select v-model="scoreRankingFilters.grade" placeholder="选择年级" size="small" class="filter-item">
              <el-option label="全部年级" value="all" />
              <el-option label="2021级" value="2021" />
              <el-option label="2022级" value="2022" />
              <el-option label="2023级" value="2023" />
            </el-select>
          </div>
          <div class="filter-group">
            <label class="filter-label">学院</label>
            <el-select v-model="scoreRankingFilters.college" placeholder="选择学院" size="small" class="filter-item">
              <el-option label="全部学院" value="all" />
              <el-option label="计算机学院" value="computer" />
              <el-option label="理学院" value="science" />
              <el-option label="工学院" value="engineering" />
            </el-select>
          </div>
          <div class="filter-group">
            <label class="filter-label">学科</label>
            <el-select v-model="scoreRankingFilters.discipline" placeholder="选择学科" size="small" class="filter-item">
              <el-option label="全部学科" value="all" />
              <el-option label="计算机科学与技术" value="cs" />
              <el-option label="软件工程" value="se" />
              <el-option label="人工智能" value="ai" />
            </el-select>
          </div>
          <div class="filter-group">
            <label class="filter-label">学生类型</label>
            <el-select v-model="scoreRankingFilters.studentType" placeholder="选择学生类型" size="small" class="filter-item">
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
            <el-input v-model="scoreRankingFilters.mentor" placeholder="输入导师姓名" size="small" class="filter-item" />
          </div>
          <div class="filter-group">
            <label class="filter-label">姓名</label>
            <el-input v-model="scoreRankingFilters.name" placeholder="输入学生姓名" size="small" class="filter-item" />
          </div>
          <div class="filter-group time-filter-group">
            <label class="filter-label">时间</label>
            <div class="time-control-group">
              <el-date-picker
                v-if="timeMode === 'year'"
                v-model="scoreRankingFilters.time"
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
                v-model="scoreRankingFilters.time"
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
        <div class="filter-button-row">
          <el-button type="primary" size="small" @click="applyScoreRankingFilters">应用筛选</el-button>
          <el-button type="default" size="small" @click="resetScoreRankingFilters">筛选重置</el-button>
        </div>
      </div>
      
      <!-- 学生表格 -->
      <el-table :data="filteredStudentTableData" border stripe height="400" style="width: 100%;">
        <el-table-column prop="studentId" label="学号" width="120" />
        <el-table-column prop="name" label="姓名" width="100" />
        <el-table-column prop="college" label="学院" width="150" />
        <el-table-column prop="discipline" label="学科" width="150" />
        <el-table-column prop="studentType" label="学生类型" width="100" />
        <el-table-column prop="mentor" label="导师" width="120" />
        <el-table-column prop="hardPower" label="硬实力" width="100" sortable />
        <el-table-column prop="softPower" label="软实力" width="100" sortable />
        <el-table-column prop="transformationPower" label="转化力" width="100" sortable />
        <el-table-column prop="balancePower" label="平衡力" width="100" sortable />
        <el-table-column prop="developmentPower" label="发展力" width="100" sortable />
        <el-table-column prop="roleModelPower" label="模范力" width="100" sortable />
        <el-table-column prop="comprehensiveScore" label="综合评分" width="110" sortable />
      </el-table>
      
      <!-- 统计信息 -->
      <div class="table-summary">
        <span class="summary-item">合计学生数: {{ totalStudents }}</span>
        <span class="summary-item">平均综合分: {{ avgComprehensiveScore }}</span>
        <span class="summary-item">平均硬实力: {{ avgHardPower }}</span>
        <span class="summary-item">平均软实力: {{ avgSoftPower }}</span>
      </div>
    </div>
  </el-card>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { List, Close } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import { getStudentRankingData } from '@/api/admin'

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
const emit = defineEmits(['ranking-data-changed'])

// 时间模式控制
const timeMode = ref('year') // 'year' | 'month'

// 筛选条件 - 学生分数排序表
const scoreRankingFilters = ref({
  grade: 'all',
  college: 'all',
  discipline: 'all',
  studentType: 'all',
  team: 'all',
  mentor: '',
  name: '',
  time: null
})

// 当前筛选条件 - 学生分数排序表
const scoreRankingCurrentFilter = ref({
  description: '',
  hasFilter: false
})

// 学生表格数据
const studentTableData = ref([])

// 筛选后的学生表格数据
const filteredStudentTableData = computed(() => {
  return studentTableData.value
})

// 统计信息计算属性
const totalStudents = computed(() => filteredStudentTableData.value.length)

const avgComprehensiveScore = computed(() => {
  if (filteredStudentTableData.value.length === 0) return 0
  const sum = filteredStudentTableData.value.reduce((acc, student) => acc + student.comprehensiveScore, 0)
  return (sum / filteredStudentTableData.value.length).toFixed(1)
})

const avgHardPower = computed(() => {
  if (filteredStudentTableData.value.length === 0) return 0
  const sum = filteredStudentTableData.value.reduce((acc, student) => acc + student.hardPower, 0)
  return (sum / filteredStudentTableData.value.length).toFixed(1)
})

const avgSoftPower = computed(() => {
  if (filteredStudentTableData.value.length === 0) return 0
  const sum = filteredStudentTableData.value.reduce((acc, student) => acc + student.softPower, 0)
  return (sum / filteredStudentTableData.value.length).toFixed(1)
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
    const studentTypeMap = {
      'academic_master': '学硕',
      'professional_master': '专硕',
      'parttime_master': '非全硕士',
      'academic_doctor': '学博',
      'professional_doctor': '专博',
      'parttime_doctor': '非全博士'
    }
    parts.push(studentTypeMap[filter.studentType] || filter.studentType)
  }
  if (filter.mentor) {
    parts.push(`导师: ${filter.mentor}`)
  }
  if (filter.name) {
    parts.push(`姓名: ${filter.name}`)
  }
  if (filter.time && filter.time.length === 2) {
    if (timeMode.value === 'year') {
      parts.push(`时间: ${filter.time[0]}~${filter.time[1]}年`)
    } else {
      parts.push(`时间: ${filter.time[0]}~${filter.time[1]}月`)
    }
  }
  
  return parts.join(' | ')
}

// 切换时间模式
const switchTimeMode = (mode) => {
  timeMode.value = mode
  // 切换模式时重置时间选择
  scoreRankingFilters.value.time = null
}

// 处理筛选变化
const handleFilterChange = () => {
  // 可以在这里添加筛选变化的处理逻辑
  console.log('筛选条件变化:', scoreRankingFilters.value)
}

// 应用学生分数排序表筛选
const applyScoreRankingFilters = async () => {
  // 检查是否有有效的筛选条件
  const hasValidFilter = scoreRankingFilters.value.grade !== 'all' || 
                        scoreRankingFilters.value.college !== 'all' || 
                        scoreRankingFilters.value.discipline !== 'all' || 
                        scoreRankingFilters.value.studentType !== 'all' || 
                        scoreRankingFilters.value.mentor || 
                        scoreRankingFilters.value.name || 
                        scoreRankingFilters.value.time
  
  if (!hasValidFilter) {
    ElMessage.warning('请至少选择一个筛选条件')
    return
  }

  try {
    // 显示发送状态到后端的提示
    ElMessage.info('正在发送筛选状态到后端...')
    
    // 记录筛选参数
    console.log('发送学生分数排序筛选参数到后端:', scoreRankingFilters.value)
    console.log('筛选参数详情:', {
      grade: scoreRankingFilters.value.grade,
      college: scoreRankingFilters.value.college,
      discipline: scoreRankingFilters.value.discipline,
      studentType: scoreRankingFilters.value.studentType,
      mentor: scoreRankingFilters.value.mentor,
      name: scoreRankingFilters.value.name
    })
    
    // 调用API获取筛选后的学生分数排序数据
    const response = await getStudentRankingData(scoreRankingFilters.value)
    
    console.log('学生分数排序数据响应:', response.data)
    console.log('返回的学生数据数量:', response.data.data.length)
    
    const filteredStudentRankingData = response.data.data

    // 生成筛选描述
    const filterDescription = generateFilterDescription(scoreRankingFilters.value)
    
    // 更新当前筛选条件
    scoreRankingCurrentFilter.value = {
      description: filterDescription,
      hasFilter: true,
      filters: { ...scoreRankingFilters.value }
    }
    
    // 更新学生表格数据
    studentTableData.value = filteredStudentRankingData
    
    // 重置筛选表单
    scoreRankingFilters.value = {
      grade: 'all',
      college: 'all',
      discipline: 'all',
      studentType: 'all',
      team: 'all',
      mentor: '',
      name: '',
      time: null
    }
    
    // 触发数据变化事件
    emit('ranking-data-changed', {
      type: 'filter',
      data: filteredStudentRankingData,
      filter: scoreRankingCurrentFilter.value
    })
    
    ElMessage.success('筛选状态成功发送到后端，数据已更新')
  } catch (error) {
    console.error('应用学生分数排序筛选条件失败:', error)
    ElMessage.error('筛选条件应用失败')
  }
}

// 清除学生分数排序表筛选条件
const clearScoreRankingFilter = async () => {
  try {
    // 显示发送状态到后端的提示
    ElMessage.info('正在发送清除状态到后端...')
    
    // 重新获取全部学生的分数排序数据
    const response = await getStudentRankingData()
    const allStudentRankingData = response.data.data
    
    // 更新学生表格数据
    studentTableData.value = allStudentRankingData
    
    scoreRankingCurrentFilter.value = {
      description: '',
      hasFilter: false,
      filters: null
    }
    
    // 触发数据变化事件
    emit('ranking-data-changed', {
      type: 'clear',
      data: allStudentRankingData
    })
    
    ElMessage.success('清除状态成功发送到后端，数据已更新')
  } catch (error) {
    console.error('清除学生分数排序筛选条件失败:', error)
    ElMessage.error('清除筛选条件失败')
  }
}

// 重置学生分数排序表筛选
const resetScoreRankingFilters = async () => {
  try {
    // 显示发送状态到后端的提示
    ElMessage.info('正在发送重置状态到后端...')
    
    // 重新获取全部学生的分数排序数据
    const response = await getStudentRankingData()
    const allStudentRankingData = response.data.data
    
    // 更新学生表格数据
    studentTableData.value = allStudentRankingData
    
    scoreRankingFilters.value = {
      grade: 'all',
      college: 'all',
      discipline: 'all',
      studentType: 'all',
      team: 'all',
      mentor: '',
      name: '',
      time: null
    }
    scoreRankingCurrentFilter.value = {
      description: '',
      hasFilter: false,
      filters: null
    }
    
    // 触发数据变化事件
    emit('ranking-data-changed', {
      type: 'reset',
      data: allStudentRankingData
    })
    
    ElMessage.success('重置状态成功发送到后端，数据已更新')
  } catch (error) {
    console.error('重置学生分数排序筛选条件失败:', error)
    ElMessage.error('重置筛选条件失败')
  }
}

// 刷新学生分数排序表筛选条件数据的函数
const refreshScoreRankingFilterData = async () => {
  if (scoreRankingCurrentFilter.value.hasFilter) {
    try {
      ElMessage.info('正在刷新学生分数排序表筛选数据...')
      
      const response = await getStudentRankingData(scoreRankingCurrentFilter.value.filters)
      const refreshedData = response.data.data
      
      studentTableData.value = refreshedData
      
      console.log('刷新学生分数排序表筛选数据成功:', scoreRankingCurrentFilter.value.description)
      
      // 触发数据变化事件
      emit('ranking-data-changed', {
        type: 'refresh',
        data: refreshedData,
        filter: scoreRankingCurrentFilter.value
      })
    } catch (error) {
      console.error('刷新学生分数排序表筛选数据失败:', error)
      ElMessage.error('刷新筛选数据失败')
    }
  }
}

// 加载学生分数排序表数据
const loadRankingData = async () => {
  try {
    console.log('开始加载学生分数排序表数据...')
    const response = await getStudentRankingData()
    studentTableData.value = response.data.data
    console.log('学生分数排序表数据加载成功:', response.data.data.length)
    
    // 触发数据变化事件
    emit('ranking-data-changed', {
      type: 'load',
      data: response.data.data
    })
  } catch (error) {
    console.error('加载学生分数排序表数据失败:', error)
    ElMessage.error('加载学生分数排序表数据失败')
  }
}

// 组件挂载时加载数据
onMounted(() => {
  loadRankingData()
})

// 监听refreshTrigger变化，触发数据重新加载
watch(() => props.refreshTrigger, (newVal, oldVal) => {
  if (newVal > oldVal) {
    loadRankingData()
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

/* 学生分数排序表样式 */
.score-ranking {
  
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
    gap: 12px;
    margin-bottom: 20px;
    padding: 20px;
    background: #f8f9fa;
    border-radius: 8px;
    
    .filter-results {
      .filter-result-item {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 8px 12px;
        background: #e1f5fe;
        border-radius: 6px;
        border-left: 4px solid #409eff;
        
        .filter-label {
          font-weight: 600;
          color: #409eff;
          font-size: 12px;
        }
        
        .filter-content {
          color: #303133;
          font-size: 12px;
        }
        
        .remove-filter {
          margin-left: auto;
          color: #f56c6c;
          
          &:hover {
            background: #fef0f0;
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
  
  /* 表格样式 */
  :deep(.el-table) {
    .el-table__header-wrapper {
      .el-table__header {
        background-color: #409eff;
        
        .el-table__cell {
          background-color: #409eff;
          border-bottom: 2px solid #409eff;
          
          .cell {
            display: flex;
            align-items: center;
            justify-content: space-between;
            color: white;
            font-weight: 600;
            
            .el-table__sort-caret {
              position: static;
              margin-left: 4px;
              color: white;
            }
          }
        }
      }
    }
  }
  
  .table-summary {
    margin-top: 16px;
    padding: 12px 16px;
    background: #f8f9fa;
    border-radius: 6px;
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
    
    .summary-item {
      color: #606266;
      font-size: 14px;
      font-weight: 500;
    }
  }
}
</style> 