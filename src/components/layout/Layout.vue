<template>
  <div class="app-wrapper">
    <Sidebar />
    <div class="main-container">
      <div class="header">
        <div class="breadcrumb">
          <h3>{{ currentTitle }}</h3>
        </div>
        <div class="user-info">
          <el-dropdown>
            <span class="user-dropdown">
              <el-avatar size="small" src="https://cube.elemecdn.com/3/7c/3ea6beec64369c2642b92c6726f1epng.png" />
              <span class="username">张同学</span>
              <el-icon><CaretBottom /></el-icon>
            </span>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item>个人信息</el-dropdown-item>
                <el-dropdown-item>设置</el-dropdown-item>
                <el-dropdown-item divided>退出登录</el-dropdown-item>
              </el-dropdown-menu>
            </template>
          </el-dropdown>
        </div>
      </div>
      <div class="app-main">
        <!-- 主内容区 -->
        <router-view />
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { CaretBottom } from '@element-plus/icons-vue'
import Sidebar from './Sidebar.vue'

const route = useRoute()

// 获取当前页面标题
const currentTitle = computed(() => {
  return route.meta.title || '邮迹平台'
})
</script>

<style lang="scss" scoped>
.app-wrapper {
  position: relative;
  height: 100%;
  width: 100%;
  display: flex;
}

.main-container {
  flex: 1;
  overflow: auto;
  height: 100%;
  display: flex;
  flex-direction: column;

  .header {
    height: 64px;
    background-color: #fff;
    box-shadow: 0 1px 4px rgba(0, 21, 41, 0.08);
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 16px;

    .breadcrumb {
      h3 {
        margin: 0;
        font-weight: 500;
      }
    }

    .user-info {
      display: flex;
      align-items: center;

      .user-dropdown {
        display: flex;
        align-items: center;
        cursor: pointer;

        .username {
          margin: 0 8px;
        }
      }
    }
  }

  .app-main {
    padding: 20px;
    flex: 1;
    overflow: auto;
    background-color: #f0f2f5;
  }
}
</style>