<template>
  <div class="group-portrait-container">
    <!-- 页面头部 -->
    <div class="profile-header">
      <div class="page-title">
        <h1>群体画像分析</h1>
        <p>全面展示学生群体的整体特征与发展趋势</p>
      </div>
      <div class="refresh-actions">
        <el-button 
          type="primary" 
          :icon="Refresh"
          @click="handleRefresh"
          size="large"
          :loading="loading"
        >
          刷新数据
        </el-button>
      </div>
    </div>

    <!-- 主要内容区域 -->
    <div class="profile-content">
      <!-- 群体统计概览组件 -->
      <GroupOverview 
        :loading="loading" 
        :refresh-trigger="refreshTrigger"
        @group-overview-data-changed="handleGroupOverviewDataChanged"
      />

      <!-- 群体创新成果概览组件 -->
      <GroupAchievementOverview 
        :loading="loading" 
        :refresh-trigger="refreshTrigger"
        @achievement-data-changed="handleAchievementDataChanged"
      />

      <!-- 六力群体分析对比组件 -->
      <SixPowersAnalysis 
        :loading="loading" 
        :refresh-trigger="refreshTrigger"
        :overview-status="overviewStatus"
        @six-powers-data-changed="handleSixPowersDataChanged"
      />

      <!-- 学生分数排序表组件 -->
      <Ranking 
        :loading="loading" 
        :refresh-trigger="refreshTrigger"
        @ranking-data-changed="handleRankingDataChanged"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch, nextTick } from 'vue'

import { 
  Refresh
} from '@element-plus/icons-vue'
import Ranking from './components/Ranking.vue'
import SixPowersAnalysis from './components/SixPowersAnalysis.vue'
import GroupOverview from './components/GroupOverview.vue'
import GroupAchievementOverview from './components/GroupAchievementOverview.vue'
import { ElMessage } from 'element-plus'
import {
  refreshOverviewData,
  getSixPowersData,
  getStudentRankingData,
  getGrowthTrajectoryData
} from '@/api/admin'



// 数据加载状态
const loading = ref(false)

// 刷新触发器
const refreshTrigger = ref(0)

// 概览状态
const overviewStatus = ref('idle') // 'idle' | 'loading' | 'success' | 'error'


// 学生表格数据
const graduationStatusOption = ref({
  tooltip: {
    trigger: 'item'
  },
  legend: {
    orient: 'vertical',
    left: 'left'
  },
  series: [
    {
      name: '毕业状态',
      type: 'pie',
      radius: ['30%', '70%'],
      avoidLabelOverlap: false,
      label: {
        show: false,
        position: 'center'
      },
      emphasis: {
      label: {
        show: true,
          fontSize: '18',
          fontWeight: 'bold'
        }
      },
      labelLine: {
        show: false
      },
      data: [
        { value: 1048, name: '按时毕业' },
        { value: 735, name: '延毕' },
        { value: 580, name: '清退' },
        { value: 484, name: '转硕' },
        { value: 300, name: '转博' }
      ]
    }
  ]
})



// 方法
const handleRefresh = async () => {
  try {
    loading.value = true
    
    // 刷新所有组件数据
    refreshTrigger.value++
    
    ElMessage.success('数据刷新成功，包括所有筛选群体数据')
  } catch (error) {
    console.error('刷新数据失败:', error)
    ElMessage.error('刷新数据失败')
  } finally {
    loading.value = false
  }
}

// 趋势数据现在通过API动态加载

// 毕业时间数据现在通过API动态加载

// 群体概览数据现在通过API动态加载

// 处理学生分数排序表数据变化
const handleRankingDataChanged = (event) => {
  console.log('学生分数排序表数据变化:', event)
  // 可以在这里处理组件数据变化事件
}

// 处理六力群体分析对比数据变化
const handleSixPowersDataChanged = (event) => {
  console.log('六力群体分析对比数据变化:', event)
  // 可以在这里处理组件数据变化事件
}

// 处理群体统计概览数据变化
const handleGroupOverviewDataChanged = (event) => {
  console.log('群体统计概览数据变化:', event)
  // 可以在这里处理组件数据变化事件
}

// 处理群体创新成果概览数据变化
const handleAchievementDataChanged = (event) => {
  console.log('群体创新成果概览数据变化:', event)
  // 可以在这里处理组件数据变化事件
}


// Add new refs for API data
const studentRankingData = ref(null)
</script>

<style lang="scss" scoped>
.group-portrait-container {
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

.profile-content {
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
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
    justify-content: space-between;
  align-items: center;
    font-size: 18px;
    font-weight: 600;
      color: #303133;
    
    .header-left {
    display: flex;
      align-items: center;
      gap: 8px;
    }
    
    .header-right {
      flex-shrink: 0;
    }
  }
}

</style>

