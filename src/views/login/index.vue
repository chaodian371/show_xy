<template>
  <div class="login-container">
    <div class="login-card">
      <!-- 标题部分 -->
      <div class="login-header">
        <h1 class="main-title">邮迹研究生画像平台</h1>
        <p class="sub-title">用户登录</p>
        <div class="mock-tag">Mock模式</div>
      </div>

      <!-- 登录表单 -->
      <el-form 
        ref="loginFormRef" 
        :model="loginForm" 
        :rules="loginRules" 
        class="login-form"
        @submit.prevent="handleLogin"
      >
        <el-form-item prop="username">
          <el-input
            v-model="loginForm.username"
            placeholder="请输入用户名"
            size="large"
            :prefix-icon="User"
            clearable
          />
        </el-form-item>

        <el-form-item prop="password">
          <el-input
            v-model="loginForm.password"
            type="password"
            placeholder="请输入密码"
            size="large"
            :prefix-icon="Lock"
            show-password
            clearable
          />
        </el-form-item>

        <!-- 测试账户信息 -->
        <div class="test-accounts">
          <h3>测试账户</h3>
          <div class="account-list">
            <div class="account-item">
              <span class="role">学生:</span>
              <span class="info">student / 1</span>
            </div>
            <div class="account-item">
              <span class="role">管理员:</span>
              <span class="info">admin / 2</span>
            </div>
            <div class="account-item">
              <span class="role">数据管理:</span>
              <span class="info">data / 3</span>
            </div>
          </div>
        </div>

        <!-- 登录按钮 -->
        <el-form-item>
          <el-button
            type="primary"
            size="large"
            class="login-btn"
            :loading="loading"
            @click="handleLogin"
          >
            登录
          </el-button>
        </el-form-item>
      </el-form>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { User, Lock } from '@element-plus/icons-vue'
import { setUserInfo } from '@/stores/user'

const router = useRouter()
const loginFormRef = ref()
const loading = ref(false)

// 登录表单数据
const loginForm = reactive({
  username: 'admin',
  password: ''
})

// 表单验证规则
const loginRules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' }
  ]
}

// 测试账户配置
const testAccounts = {
  student: { password: '1', role: 'student' },
  admin: { password: '2', role: 'admin' },
  data: { password: '3', role: 'data' }
}

// 处理登录
const handleLogin = async () => {
  if (!loginFormRef.value) return
  
  try {
    await loginFormRef.value.validate()
    loading.value = true
    
    // 验证测试账户
    const account = testAccounts[loginForm.username]
    if (account && account.password === loginForm.password) {
      // 登录成功
      const userData = {
        username: loginForm.username,
        role: account.role
      }
      setUserInfo(userData)
      
      ElMessage.success('登录成功')
      
      // 根据角色跳转到不同页面
      if (account.role === 'admin') {
        router.push('/admin')
      } else if (account.role === 'data') {
        router.push('/achievement')
      } else {
        router.push('/profile')
      }
    } else {
      ElMessage.error('用户名或密码错误')
    }
  } catch (error) {
    console.error('登录验证失败:', error)
  } finally {
    loading.value = false
  }
}
</script>

<style lang="scss" scoped>
.login-container {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;
}

.login-card {
  background: white;
  border-radius: 12px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  padding: 40px;
  width: 100%;
  max-width: 400px;
  position: relative;
}

.login-header {
  text-align: center;
  margin-bottom: 30px;

  .main-title {
    font-size: 24px;
    font-weight: 700;
    color: #303133;
    margin: 0 0 8px 0;
  }

  .sub-title {
    font-size: 16px;
    color: #606266;
    margin: 0 0 16px 0;
  }

  .mock-tag {
    display: inline-block;
    background: #ff9a56;
    color: white;
    padding: 4px 12px;
    border-radius: 12px;
    font-size: 12px;
    font-weight: 500;
  }
}

.login-form {
  .el-form-item {
    margin-bottom: 20px;
  }

  .el-input {
    :deep(.el-input__wrapper) {
      border-radius: 8px;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }
  }
}

.test-accounts {
  margin: 24px 0;
  padding: 16px;
  background: #f8f9fa;
  border-radius: 8px;
  border: 1px solid #e8e8e8;

  h3 {
    font-size: 14px;
    color: #303133;
    margin: 0 0 12px 0;
    font-weight: 600;
  }

  .account-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .account-item {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 13px;

    .role {
      color: #409eff;
      font-weight: 600;
      min-width: 60px;
    }

    .info {
      color: #606266;
    }
  }
}

.login-btn {
  width: 100%;
  height: 44px;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  background: linear-gradient(135deg, #409eff 0%, #67c23a 100%);
  border: none;
  box-shadow: 0 4px 12px rgba(64, 158, 255, 0.3);
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 16px rgba(64, 158, 255, 0.4);
  }

  &:active {
    transform: translateY(0);
  }
}
</style> 