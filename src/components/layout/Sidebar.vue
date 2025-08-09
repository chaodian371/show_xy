<template>
  <div class="sidebar-container" :class="{ 'is-collapsed': isCollapsed }">
    <div class="logo-container">
      <img src="@/assets/images/logo-placeholder.png" alt="邮迹平台" class="logo">
      <h2 class="title" v-show="!isCollapsed">邮迹平台</h2>
    </div>
    <el-menu
        :default-active="activeRoute"
        class="sidebar-menu"
        background-color="#304156"
        text-color="#bfcbd9"
        active-text-color="#409EFF"
        :collapse="isCollapsed"
        router
    >
      <!-- <el-menu-item index="dashboard">
        <el-icon><DataBoard /></el-icon>
        <template #title>总览</template>
      </el-menu-item> -->
      <el-menu-item v-if="hasMenuPermission(['student', 'admin'])" index="profile">
        <el-icon><Avatar /></el-icon>
        <template #title>研究生画像</template>
      </el-menu-item>
      <el-menu-item v-if="hasMenuPermission(['student', 'admin'])" index="development">
        <el-icon><LocationInformation /></el-icon>
        <template #title>资源规划中心</template>
      </el-menu-item>
      <el-menu-item v-if="hasMenuPermission(['student', 'admin'])" index="mental-health">
        <el-icon><MagicStick /></el-icon>
        <template #title>心理健康护航</template>
      </el-menu-item>
      <el-menu-item v-if="hasMenuPermission(['admin', 'data'])" index="management">
        <el-icon><Medal /></el-icon>
        <template #title>数据管理中心</template>
      </el-menu-item>
      <el-menu-item v-if="hasMenuPermission(['admin'])" index="admin">
        <el-icon><Management /></el-icon>
        <template #title>群体画像分析</template>
      </el-menu-item>
    </el-menu>
    <div class="collapse-btn" @click="toggleCollapse">
      <div class="arrow-container">
        <ArrowLeft v-if="!isCollapsed" class="arrow-icon" />
        <ArrowRight v-else class="arrow-icon" />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import {
  DataBoard,
  Avatar,
  LocationInformation,
  MagicStick,
  Medal,
  Management,
  ArrowLeft,
  ArrowRight
} from '@element-plus/icons-vue'
import { getUserRole } from '@/stores/user'

const route = useRoute()
const isCollapsed = ref(false)

// 当前激活的路由路径
const activeRoute = ref(route.path)

// 获取用户角色
const userRole = computed(() => getUserRole.value)

// 检查用户是否有权限访问某个菜单项
const hasMenuPermission = (menuRole) => {
  if (!menuRole) return true
  return menuRole.includes(userRole.value)
}

// 监听路由变化
watch(
    () => route.path,
    (newPath) => {
      activeRoute.value = newPath
    }
)

// 切换折叠状态
const toggleCollapse = () => {
  isCollapsed.value = !isCollapsed.value
  console.log("change", isCollapsed.value)
}
</script>

<style lang="scss" scoped>
.sidebar-container {
  width: 210px;
  height: 100%;
  background-color: #304156;
  transition: width 0.28s;
  color: #bfcbd9;
  overflow: hidden;
  position: relative;

  &.is-collapsed {
    width: 64px;

    .logo-container {
      padding: 12px;
      justify-content: center;
    }
  }

  .logo-container {
    height: 64px;
    padding: 12px 16px;
    display: flex;
    align-items: center;
    .logo {
      width: 32px;
      height: 32px;
      margin-right: 10px;
    }
    .title {
      color: #fff;
      font-size: 18px;
      font-weight: 600;
      margin: 0;
      white-space: nowrap;
    }
  }

  .sidebar-menu {
    border-right: none;
    height: calc(100% - 64px);
  }

  .collapse-btn {
    position: absolute;
    bottom: 20px;
    left: 50%;
    transform: translateX(-50%);
    width: 32px;
    height: 32px;
    display: flex;
    align-items: center;
    justify-content: center;
    background-color: #263445;
    border-radius: 4px;
    cursor: pointer;
    color: #bfcbd9;
    transition: background-color 0.3s;

    &:hover {
      background-color: #1f2d3d;
    }
    
    .arrow-container {
      position: relative;
      width: 16px;
      height: 16px;
      
      .arrow-icon {
        position: absolute;
        left: 0;
        top: 0;
        width: 100%;
        height: 100%;
        animation: fadeIn 0.3s ease forwards;
      }
    }
  }
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
</style>
