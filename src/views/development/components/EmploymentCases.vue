<template>
  <el-card class="section-card" shadow="hover">
    <template #header>
      <div class="card-header">
        <el-icon :size="20" color="#409eff"><User /></el-icon>
        <span>相似六力学生就业案例</span>
      </div>
    </template>
    
    <div class="employment-cases-section">
      <div class="cases-header">
        <div class="header-info">
          <div class="matching-description">
            <el-icon :size="16" color="#67c23a"><CircleCheck /></el-icon>
            <span>基于您的六力分析，为您推荐相似背景的学长学姐就业案例</span>
          </div>
          <div class="match-stats">
            <span class="stat-item">
              <span class="stat-number">{{ employmentCases.length }}</span>
              <span class="stat-label">个匹配案例</span>
            </span>
            <span class="stat-item">
              <span class="stat-number">{{ averageScore }}</span>
              <span class="stat-label">平均分</span>
            </span>
          </div>
        </div>
        <div class="header-actions">
          <el-button type="primary" size="small" text @click="refreshCases">
            <el-icon><Refresh /></el-icon>
            刷新案例
          </el-button>
        </div>
      </div>
      
      <div class="cases-container">
        <div class="cases-grid">
          <el-card v-for="(case_item, index) in currentPageCases" :key="index" 
                   class="case-card" shadow="hover" @click="showCaseDetail(case_item)">
            <div class="case-content">
              <div class="case-header">
                <div class="case-avatar">
                  <div class="avatar-circle">
                    <el-icon :size="20" color="#409eff"><User /></el-icon>
                  </div>
                  <div class="case-info">
                    <h6 class="case-title">{{ case_item.gender }}</h6>
                    <span class="case-subtitle">{{ case_item.graduationYear }}届毕业生</span>
                  </div>
                </div>
                <div class="score-badge">
                  <span class="score-number">{{ case_item.overallScore }}</span>
                  <span class="score-label">综合分</span>
                </div>
              </div>
              
              <div class="case-details">
                <div class="detail-item">
                  <span class="detail-label">就业单位:</span>
                  <span class="detail-value company">{{ case_item.employment }}</span>
                </div>
                <div class="detail-item">
                  <span class="detail-label">职位:</span>
                  <span class="detail-value position">{{ case_item.position }}</span>
                </div>
              </div>
              
              <div class="six-powers-match">
                <div class="powers-title">六力匹配度</div>
                <div class="powers-grid">
                  <div v-for="(power, powerIndex) in case_item.powers" :key="powerIndex" 
                       class="power-item" :class="getPowerClass(power.score)">
                    <span class="power-name">{{ power.name }}</span>
                    <div class="power-score">
                      <el-progress 
                        :percentage="power.score" 
                        :color="getPowerColor(power.score)"
                        :stroke-width="6"
                        :show-text="false"
                      />
                      <span class="score-text">{{ power.score }}分</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div class="case-actions">
                <el-button type="success" size="small" text class="detail-btn" @click.stop="showCaseDetail(case_item)">
                  <el-icon><View /></el-icon>
                  查看详情
                </el-button>
              </div>
            </div>
          </el-card>
        </div>
        
        <!-- 翻页按钮 -->
        <div class="cases-pagination" v-if="totalPages > 1">
          <div class="pagination-info">
            <span class="page-text">{{ currentPage + 1 }} / {{ totalPages }}</span>
          </div>
          <div class="pagination-buttons">
            <button 
              class="pagination-btn prev-btn" 
              :class="{ disabled: currentPage === 0 }"
              @click="goToPreviousPage"
              :disabled="currentPage === 0"
            >
              <el-icon><ArrowLeft /></el-icon>
            </button>
            <button 
              class="pagination-btn next-btn" 
              :class="{ disabled: currentPage === totalPages - 1 }"
              @click="goToNextPage"
              :disabled="currentPage === totalPages - 1"
            >
              <el-icon><ArrowRight /></el-icon>
            </button>
          </div>
        </div>
      </div>
    </div>
  </el-card>

  <!-- 就业案例详情对话框 -->
  <el-dialog
    v-model="caseDetailVisible"
    title="学生六力详细信息"
    width="800px"
    :close-on-click-modal="false"
  >
    <div v-if="currentCase" class="case-detail-content">
      <!-- 学生基本信息 -->
      <div class="case-basic-info">
        <div class="student-avatar">
          <div class="avatar-circle">
            <el-icon :size="24" color="#409eff"><User /></el-icon>
          </div>
          <div class="student-info">
            <h3 class="student-name">{{ currentCase.gender }}</h3>
            <p class="student-subtitle">{{ currentCase.graduationYear }}届毕业生 · {{ currentCase.employment }}</p>
            <div class="overall-score-display">
              <span class="score-number">{{ currentCase.overallScore }}</span>
              <span class="score-label">综合评分</span>
            </div>
          </div>
        </div>
      </div>
      
      <!-- 六力详细诊断面板 -->
      <div class="six-powers-detail">
        <h4 class="detail-title">六力详细诊断</h4>
        <div class="powers-diagnosis-grid">
          <div v-for="power in currentCase.powers" :key="power.name" class="power-diagnosis-card">
            <div class="power-header">
              <h5 class="power-title">■{{ power.name }}</h5>
              <div class="power-score-display">
                <span class="score-value">{{ power.score }}分</span>
                <div class="score-bar">
                  <div class="score-progress" :style="{ width: power.score + '%', backgroundColor: getPowerColor(power.score) }"></div>
                </div>
              </div>
            </div>
            
            <div class="power-metrics">
              <div v-for="metric in getPowerMetricsForTemplate(power.name)" :key="metric.name" class="metric-item">
                <span class="metric-name">{{ metric.name }}</span>
                <span class="metric-value">{{ metric.value }}</span>
              </div>
              <!-- 调试信息 -->
              <div v-if="getPowerMetricsForTemplate(power.name).length === 0" class="debug-info">
                <span style="color: red;">调试: {{ power.name }} 没有详细指标数据</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <!-- 就业信息 -->
      <div class="employment-info">
        <h4 class="detail-title">就业信息</h4>
        <div class="employment-details">
          <div class="detail-row">
            <span class="detail-label">就业单位:</span>
            <span class="detail-value">{{ currentCase.employment }}</span>
          </div>
          <div class="detail-row">
            <span class="detail-label">职位:</span>
            <span class="detail-value">{{ currentCase.position }}</span>
          </div>
        </div>
      </div>
    </div>
    
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="caseDetailVisible = false">关闭</el-button>
      </span>
    </template>
  </el-dialog>
</template>

<script setup>
import { ref, computed, onMounted, watch, nextTick } from 'vue'
import { ArrowLeft, ArrowRight, Refresh, User, CircleCheck, View } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import { 
  getEmploymentCases, 
  getCaseDetail
} from '@/api/development'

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
const emit = defineEmits(['case-detail'])

// 页面数据
const employmentCases = ref([])

// 就业案例翻页相关
const currentPage = ref(0)
const casesPerPage = 3

// 计算总页数
const totalPages = computed(() => {
  return Math.ceil(employmentCases.value.length / casesPerPage)
})

// 获取当前页显示的案例
const currentPageCases = computed(() => {
  const start = currentPage.value * casesPerPage
  const end = start + casesPerPage
  return employmentCases.value.slice(start, end)
})

// 翻页方法
const goToPreviousPage = () => {
  if (currentPage.value > 0) {
    currentPage.value--
  }
}

const goToNextPage = () => {
  if (currentPage.value < totalPages.value - 1) {
    currentPage.value++
  }
}

// 就业案例相关函数
const averageScore = computed(() => {
  const total = employmentCases.value.reduce((sum, case_item) => sum + case_item.overallScore, 0)
  return Math.round(total / employmentCases.value.length)
})

// 就业案例详情对话框相关
const caseDetailVisible = ref(false)
const currentCase = ref(null)

// 当前查看的案例信息
const currentCaseInfo = ref(null)

// 当前案例的六力详细指标数据
const currentPowerMetrics = ref({})

// 刷新案例
const refreshCases = async () => {
  try {
    await loadEmploymentCases()
    ElMessage.success('就业案例已刷新')
  } catch (error) {
    ElMessage.error('刷新就业案例失败')
  }
}

// 显示案例详情
const showCaseDetail = async (case_item) => {
  console.log('开始显示案例详情:', case_item)
  
  // 先清空数据，避免显示旧数据
  currentPowerMetrics.value = {}
  
  // 先显示对话框，但数据还在加载中
  currentCase.value = case_item
  caseDetailVisible.value = true
  
  console.log('案例详情对话框已显示，开始加载完整数据...')
  
  // 从后端获取完整的案例详情数据（模拟后端数据库查询）
  try {
    console.log(`开始获取案例${case_item.id}的完整详情数据...`)
    
    // 使用getCaseDetail API获取完整的案例详情
    const caseId = case_item.id || 1 // 默认使用案例ID 1
    const response = await getCaseDetail(caseId)
    
    if (response.data && response.data.code === 200) {
      const caseDetail = response.data.data
      console.log('获取到的完整案例详情:', caseDetail)
      
      // 设置当前案例信息
      currentCaseInfo.value = {
        studentId: caseDetail.studentId,
        studentName: caseDetail.studentName,
        company: caseDetail.employment,
        position: caseDetail.position,
        overallScore: caseDetail.overallScore
      }
      
      // 设置六力详细数据
      currentPowerMetrics.value = { ...caseDetail.powerDetails }
      
      console.log('案例详情加载完成:', {
        caseInfo: currentCaseInfo.value,
        powerMetrics: currentPowerMetrics.value
      })
    } else {
      console.warn('API返回数据格式不正确:', response.data)
    }
  } catch (error) {
    console.error('获取案例详情失败:', error)
  }
  
  // 使用nextTick确保响应式更新
  await nextTick()
  console.log('数据更新完成，当前案例数据:', currentCaseInfo.value)
}

// 获取六力颜色
const getPowerColor = (score) => {
  if (score >= 80) return '#67c23a' // 绿色
  if (score >= 70) return '#409eff' // 蓝色
  if (score >= 60) return '#e6a23c' // 橙色
  return '#f56c6c' // 红色
}

// 获取六力等级类名
const getPowerClass = (score) => {
  if (score >= 80) return 'excellent'
  if (score >= 70) return 'good'
  if (score >= 60) return 'average'
  return 'poor'
}

// 获取指定六力的详细指标数据（用于模板）
const getPowerMetricsForTemplate = (powerName) => {
  // 从当前案例的六力详细数据中获取
  const metrics = currentPowerMetrics.value[powerName] || []
  
  // 如果没有数据，显示加载状态
  if (metrics.length === 0) {
    return [
      { name: '数据加载中...', value: '请稍候' },
      { name: '数据加载中...', value: '请稍候' },
      { name: '数据加载中...', value: '请稍候' },
      { name: '数据加载中...', value: '请稍候' },
      { name: '数据加载中...', value: '请稍候' }
    ]
  }
  
  return metrics
}

// 加载就业案例数据
const loadEmploymentCases = async () => {
  try {
    const response = await getEmploymentCases()
    if (response.data.code === 200) {
      employmentCases.value = response.data.data
    }
  } catch (error) {
    console.error('加载就业案例失败:', error)
    ElMessage.error('加载就业案例失败')
  }
}

// 组件挂载时加载数据
onMounted(() => {
  loadEmploymentCases()
})

// 监听refreshTrigger变化，触发数据重新加载
watch(() => props.refreshTrigger, (newVal, oldVal) => {
  if (newVal > oldVal) {
    loadEmploymentCases()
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
    align-items: center;
    gap: 8px;
    font-size: 18px;
    font-weight: 600;
    color: #303133;
  }
}

/* 就业案例样式 */
.employment-cases-section {
  .cases-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 24px;
    padding: 20px;
    background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
    border-radius: 12px;
    border: 1px solid #e8e8e8;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.05);
    
    .header-info {
      flex: 1;
      
      .matching-description {
        display: flex;
        align-items: center;
        gap: 8px;
        margin-bottom: 12px;
        font-size: 14px;
        color: #606266;
        
        .el-icon {
          color: #67c23a;
        }
      }
      
      .match-stats {
        display: flex;
        gap: 24px;
        
        .stat-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          
          .stat-number {
            font-size: 24px;
            font-weight: 700;
            color: #409eff;
            background: linear-gradient(135deg, #409eff 0%, #67c23a 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
          }
          
          .stat-label {
            font-size: 12px;
            color: #909399;
            font-weight: 500;
          }
        }
      }
    }
    
    .header-actions {
      flex-shrink: 0;
    }
  }
  
  .cases-container {
    position: relative;
    
    .cases-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 20px;
      margin-bottom: 24px;
      
      @media (max-width: 1200px) {
        grid-template-columns: repeat(2, 1fr);
      }
      
      @media (max-width: 768px) {
        grid-template-columns: 1fr;
      }
    }
    
    .cases-pagination {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 20px;
      margin-top: 20px;
      padding: 16px;
      background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
      border-radius: 12px;
      border: 1px solid #e8e8e8;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
      
      .pagination-info {
        .page-text {
          font-size: 14px;
          color: #606266;
          font-weight: 500;
        }
      }
      
      .pagination-buttons {
        display: flex;
        gap: 12px;
        
        .pagination-btn {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: none;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          overflow: hidden;
          
          &::before {
            content: '';
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent);
            transition: left 0.5s ease;
          }
          
          &:hover:not(.disabled) {
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(64, 158, 255, 0.3);
            
            &::before {
              left: 100%;
            }
          }
          
          &:active:not(.disabled) {
            transform: translateY(0);
            box-shadow: 0 2px 6px rgba(64, 158, 255, 0.2);
          }
          
          &.prev-btn {
            background: #e8f4fc;
            color: #409eff;
            border: 1px solid #b3d8ff;
            
            &:hover:not(.disabled) {
              background: #409eff;
              color: white;
              border-color: #409eff;
            }
            
            &.disabled {
              background: #f5f7fa;
              color: #c0c4cc;
              border-color: #e4e7ed;
              cursor: not-allowed;
            }
          }
          
          &.next-btn {
            background: #409eff;
            color: white;
            border: 1px solid #409eff;
            
            &:hover:not(.disabled) {
              background: #66b1ff;
              border-color: #66b1ff;
            }
            
            &.disabled {
              background: #f5f7fa;
              color: #c0c4cc;
              border-color: #e4e7ed;
              cursor: not-allowed;
            }
          }
          
          .el-icon {
            font-size: 16px;
            font-weight: 600;
          }
        }
      }
    }
  }
  
  .case-card {
    border-radius: 12px;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    border: 1px solid #e8e8e8;
    overflow: hidden;
    cursor: pointer;
    
    &:hover {
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
      transform: translateY(-4px);
      border-color: #409eff;
    }
    
    .case-content {
      padding: 20px;
      
      .case-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        margin-bottom: 16px;
        
        .case-avatar {
          display: flex;
          align-items: center;
          gap: 12px;
          
          .avatar-circle {
            width: 48px;
            height: 48px;
            border-radius: 50%;
            background: linear-gradient(135deg, #409eff 0%, #67c23a 100%);
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 4px 12px rgba(64, 158, 255, 0.3);
            
            .el-icon {
              color: white;
              font-size: 20px;
            }
          }
          
          .case-info {
            display: flex;
            flex-direction: column;
            gap: 4px;
            
            .case-title {
              margin: 0;
              font-size: 16px;
              font-weight: 600;
              color: #303133;
            }
            
            .case-subtitle {
              font-size: 12px;
              color: #909399;
              font-weight: 500;
            }
          }
        }
        
        .score-badge {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2px;
          padding: 8px 12px;
          background: linear-gradient(135deg, #67c23a 0%, #85ce61 100%);
          border-radius: 20px;
          color: white;
          box-shadow: 0 2px 8px rgba(103, 194, 58, 0.3);
          
          .score-number {
            font-size: 18px;
            font-weight: 700;
            line-height: 1;
          }
          
          .score-label {
            font-size: 10px;
            font-weight: 500;
            opacity: 0.9;
          }
        }
      }
      
      .case-details {
        margin-bottom: 16px;
        
        .detail-item {
          display: flex;
          align-items: center;
          margin-bottom: 8px;
          
          &:last-child {
            margin-bottom: 0;
          }
          
          .detail-label {
            color: #606266;
            font-size: 13px;
            min-width: 70px;
            font-weight: 500;
          }
          
          .detail-value {
            color: #303133;
            font-size: 13px;
            flex: 1;
            font-weight: 500;
            
            &.company {
              color: #409eff;
              font-weight: 600;
            }
            
            &.position {
              color: #67c23a;
              font-weight: 600;
            }
          }
        }
      }
      
      .six-powers-match {
        margin-bottom: 16px;
        
        .powers-title {
          font-size: 14px;
          font-weight: 600;
          color: #303133;
          margin-bottom: 12px;
          padding-bottom: 8px;
          border-bottom: 1px solid #e8e8e8;
        }
        
        .powers-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
          
          .power-item {
            display: flex;
            flex-direction: column;
            gap: 6px;
            
            .power-name {
              font-size: 12px;
              color: #606266;
              font-weight: 500;
            }
            
            .power-score {
              display: flex;
              align-items: center;
              gap: 8px;
              
              .el-progress {
                flex: 1;
              }
              
              .score-text {
                font-size: 12px;
                font-weight: 600;
                min-width: 30px;
                text-align: right;
                
                &.excellent {
                  color: #67c23a;
                }
                
                &.good {
                  color: #409eff;
                }
                
                &.average {
                  color: #e6a23c;
                }
                
                &.poor {
                  color: #f56c6c;
                }
              }
            }
          }
        }
      }
      
      .case-actions {
        display: flex;
        justify-content: flex-end;
        
        .detail-btn {
          border-radius: 8px;
          font-weight: 500;
        }
      }
    }
  }
}

/* 就业案例详情对话框样式 */
.case-detail-content {
  .case-basic-info {
    margin-bottom: 24px;
    padding: 20px;
    background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
    border-radius: 12px;
    border: 1px solid #e8e8e8;
    
    .student-avatar {
      display: flex;
      align-items: center;
      gap: 16px;
      
      .avatar-circle {
        width: 64px;
        height: 64px;
        border-radius: 50%;
        background: linear-gradient(135deg, #409eff 0%, #67c23a 100%);
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 4px 12px rgba(64, 158, 255, 0.3);
        
        .el-icon {
          color: white;
          font-size: 24px;
        }
      }
      
      .student-info {
        flex: 1;
        
        .student-name {
          margin: 0 0 8px 0;
          font-size: 20px;
          font-weight: 600;
          color: #303133;
        }
        
        .student-subtitle {
          margin: 0 0 12px 0;
          font-size: 14px;
          color: #606266;
          line-height: 1.4;
        }
        
        .overall-score-display {
          display: flex;
          align-items: center;
          gap: 8px;
          
          .score-number {
            font-size: 24px;
            font-weight: 700;
            color: #67c23a;
          }
          
          .score-label {
            font-size: 14px;
            color: #909399;
            font-weight: 500;
          }
        }
      }
    }
  }
  
  .six-powers-detail {
    margin-bottom: 24px;
    
    .detail-title {
      margin: 0 0 16px 0;
      font-size: 16px;
      font-weight: 600;
      color: #303133;
      padding-bottom: 8px;
      border-bottom: 2px solid #409eff;
    }
    
    .powers-diagnosis-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 16px;
      
      @media (max-width: 768px) {
        grid-template-columns: 1fr;
      }
      
      .power-diagnosis-card {
        background: white;
        border-radius: 8px;
        padding: 16px;
        border: 1px solid #e9ecef;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
        transition: box-shadow 0.3s ease;
        
        &:hover {
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
        }
        
        .power-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 12px;
          padding-bottom: 8px;
          border-bottom: 1px solid #e8e8e8;
          
          .power-title {
            margin: 0;
            font-size: 16px;
            font-weight: 600;
            color: #303133;
          }
          
          .power-score-display {
            display: flex;
            align-items: center;
            gap: 8px;
            
            .score-value {
              font-size: 14px;
              font-weight: 600;
              color: #409eff;
              min-width: 50px;
              text-align: right;
            }
            
            .score-bar {
              width: 60px;
              height: 8px;
              background: #f0f0f0;
              border-radius: 4px;
              overflow: hidden;
              
              .score-progress {
                height: 100%;
                border-radius: 4px;
                transition: width 0.3s ease;
              }
            }
          }
        }
        
        .power-metrics {
          .metric-item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 8px;
            padding: 4px 0;
            
            &:last-child {
              margin-bottom: 0;
            }
            
            .metric-name {
              font-size: 13px;
              color: #606266;
              flex-shrink: 0;
              margin-right: 12px;
            }
            
            .metric-value {
              font-size: 13px;
              color: #303133;
              font-weight: 500;
              text-align: right;
            }
          }
        }
      }
    }
  }
  
  .employment-info {
    .detail-title {
      margin: 0 0 16px 0;
      font-size: 16px;
      font-weight: 600;
      color: #303133;
      padding-bottom: 8px;
      border-bottom: 2px solid #409eff;
    }
    
    .employment-details {
      background: white;
      border-radius: 8px;
      padding: 16px;
      border: 1px solid #e9ecef;
      
      .detail-row {
        display: flex;
        align-items: center;
        margin-bottom: 12px;
        
        &:last-child {
          margin-bottom: 0;
        }
        
        .detail-label {
          font-size: 14px;
          color: #606266;
          font-weight: 500;
          min-width: 80px;
          margin-right: 12px;
        }
        
        .detail-value {
          font-size: 14px;
          color: #303133;
          font-weight: 500;
          flex: 1;
        }
      }
    }
  }
}
</style> 