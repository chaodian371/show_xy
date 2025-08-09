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
              <span class="username">{{ username || '账号' }}</span>
              <span class="role-tag">{{ roleDisplayName }}</span>
              <el-icon><CaretBottom /></el-icon>
            </span>
            <template #dropdown>
              <el-dropdown-menu>
                <el-dropdown-item>
                  <span>当前用户: {{ username }}</span>
                </el-dropdown-item>
                <el-dropdown-item>
                  <span>角色: {{ roleDisplayName }}</span>
                </el-dropdown-item>
                <el-dropdown-item divided @click="handleLogout">
                  退出登录
                </el-dropdown-item>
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
import { useRoute, useRouter } from 'vue-router'
import { ElMessage, ElMessageBox } from 'element-plus'
import { CaretBottom } from '@element-plus/icons-vue'
import Sidebar from './Sidebar.vue'
import { getUsername, getUserRole, clearUserInfo } from '@/stores/user'

const route = useRoute()
const router = useRouter()

// 获取当前页面标题
const currentTitle = computed(() => {
  return route.meta.title || '邮迹平台'
})

// 获取用户名
const username = computed(() => getUsername.value)

// 获取用户角色
const userRole = computed(() => getUserRole.value)

// 获取角色显示名称
const roleDisplayName = computed(() => {
  switch (userRole.value) {
    case 'student':
      return '学生'
    case 'admin':
      return '管理员'
    case 'data':
      return '数据管理'
    default:
      return '用户'
  }
})

// 处理退出登录
const handleLogout = async () => {
  try {
    await ElMessageBox.confirm('确定要退出登录吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning'
    })
    
    clearUserInfo()
    ElMessage.success('已退出登录')
    router.push('/login')
  } catch (error) {
    // 用户取消退出
  }
}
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

        .role-tag {
          background: linear-gradient(135deg, #409eff 0%, #67c23a 100%);
          color: white;
          padding: 2px 8px;
          border-radius: 10px;
          font-size: 11px;
          font-weight: 500;
          margin-right: 8px;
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