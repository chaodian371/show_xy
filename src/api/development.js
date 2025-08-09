import axios from 'axios'

// 获取六力分析数据
export function getSixPowersData() {
  return axios.get('/api/development/six-powers')
}

// 获取日历事件数据
export function getCalendarEvents() {
  return axios.get('/api/development/calendar-events')
}

// 获取资源推荐数据
export function getResourcesData() {
  return axios.get('/api/development/resources')
}

// 获取就业案例数据
export function getEmploymentCases() {
  return axios.get('/api/development/employment-cases')
}

// 获取完整案例详情（包含所有六力数据）
export function getCaseDetail(caseId) {
  return axios.get(`/api/development/case-detail`, { 
    params: { 
      caseId,
      _t: Date.now() // 添加时间戳防止缓存
    } 
  })
}

// 刷新所有数据
export function refreshDevelopmentData() {
  return axios.post('/api/development/refresh-data')
}

// 保存日历事件
export function saveCalendarEvent(eventData) {
  return axios.post('/api/development/calendar-event', eventData)
}

// 删除日历事件
export function deleteCalendarEvent(eventId) {
  return axios.delete(`/api/development/calendar-event/${eventId}`)
}

// 更新日历事件
export function updateCalendarEvent(eventId, eventData) {
  return axios.put(`/api/development/calendar-event/${eventId}`, eventData)
}

// // 添加资源到日历
// export function addResourceToCalendar(resourceData) {
//   return axios.post('/api/development/add-resource-to-calendar', resourceData)
// }

// // 获取推荐资源（根据用户六力分析）
// export function getRecommendedResources() {
//   return axios.get('/api/development/recommended-resources')
// }

// // 获取相似六力学生案例
// export function getSimilarCases() {
//   return axios.get('/api/development/similar-cases')
// }

// // 获取用户发展建议
// export function getDevelopmentSuggestions() {
//   return axios.get('/api/development/suggestions')
// }

// // 获取发展进度报告
// export function getDevelopmentProgress() {
//   return axios.get('/api/development/progress')
// }

// // 获取月度总结数据
// export function getMonthlySummary(year, month) {
//   return axios.get('/api/development/monthly-summary', {
//     params: { year, month }
//   })
// }

// // 获取年度发展报告
// export function getYearlyReport(year) {
//   return axios.get('/api/development/yearly-report', {
//     params: { year }
//   })
// }

// // 获取发展目标设置
// export function getDevelopmentGoals() {
//   return axios.get('/api/development/goals')
// }

// // 设置发展目标
// export function setDevelopmentGoals(goals) {
//   return axios.post('/api/development/goals', goals)
// }

// // 获取发展里程碑
// export function getDevelopmentMilestones() {
//   return axios.get('/api/development/milestones')
// }

// // 添加发展里程碑
// export function addDevelopmentMilestone(milestone) {
//   return axios.post('/api/development/milestones', milestone)
// }

// // 更新发展里程碑
// export function updateDevelopmentMilestone(milestoneId, milestone) {
//   return axios.put(`/api/development/milestones/${milestoneId}`, milestone)
// }

// // 删除发展里程碑
// export function deleteDevelopmentMilestone(milestoneId) {
//   return axios.delete(`/api/development/milestones/${milestoneId}`)
// }

// // 获取发展统计数据
// export function getDevelopmentStats() {
//   return axios.get('/api/development/stats')
// }

// // 获取发展趋势分析
// export function getDevelopmentTrends() {
//   return axios.get('/api/development/trends')
// }

// // 获取发展对比分析
// export function getDevelopmentComparison() {
//   return axios.get('/api/development/comparison')
// }

// // 获取发展风险评估
// export function getDevelopmentRiskAssessment() {
//   return axios.get('/api/development/risk-assessment')
// }

// // 获取发展机会分析
// export function getDevelopmentOpportunities() {
//   return axios.get('/api/development/opportunities')
// }

// // 获取发展路径规划
// export function getDevelopmentPath() {
//   return axios.get('/api/development/path')
// }

// // 更新发展路径
// export function updateDevelopmentPath(path) {
//   return axios.post('/api/development/path', path)
// }

// // 获取发展资源库
// export function getDevelopmentResources() {
//   return axios.get('/api/development/resources-library')
// }

// // 搜索发展资源
// export function searchDevelopmentResources(keyword) {
//   return axios.get('/api/development/search-resources', {
//     params: { keyword }
//   })
// }

// // 获取发展导师推荐
// export function getDevelopmentMentors() {
//   return axios.get('/api/development/mentors')
// }

// // 申请导师指导
// export function applyForMentorship(mentorId, application) {
//   return axios.post(`/api/development/mentors/${mentorId}/apply`, application)
// }

// // 获取发展社区
// export function getDevelopmentCommunity() {
//   return axios.get('/api/development/community')
// }

// // 加入发展社区
// export function joinDevelopmentCommunity(communityId) {
//   return axios.post(`/api/development/community/${communityId}/join`)
// }

// // 获取发展活动
// export function getDevelopmentActivities() {
//   return axios.get('/api/development/activities')
// }

// // 报名发展活动
// export function registerDevelopmentActivity(activityId) {
//   return axios.post(`/api/development/activities/${activityId}/register`)
// }

// // 获取发展证书
// export function getDevelopmentCertificates() {
//   return axios.get('/api/development/certificates')
// }

// // 申请发展证书
// export function applyForCertificate(certificateId) {
//   return axios.post(`/api/development/certificates/${certificateId}/apply`)
// }

// // 获取发展反馈
// export function getDevelopmentFeedback() {
//   return axios.get('/api/development/feedback')
// }

// // 提交发展反馈
// export function submitDevelopmentFeedback(feedback) {
//   return axios.post('/api/development/feedback', feedback)
// }

// // 获取发展设置
// export function getDevelopmentSettings() {
//   return axios.get('/api/development/settings')
// }

// // 更新发展设置
// export function updateDevelopmentSettings(settings) {
//   return axios.put('/api/development/settings', settings)
// }

// // 导出发展报告
// export function exportDevelopmentReport(format = 'pdf') {
//   return axios.get('/api/development/export-report', {
//     params: { format },
//     responseType: 'blob'
//   })
// }

// // 获取发展历史记录
// export function getDevelopmentHistory() {
//   return axios.get('/api/development/history')
// }

// // 获取发展成就
// export function getDevelopmentAchievements() {
//   return axios.get('/api/development/achievements')
// }

// // 获取发展排行榜
// export function getDevelopmentRanking() {
//   return axios.get('/api/development/ranking')
// }

// // 获取发展积分
// export function getDevelopmentPoints() {
//   return axios.get('/api/development/points')
// }

// // 兑换发展积分
// export function redeemDevelopmentPoints(rewardId) {
//   return axios.post(`/api/development/points/redeem/${rewardId}`)
// }
