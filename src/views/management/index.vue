<template>
  <div class="achievement-container">
    <!-- 页面头部 -->
    <div class="page-header">
      <div class="header-content">
        <h1 class="main-title">数据管理</h1>
        <p class="subtitle">管理系统中的各类数据信息</p>
      </div>
    </div>

    <!-- 主要内容区域 -->
    <div class="main-content">
      <!-- 开发中提示 -->
      <div class="development-notice">
        <div class="notice-icon">
          <el-icon :size="80" color="#C0C4CC"><Box /></el-icon>
        </div>
        <div class="notice-text">
          <h3>页面内容开发中...</h3>
          <p>数据管理功能正在开发中，敬请期待</p>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { Box } from '@element-plus/icons-vue'

// 响应式数据
const loading = ref(false)

// 页面加载
const loadData = async () => {
  try {
    loading.value = true
    // 这里可以添加实际的数据加载逻辑
    await new Promise(resolve => setTimeout(resolve, 1000))
  } catch (error) {
    console.error('数据加载失败:', error)
  } finally {
    loading.value = false
  }
}

// 生命周期
import { onMounted } from 'vue'

onMounted(() => {
  console.log('数据管理页面已加载')
  loadData()
})
</script>

<style lang="scss" scoped>
.achievement-container {
  padding: 24px;
  background: #f5f7fa;
  min-height: 100vh;
  color: #333;

  .page-header {
    background: white;
    border-radius: 8px;
    padding: 24px;
    margin-bottom: 24px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);

    .header-content {
      .main-title {
        font-size: 24px;
        font-weight: 600;
        color: #303133;
        margin: 0 0 8px 0;
      }

      .subtitle {
        font-size: 14px;
        color: #909399;
        margin: 0;
      }
    }
  }

  .main-content {
    .development-notice {
      background: white;
      border-radius: 8px;
      padding: 60px 40px;
      text-align: center;
      margin-bottom: 24px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);

      .notice-icon {
        margin-bottom: 20px;
        opacity: 0.6;
      }

      .notice-text {
        h3 {
          font-size: 18px;
          color: #606266;
          margin: 0 0 8px 0;
          font-weight: 500;
        }

        p {
          font-size: 14px;
          color: #909399;
          margin: 0;
        }
      }
    }
  }
}

/* 响应式设计 */
@media (max-width: 768px) {
  .achievement-container {
    padding: 16px;

    .page-header {
      padding: 20px;

      .header-content {
        .main-title {
          font-size: 20px;
        }
      }
    }

    .main-content {
      .development-notice {
        padding: 40px 20px;

        .notice-text {
          h3 {
            font-size: 16px;
          }
        }
      }
    }
  }
}
</style>

