import axios from 'axios'

// 获取学生类型分布数据
export function getStudentTypeDistribution(status = '在读') {
  return axios.get(`/api/admin/student-type-distribution?status=${status}`)
}

// 获取学院分布数据
export function getCollegeDistribution(status = '在读') {
  return axios.get(`/api/admin/college-distribution?status=${status}`)
}

// 获取群体趋势数据
export function getGroupTrends(timeRange = '5', status = '在读') {
  return axios.get(`/api/admin/group-trends?timeRange=${timeRange}&status=${status}`)
}

// 获取毕业时间趋势数据
export function getGraduationTimeTrends(timeRange = '5') {
  return axios.get(`/api/admin/graduation-time-trends?timeRange=${timeRange}`)
}

// 获取六力数据
export function getSixPowersData(filters = null) {
  if (filters) {
    const params = new URLSearchParams()
    Object.keys(filters).forEach(key => {
      if (filters[key] && filters[key] !== 'all') {
        params.append(key, filters[key])
      }
    })
    return axios.get(`/api/admin/six-powers-data?${params.toString()}`)
  }
  return axios.get('/api/admin/six-powers-data')
}

// 获取学生分数排序表数据
export function getStudentRankingData(filters = null) {
  if (filters) {
    const params = new URLSearchParams()
    Object.keys(filters).forEach(key => {
      if (filters[key] && filters[key] !== 'all') {
        params.append(key, filters[key])
      }
    })
    return axios.get(`/api/admin/student-ranking-data?${params.toString()}`)
  }
  return axios.get('/api/admin/student-ranking-data')
}

// 获取成长轨迹数据
export function getGrowthTrajectoryData(filters = null) {
  if (filters) {
    const params = new URLSearchParams()
    Object.keys(filters).forEach(key => {
      if (filters[key] && filters[key] !== 'all') {
        if (key === 'time' && Array.isArray(filters[key])) {
          // 时间参数是数组，需要特殊处理
          filters[key].forEach(item => {
            params.append('time[]', item)
          })
        } else {
          params.append(key, filters[key])
        }
      }
    })
    return axios.get(`/api/admin/growth-trajectory-data?${params.toString()}`)
  }
  return axios.get('/api/admin/growth-trajectory-data')
}

// 刷新群体统计概览数据
export function refreshOverviewData() {
  return axios.post('/api/admin/refresh-overview')
}
