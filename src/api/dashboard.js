import axios from 'axios'

// 获取用户基本信息
export function getUserInfo() {
  return axios.get('/api/dashboard/user-info')
}

// 获取六维能力雷达图数据
export function getSixPowersRadar() {
  return axios.get('/api/dashboard/six-powers-radar')
}

// 获取详细能力数据
export function getDetailedPowers() {
  return axios.get('/api/dashboard/detailed-powers')
}

// 获取成长轨迹图表数据
export function getGrowthChart() {
  return axios.get('/api/dashboard/growth-chart')
}

// 获取里程碑数据
export function getMilestones() {
  return axios.get('/api/dashboard/milestones')
} 

// 获取心理健康助手专用数据
export function getMentalHealthOverview() {
  return axios.get('/api/mental-health/overview')
}

// 获取影响力网络数据
export function getInfluenceNetworkData() {
  return axios.get('/api/achievement/influence-network')
}

// 获取影响力指标数据
export function getInfluenceMetrics() {
  return axios.get('/api/achievement/influence-metrics')
}

// 获取辐射数据
export function getRadiationData() {
  return axios.get('/api/achievement/radiation-data')
}

// 获取推荐导师数据
export function getRecommendedMentors() {
  return axios.get('/api/achievement/recommended-mentors')
}

// 获取结对收益数据
export function getPairingBenefits() {
  return axios.get('/api/achievement/pairing-benefits')
} 