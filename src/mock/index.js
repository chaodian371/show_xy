// 设置Mock的延迟时间
import Mock from 'mockjs'
Mock.setup({
  timeout: '200-600'
})

// 引入各个模块的mock数据
import './development'
import './dashboard'
import './achievement'
import './admin'
import './group-profile'


export default Mock 