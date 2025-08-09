<template>
  <div class="resource-planning-container">
    <div class="profile-header">
      <div class="page-title">
        <h1>资源规划中心</h1>
        <p>前瞻规划与科学调配组织核心资源</p>
      </div>
      <div class="refresh-actions">
        <el-button 
          type="primary" 
          :icon="Refresh"
          @click="handleRefresh"
          size="large"
        >
          刷新数据
        </el-button>
      </div>
    </div>

    <!-- 主要内容区域 -->
    <div class="main-content">
      <!-- 我的六力分析报告 -->
      <SixPowersReport 
        :loading="loading"
        :refresh-trigger="refreshTrigger"
        @power-detail="showPowerDetail"
      />

      <!-- 日历与资源推荐 -->
      <CalendarResources 
        :loading="loading"
        :refresh-trigger="refreshTrigger"
        @event-saved="handleEventSaved"
        @event-deleted="handleEventDeleted"
        @resource-added="handleResourceAdded"
      />

      <!-- 相似六力就业案例推荐 -->
      <!-- <EmploymentCases
        :loading="loading"
        :refresh-trigger="refreshTrigger"
        @case-detail="handleCaseDetail"
      /> -->
      </div>
    

    

  </div>
</template>

<script setup>
import { ref, computed, onMounted, nextTick } from 'vue'
import { ArrowDown, DataAnalysis, Calendar, User, CircleCheck, ArrowRight, Warning, ArrowLeft, Refresh, Trophy, Reading, Briefcase, More, Plus, Edit, ChatDotRound, View } from '@element-plus/icons-vue'
import SixPowersReport from './components/SixPowersReport.vue'
import CalendarResources from './components/CalendarResources.vue'
import EmploymentCases from './components/EmploymentCases.vue'
import { ElMessage } from 'element-plus'
import { 
  getResourcesData, 
  refreshDevelopmentData
} from '@/api/development'

// 数据加载状态
const loading = ref(false)
// 刷新触发器
const refreshTrigger = ref(0)

// 页面数据
const resourcesData = ref({
  competition: [],
  course: [],
  internship: []
})

// 显示六力详情
const showPowerDetail = (power) => {
  console.log('显示六力详情:', power)
  // 这里可以添加显示六力详情的逻辑
}

// 处理CalendarResources组件事件
const handleEventSaved = (event) => {
  console.log('事件已保存:', event)
}

const handleEventDeleted = (event) => {
  console.log('事件已删除:', event)
}

const handleResourceAdded = (count) => {
  console.log('资源已添加到日历:', count)
}

// 处理EmploymentCases组件事件
const handleCaseDetail = (case_item) => {
  console.log('就业案例详情:', case_item)
}

// API调用函数

const loadResourcesData = async () => {
  try {
    loading.value = true
    const response = await getResourcesData()
    if (response.data.code === 200) {
      resourcesData.value = response.data.data
    }
  } catch (error) {
    console.error('加载资源数据失败:', error)
    ElMessage.error('加载资源数据失败')
  } finally {
    loading.value = false
  }
}

// 刷新所有数据
const handleRefresh = async () => {
  try {
    loading.value = true
    const response = await refreshDevelopmentData()
    if (response.data.code === 200) {
      const data = response.data.data
      resourcesData.value = data.resourcesData
      // 触发六力分析报告组件刷新
      refreshTrigger.value++
      ElMessage.success('数据刷新成功')
    }
  } catch (error) {
    console.error('刷新数据失败:', error)
    ElMessage.error('刷新数据失败')
  } finally {
    loading.value = false
  }
}

// 页面加载时获取数据
onMounted(async () => {
  await Promise.all([
    loadResourcesData()
  ])
})
</script>

<style lang="scss" scoped>
/* 资源规划样式 */
.resource-planning-container {
  min-height: 100vh;
  background: #f5f7fa;
  padding: 20px;
}

.profile-header {
  margin: 0 auto 24px auto;
  max-width: 1400px;
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  
  .page-title {
    h1 {
      margin: 0 0 8px 0;
      font-size: 28px;
      font-weight: 600;
      color: #303133;
      background: linear-gradient(45deg, #409eff, #67c23a);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
    
    p {
      margin: 0;
      color: #606266;
      font-size: 14px;
    }
  }
  
  .refresh-actions {
    flex-shrink: 0;
  }
}

.main-content {
  max-width: 1400px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr;
  gap: 24px;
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
  
  .card-header {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 18px;
    font-weight: 600;
    color: #303133;
  }
}
</style>
