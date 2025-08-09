import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import './assets/styles/index.css'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import * as echarts from 'echarts'
import { initUserInfo } from './stores/user'

// 引入mock数据，实际生产环境中可根据环境变量控制是否引入
import './mock'

const app = createApp(App)

// 注册所有的 Element Plus 图标
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
    app.component(key, component)
}

app.use(createPinia())
app.use(router)
app.use(ElementPlus)
// app.component('v-chart', VueECharts)

// 初始化用户信息
initUserInfo()

app.mount('#app')