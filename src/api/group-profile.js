import axios from 'axios'

/**
 * 获取群体概览统计数据
 * 统计全部学院的在读学生和在职教师数据，包含分布信息
 * 
 * 返回数据结构：
 * {
 *   teacherDistribution: {
 *     totalTeachers: number,              // 导师总数
 *     professorCount: number,             // 教授数量
 *     associateProfessorCount: number,    // 副教授数量
 *     lecturerCount: number,              // 讲师数量
 *     doctoralSupervisorCount: number,    // 博导数量
 *     masterSupervisorCount: number,      // 硕导数量
 *     professorDoctoral: number,          // 教授-博导数量
 *     professorMaster: number,            // 教授-硕导数量
 *     associateProfessorDoctoral: number, // 副教授-博导数量
 *     associateProfessorMaster: number,   // 副教授-硕导数量
 *     lecturerDoctoral: number,           // 讲师-博导数量
 *     lecturerMaster: number              // 讲师-硕导数量
 *   },
 *   studentDistribution: {
 *     totalStudents: number,              // 学生总数
 *     doctoralCount: number,              // 博士生数量
 *     masterCount: number,                // 硕士生数量
 *     academicCount: number,              // 学术型学生总数
 *     professionalCount: number,          // 专业型学生总数
 *     otherCount: number,                 // 其他类型学生总数
 *     academicDoctoral: number,           // 学术型博士数量
 *     professionalDoctoral: number,       // 专业型博士数量
 *     otherDoctoral: number,              // 其他博士数量
 *     academicMaster: number,             // 学术型硕士数量
 *     professionalMaster: number,         // 专业型硕士数量
 *     otherMaster: number                 // 其他硕士数量
 *   },
 *   teacherCollegeDistribution: Array,    // 导师学院分布
 *   studentCollegeDistribution: Array     // 学生学院分布
 * }
 */
export const getGroupOverviewStats = () => {
  return axios.get('/api/group-profile/overview-stats')
}

/**
 * 获取群体创新成果概览论文数据
 * @param {Object} params - 查询参数
 * @param {string} params.college - 学院筛选
 * @param {string} params.discipline - 学科筛选
 * @param {string} params.team - 团队筛选
 * @param {string[]} params.teacherIds - 导师ID列表
 * @param {string} params.timeMode - 时间模式（year/month）
 * @param {string[]} params.dateRange - 时间范围
 */
export const getGroupAchievementPaperData = (params = {}) => {
  // 确保数组参数被正确传递
  const axiosParams = new URLSearchParams()
  
  console.log('API调用原始参数:', params)
  
  for (const [key, value] of Object.entries(params)) {
    if (Array.isArray(value)) {
      // 数组参数使用[]后缀
      value.forEach(item => {
        axiosParams.append(`${key}[]`, item)
      })
    } else if (value !== null && value !== undefined) {
      // 非数组参数直接添加
      axiosParams.append(key, value)
    }
  }
  
  const url = `/api/group-profile/achievement/papers?${axiosParams.toString()}`
  console.log('API调用最终URL:', url)
  
  return axios.get(url)
}

/**
 * 获取群体创新成果概览项目数据
 * @param {Object} params - 查询参数
 * @param {string} params.college - 学院筛选
 * @param {string} params.discipline - 学科筛选
 * @param {string} params.team - 团队筛选
 * @param {string[]} params.teacherIds - 导师ID列表
 * @param {string} params.timeMode - 时间模式（year/month）
 * @param {string[]} params.dateRange - 时间范围
 */
export const getGroupAchievementProjectData = (params = {}) => {
  // 确保数组参数被正确传递
  const axiosParams = new URLSearchParams()
  
  for (const [key, value] of Object.entries(params)) {
    if (Array.isArray(value)) {
      // 数组参数使用[]后缀
      value.forEach(item => {
        axiosParams.append(`${key}[]`, item)
      })
    } else if (value !== null && value !== undefined) {
      // 非数组参数直接添加
      axiosParams.append(key, value)
    }
  }
  
  return axios.get(`/api/group-profile/achievement/projects?${axiosParams.toString()}`)
}

/**
 * 获取群体创新成果概览专利数据
 * @param {Object} params - 查询参数
 * @param {string} params.college - 学院筛选
 * @param {string} params.discipline - 学科筛选
 * @param {string} params.team - 团队筛选
 * @param {string[]} params.teacherIds - 导师ID列表
 * @param {string} params.timeMode - 时间模式（year/month）
 * @param {string[]} params.dateRange - 时间范围
 */
export const getGroupAchievementPatentData = (params = {}) => {
  // 确保数组参数被正确传递
  const axiosParams = new URLSearchParams()
  
  for (const [key, value] of Object.entries(params)) {
    if (Array.isArray(value)) {
      // 数组参数使用[]后缀
      value.forEach(item => {
        axiosParams.append(`${key}[]`, item)
      })
    } else if (value !== null && value !== undefined) {
      // 非数组参数直接添加
      axiosParams.append(key, value)
    }
  }
  
  return axios.get(`/api/group-profile/achievement/patents?${axiosParams.toString()}`)
}

/**
 * 获取群体创新成果概览竞赛数据
 * @param {Object} params - 查询参数
 * @param {string} params.college - 学院筛选
 * @param {string} params.discipline - 学科筛选
 * @param {string} params.team - 团队筛选
 * @param {string[]} params.teacherIds - 导师ID列表
 * @param {string} params.timeMode - 时间模式（year/month）
 * @param {string[]} params.dateRange - 时间范围
 */
export const getGroupAchievementCompetitionData = (params = {}) => {
  // 确保数组参数被正确传递
  const axiosParams = new URLSearchParams()
  
  for (const [key, value] of Object.entries(params)) {
    if (Array.isArray(value)) {
      // 数组参数使用[]后缀
      value.forEach(item => {
        axiosParams.append(`${key}[]`, item)
      })
    } else if (value !== null && value !== undefined) {
      // 非数组参数直接添加
      axiosParams.append(key, value)
    }
  }
  
  return axios.get(`/api/group-profile/achievement/competitions?${axiosParams.toString()}`)
}

/**
 * 获取群体创新成果概览标准数据 - 已注释
 * @param {Object} params - 查询参数
 * @param {string} params.college - 学院筛选
 * @param {string} params.discipline - 学科筛选
 * @param {string} params.team - 团队筛选
 * @param {string[]} params.teacherIds - 导师ID列表
 * @param {string} params.timeMode - 时间模式（year/month）
 * @param {string[]} params.dateRange - 时间范围
 */
// export const getGroupAchievementStandardData = (params = {}) => {
//   return axios.get('/api/group-profile/achievement/standards', { params })
// }

/**
 * 获取群体重大成果数据
 * @param {Object} params - 查询参数
 * @param {string} params.college - 学院筛选
 * @param {string} params.discipline - 学科筛选
 * @param {string} params.team - 团队筛选
 * @param {string[]} params.teacherIds - 导师ID列表
 * @param {string} params.timeMode - 时间模式（year/month）
 * @param {string[]} params.dateRange - 时间范围
 */
export const getGroupMajorAchievements = (params = {}) => {
  return axios.get('/api/group-profile/achievement/major-achievements', { params })
}

/**
 * 获取群体创新成果筛选选项数据
 * @param {Object} params - 查询参数
 */
export const getGroupAchievementFilterOptions = (params = {}) => {
  return axios.get('/api/group-profile/achievement/filter-options', { params })
}

/**
 * 获取导师分数排序数据
 * @param {Object} params - 查询参数
 * @param {string} params.college - 学院筛选
 * @param {string} params.discipline - 学科筛选
 * @param {string} params.team - 团队筛选
 * @param {string} params.teacherName - 导师姓名筛选
 * @param {string} params.timeRange - 时间范围筛选
 * @param {number} params.page - 页码
 * @param {number} params.pageSize - 每页数量
 * @param {string} params.sortBy - 排序字段（comprehensiveScore/researchScore/teachingScore）
 * @param {string} params.sortOrder - 排序方式（asc/desc）
 */
export const getTeacherScoreRanking = (params = {}) => {
  return axios.get('/api/group-profile/teacher-score-ranking', { params })
}

/**
 * 获取导师分数排序筛选选项
 */
export const getTeacherRankingFilterOptions = () => {
  return axios.get('/api/group-profile/teacher-ranking-filter-options')
}

/**
 * 获取导师合作网络基础数据
 * @param {Object} params - 查询参数
 */
export const getNetworkBaseData = (params = {}) => {
  return axios.get('/api/group-profile/network/base-data', { params })
}

/**
 * 获取导师合作关系数据
 * @param {Object} params - 查询参数
 * @param {string} params.college - 学院筛选
 * @param {string} params.discipline - 学科筛选
 * @param {string} params.team - 团队筛选
 * @param {string} params.teacherId - 导师ID筛选
 * @param {string} params.cooperationType - 合作类型（all/paper/patent/project）
 * @param {string[]} params.dateRange - 时间范围
 */
export const getNetworkCooperationData = (params = {}) => {
  return axios.get('/api/group-profile/network/cooperation-data', { params })
} 