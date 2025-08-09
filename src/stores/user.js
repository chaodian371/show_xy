import { ref, computed } from 'vue'

// 用户状态
const userInfo = ref(null)
const isLoggedIn = computed(() => !!userInfo.value)

// 初始化用户信息
const initUserInfo = () => {
  const stored = localStorage.getItem('userInfo')
  if (stored) {
    try {
      userInfo.value = JSON.parse(stored)
    } catch (error) {
      console.error('解析用户信息失败:', error)
      localStorage.removeItem('userInfo')
    }
  }
}

// 设置用户信息
const setUserInfo = (info) => {
  userInfo.value = info
  localStorage.setItem('userInfo', JSON.stringify(info))
}

// 清除用户信息
const clearUserInfo = () => {
  userInfo.value = null
  localStorage.removeItem('userInfo')
}

// 获取用户角色
const getUserRole = computed(() => userInfo.value?.role || '')

// 获取用户名
const getUsername = computed(() => userInfo.value?.username || '')

// 检查是否有特定权限
const hasRole = (role) => {
  return userInfo.value?.role === role
}

export {
  userInfo,
  isLoggedIn,
  initUserInfo,
  setUserInfo,
  clearUserInfo,
  getUserRole,
  getUsername,
  hasRole
} 