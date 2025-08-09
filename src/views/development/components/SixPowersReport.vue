<template>
  <el-card class="section-card" shadow="hover">
    <template #header>
      <div class="card-header">
        <el-icon :size="20" color="#409eff"><DataAnalysis /></el-icon>
        <span>我的六力分析报告</span>
      </div>
    </template>

    <div class="six-powers-section">
      <div class="overall-rating">
        <div class="rating-circle">
          <div class="rating-number">{{ loading ? '--' : sixPowersData.overallScore }}</div>
          <div class="rating-label">综合评分</div>
        </div>
        <div class="rating-info">
          <div class="rating-level">整体水平: 
            <span v-if="loading" class="level-badge loading">加载中...</span>
            <span v-else class="level-badge" :class="sixPowersData.overallLevelClass">{{ sixPowersData.overallLevel }}</span>
          </div>
          <div class="rating-desc">{{ loading ? '正在获取您的能力分析数据...' : sixPowersData.description }}</div>
        </div>
      </div>
      
      <div class="powers-grid">
        <!-- 优势能力 -->
        <div class="power-category advantage">
          <div class="category-header">
            <el-icon :size="16" color="#67c23a"><CircleCheck /></el-icon>
            <h4 class="category-title">优势能力</h4>
            <span class="category-count">{{ sixPowersData.advantagePowers.length }}项</span>
          </div>
          <div class="power-items">
            <div class="power-item" v-for="(power, index) in sixPowersData.advantagePowers" :key="index">
              <div class="power-info">
                <span class="power-name">{{ power.name }}</span>
                <div class="power-progress">
                  <el-progress 
                    :percentage="power.score" 
                    :color="power.color"
                    :stroke-width="8"
                    :show-text="false"
                  />
                  <span class="power-score">{{ power.score }}分</span>
                </div>
              </div>
              <el-button type="primary" size="small" text @click="showPowerDetail(power)">
                <el-icon><ArrowRight /></el-icon>
                详情
              </el-button>
            </div>
          </div>
        </div>

        <!-- 需要提升 -->
        <div class="power-category improvement">
          <div class="category-header">
            <el-icon :size="16" color="#e6a23c"><Warning /></el-icon>
            <h4 class="category-title">需要提升</h4>
            <span class="category-count">{{ sixPowersData.improvementPowers.length }}项</span>
          </div>
          <div class="power-items">
            <div class="power-item" v-for="(power, index) in sixPowersData.improvementPowers" :key="index">
              <div class="power-info">
                <span class="power-name">{{ power.name }}</span>
                <div class="power-progress">
                  <el-progress 
                    :percentage="power.score" 
                    :color="power.color"
                    :stroke-width="8"
                    :show-text="false"
                  />
                  <span class="power-score">{{ power.score }}分</span>
                </div>
              </div>
              <el-button type="warning" size="small" text @click="showPowerDetail(power)">
                <el-icon><ArrowRight /></el-icon>
                详情
              </el-button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </el-card>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { DataAnalysis, CircleCheck, Warning, ArrowRight } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import { getSixPowersData } from '@/api/development'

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
const emit = defineEmits(['power-detail'])

// 数据状态
const sixPowersData = ref({
  overallScore: null,
  overallLevel: '',
  overallLevelClass: '',
  description: '',
  advantagePowers: [],
  improvementPowers: []
})

// 加载状态
const loading = ref(false)

// 加载六力数据
const loadSixPowersData = async () => {
  try {
    loading.value = true
    const response = await getSixPowersData()
    if (response.data.code === 200) {
      sixPowersData.value = response.data.data
    }
  } catch (error) {
    console.error('加载六力数据失败:', error)
    ElMessage.error('加载六力数据失败')
  } finally {
    loading.value = false
  }
}

// 显示能力详情
const showPowerDetail = (power) => {
  emit('power-detail', power)
}

// 组件挂载时加载数据
onMounted(() => {
  loadSixPowersData()
})

// 监听refreshTrigger变化，触发数据重新加载
watch(() => props.refreshTrigger, (newVal, oldVal) => {
  if (newVal > oldVal) {
    loadSixPowersData()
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

/* 六力分析报告样式 */
.six-powers-section {
  .overall-rating {
    display: flex;
    align-items: center;
    gap: 24px;
    margin-bottom: 32px;
    padding: 24px;
    background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
    border-radius: 12px;
    border: 1px solid #e8e8e8;
    
    .rating-circle {
      width: 120px;
      height: 120px;
      border-radius: 50%;
      background: linear-gradient(135deg, #409eff 0%, #67c23a 100%);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      box-shadow: 0 8px 24px rgba(64, 158, 255, 0.3);
      position: relative;
      
      &::before {
        content: '';
        position: absolute;
        top: 4px;
        left: 4px;
        right: 4px;
        bottom: 4px;
        border-radius: 50%;
        background: white;
      }
      
      .rating-number {
        font-size: 42px;
        font-weight: 800;
        color: #409eff;
        position: relative;
        z-index: 1;
      }
      
      .rating-label {
        font-size: 12px;
        color: #606266;
        position: relative;
        z-index: 1;
        margin-top: 2px;
      }
    }
    
    .rating-info {
      flex: 1;
      
      .rating-level {
        font-size: 16px;
        color: #303133;
        margin-bottom: 8px;
        font-weight: 600;
        
        .level-badge {
          padding: 4px 12px;
          border-radius: 20px;
          font-weight: 600;
          font-size: 12px;
          margin-left: 8px;
          
          &.excellent {
            background-color: #d1ecf1;
            color: #0c5460;
            border: 1px solid #bee5eb;
          }
          
          &.good {
            background-color: #e1f3d8;
            color: #67c23a;
            border: 1px solid #c2e7b0;
          }
          
          &.average {
            background-color: #fff3cd;
            color: #856404;
            border: 1px solid #ffeaa7;
          }
          
          &.poor {
            background-color: #fde2e2;
            color: #f56c6c;
            border: 1px solid #fbc4c4;
          }
          
          &.loading {
            background-color: #f5f7fa;
            color: #909399;
            border: 1px solid #e4e7ed;
          }
        }
      }
      
      .rating-desc {
        font-size: 14px;
        color: #606266;
        line-height: 1.6;
        max-width: 400px;
      }
    }
  }
  
  .powers-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 24px;
    
    @media (max-width: 768px) {
      grid-template-columns: 1fr;
    }
  }
  
  .power-category {
    background: #f8f9fa;
    border-radius: 12px;
    padding: 24px;
    border: 1px solid #e8e8e8;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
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
    
    &:hover {
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
      transform: translateY(-4px);
      
      &::before {
        left: 100%;
      }
    }
    
    &.advantage {
      border-left: 4px solid #67c23a;
      
      &:hover {
        box-shadow: 0 8px 24px rgba(103, 194, 58, 0.2);
      }
      
      .power-item {
        background: linear-gradient(135deg, #ffffff 0%, #ffffff 60%, rgba(34, 139, 34, 0.1) 100%);
        border-color: rgba(34, 139, 34, 0.3);
      }
      
      .power-item:hover {
        background: linear-gradient(135deg, #ffffff 0%, #ffffff 60%, rgba(34, 139, 34, 0.2) 100%);
        border-color: #228b22;
      }
    }
    
    &.improvement {
      border-left: 4px solid #e6a23c;
      
      &:hover {
        box-shadow: 0 8px 24px rgba(230, 162, 60, 0.2);
      }
      
      .power-item {
        background: linear-gradient(135deg, #ffffff 0%, #ffffff 60%, rgba(255, 140, 0, 0.1) 100%);
        border-color: rgba(255, 140, 0, 0.3);
      }
      
      .power-item:hover {
        background: linear-gradient(135deg, #ffffff 0%, #ffffff 60%, rgba(255, 140, 0, 0.2) 100%);
        border-color: #ff8c00;
      }
    }
    
    .category-header {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 20px;
      padding-bottom: 12px;
      border-bottom: 1px solid #e8e8e8;
      transition: all 0.3s ease;
      
      .category-title {
        margin: 0;
        font-size: 18px;
        font-weight: 700;
        color: #303133;
        transition: color 0.3s ease;
      }
      
      .category-count {
        font-size: 12px;
        color: #909399;
        background: #e9ecef;
        padding: 2px 8px;
        border-radius: 12px;
        font-weight: 500;
        transition: all 0.3s ease;
      }
    }
    
    &:hover .category-header {
      .category-title {
        color: #409eff;
      }
      
      .category-count {
        background: #409eff;
        color: white;
      }
    }
    
    .power-items {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .power-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 16px;
      background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
      border-radius: 8px;
      border: 1px solid #e9ecef;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      position: relative;
    
      &:hover {
        box-shadow: 0 6px 16px rgba(0, 0, 0, 0.12);
        transform: translateY(-2px);
      }
    
      &::after {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        border-radius: 8px;
        background: linear-gradient(135deg, rgba(64, 158, 255, 0.05) 0%, transparent 100%);
        opacity: 0;
        transition: opacity 0.3s ease;
      }
    
      &:hover::after {
        opacity: 1;
      }
    
      .power-info {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 8px;
        
        .power-name {
          font-weight: 600;
          color: #303133;
          font-size: 14px;
        }
        
        .power-progress {
          display: flex;
          align-items: center;
          gap: 12px;
          
          .el-progress {
            flex: 1;
            max-width: 120px;
          }
          
          .power-score {
            font-weight: 700;
            font-size: 16px;
            color: #303133;
            min-width: 40px;
            text-align: right;
          }
        }
      }
    
      .el-button {
        flex-shrink: 0;
        margin-left: 12px;
        transition: all 0.3s ease;
        position: relative;
        z-index: 1;
        
        &:hover {
          transform: translateX(2px);
          box-shadow: 0 2px 8px rgba(64, 158, 255, 0.3);
        }
      }
    }
  }
}
</style> 