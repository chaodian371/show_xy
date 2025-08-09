// import Mock from 'mockjs'

// const Random = Mock.Random

// // 生成固定的综合能力指数，确保不同位置显示一致
// const powerScore = Random.integer(80, 95)
// const powerScoreStr = powerScore.toString()

// // 用户基本信息
// const userInfo = {
//   name: '张同学',
//   level: '硕士二年级',
//   major: '计算机科学与技术',
//   studentId: '2021' + Random.string('number', 6),
//   tutor: '李教授',
//   powerScore: powerScore,
//   rank: '前' + Random.integer(5, 15) + '%'
// }

// // 六维能力评估数据
// const sixPowersData = {
//   studentValues: [
//     Random.integer(75, 90), // 硬实力
//     Random.integer(70, 85), // 转化力
//     Random.integer(80, 95), // 软实力
//     Random.integer(65, 80), // 发展力
//     Random.integer(70, 85), // 平衡力
//     Random.integer(80, 95)  // 模范力
//   ],
//   avgValues: [
//     Random.integer(60, 75), // 硬实力
//     Random.integer(55, 70), // 转化力
//     Random.integer(60, 75), // 软实力
//     Random.integer(50, 65), // 发展力
//     Random.integer(60, 75), // 平衡力
//     Random.integer(65, 80)  // 模范力
//   ]
// }

// // 详细能力数据
// const detailedPowers = [
//   {
//     name: '硬实力',
//     score: sixPowersData.studentValues[0],
//     color: '#6236FF',
//     className: 'hard-power',
//     metrics: [
//       { label: '国家级项目主持数', value: Random.integer(2, 5) + '项', progress: Random.integer(65, 85) },
//       { label: '论文分区加权指数', value: Random.float(2.0, 3.5, 1, 1).toString(), progress: Random.integer(60, 80) },
//       { label: '被引频次', value: Random.integer(80, 150) + '次' },
//       { label: '期刊等级', value: '一区×' + Random.integer(1, 3) }
//     ]
//   },
//   {
//     name: '转化力',
//     score: sixPowersData.studentValues[1],
//     color: '#FF9A00',
//     className: 'transform-power',
//     metrics: [
//       { 
//         label: '专利转化成功率', 
//         value: '高', 
//         segments: [
//           { label: '技术研发率', value: Random.integer(65, 80) + '%', width: 45, color: '#FF6B6B' },
//           { label: '市场应用率', value: Random.integer(60, 75) + '%', width: 55, color: '#FFDD55' }
//         ]
//       },
//       { label: '竞赛成果转化', value: '国家级×' + Random.integer(1, 3) },
//       { label: '标准制定参与', value: '行业标准' + Random.integer(1, 2) + '项' }
//     ]
//   },
//   {
//     name: '软实力',
//     score: sixPowersData.studentValues[2],
//     color: '#3C95FF',
//     className: 'soft-power',
//     metrics: [
//       { label: '领导力指数', value: Random.integer(100, 130).toString(), progress: Random.integer(80, 95) },
//       { label: '任职评长 (2年) × 组织规模 (' + Random.integer(30, 60) + '人) × 影响力系数 (1.2)', value: '' },
//       { label: '志愿服务贡献度', value: Random.integer(120, 180) + '小时', progress: Random.integer(70, 85) },
//       { label: '活动响应力', value: '校级×' + Random.integer(3, 7), progress: Random.integer(85, 95) }
//     ]
//   },
//   {
//     name: '发展力',
//     score: sixPowersData.studentValues[3],
//     color: '#4CD263',
//     className: 'development-power',
//     metrics: [
//       { label: '简历匹配度', value: Random.integer(80, 90) + '%', progress: Random.integer(80, 90) },
//       { label: '行业趋势适配度', value: '中高' },
//       { label: '校友能力差距', value: '+' + Random.integer(10, 20) + '%', progress: Random.integer(60, 75) }
//     ]
//   },
//   {
//     name: '平衡力',
//     score: sixPowersData.studentValues[4],
//     color: '#909399',
//     className: 'balance-power',
//     metrics: [
//       { label: '心理韧性评分', value: '良好', progress: Random.integer(75, 85) },
//       { label: '休闲软实力', value: Random.integer(80, 90) + '/100', progress: Random.integer(80, 90) },
//       { label: '课外活动丰富度', value: Random.integer(4, 8) + '类', progress: Random.integer(55, 70) }
//     ]
//   },
//   {
//     name: '模范力',
//     score: sixPowersData.studentValues[5],
//     color: '#9C27B0',
//     className: 'model-power',
//     metrics: [
//       { 
//         label: '荣誉加权', 
//         value: '',
//         segments: [
//           { label: '一等学生', value: '', width: 30, color: '#BA68C8' },
//           { label: '优秀学员', value: '', width: 40, color: '#9575CD' },
//           { label: '一等奖学金', value: '', width: 30, color: '#7E57C2' }
//         ]
//       },
//       { label: '榜样牵引系数', value: Random.float(1.5, 2.0, 1, 1).toString(), progress: Random.integer(85, 95) },
//       { label: '校级以上荣誉', value: Random.integer(4, 7) + '项', progress: Random.integer(80, 90) }
//     ]
//   }
// ]

// const generateChartData = () => {
//   // 从2020年9月开始到2025年6月
//   const startDate = new Date(2020, 8, 1) // 2020.09
//   const endDate = new Date(2025, 5, 1) // 2025.06

//   // 计算月份差，每隔3个月一个数据点
//   const monthsDiff = (endDate.getFullYear() - startDate.getFullYear()) * 12 + (endDate.getMonth() - startDate.getMonth())
//   const timePoints = Math.floor(monthsDiff / 3) + 1 // 每3个月一个点

//   // 生成日期数组
//   const dates = []
//   for (let i = 0; i < timePoints; i++) {
//     const currentDate = new Date(startDate)
//     currentDate.setMonth(startDate.getMonth() + i * 3)
//     dates.push(`${currentDate.getFullYear()}.${String(currentDate.getMonth() + 1).padStart(2, '0')}`)
//   }

//   // 增长轨迹生成函数
//   const generateGrowth = (start, maxEnd) => {
//     const result = []

//     // 找到关键时间点的索引位置
//     const dec2022Index = dates.findIndex(date => date === '2022.12')
//     const mar2023Index = dates.findIndex(date => date === '2023.03')
//     const dec2023Index = dates.findIndex(date => date === '2023.12')
//     const jun2024Index = dates.findIndex(date => date === '2024.06')
//     const dec2024Index = dates.findIndex(date => date === '2024.12')

//     // 关键时间点数组
//     const keyPoints = [dec2022Index, mar2023Index, dec2023Index, jun2024Index, dec2024Index]

//     let value = start

//     for (let i = 0; i < timePoints; i++) {
//       // 允许下降概率约15%
//       const isDecline = Math.random() < 0.15 && i > 2 // 前几个点不下降

//       // 基础变化量
//       let change = isDecline ?
//           -Math.random() * 2 : // 下降幅度控制在0-2之间
//           Math.random() * 2    // 正常增长0-2之间

//       // 关键时间点后有额外增长
//       if (keyPoints.includes(i - 1)) {
//         change = Math.random() * 3 + 1 // 确保关键点后有1-4的增长
//       }

//       // 2023年3月后累积增长效应
//       const currentDate = dates[i].split('.')
//       const currentDateTime = new Date(parseInt(currentDate[0]), parseInt(currentDate[1]) - 1).getTime()
//       const mar2023Time = new Date(2023, 2).getTime()

//       if (mar2023Time <= currentDateTime && !isDecline) {
//         const monthsAfterMar2023 = Math.floor((currentDateTime - mar2023Time) / (30 * 24 * 60 * 60 * 1000))
//         change += (monthsAfterMar2023 / 12) * Math.random() * 0.5
//       }

//       // 应用变化
//       value += change

//       // 控制上下限
//       value = Math.max(value, start - 5)
//       value = Math.min(value, maxEnd)

//       // 添加结果（取整）
//       result.push(Math.round(value))
//     }

//     // 确保整体趋势向上
//     for (let i = 5; i < result.length; i += 5) {
//       if (result[i] < result[i-5]) {
//         result[i] = result[i-5] + 1
//       }
//     }

//     return result
//   }

//   return {
//     dates,
//     researchPower: generateGrowth(62, 95),      // 科研硬实力 45-95
//     transformPower: generateGrowth(58, 95),     // 成果转化力 45-95
//     leadershipPower: generateGrowth(55, 95),    // 团队领导力 45-95
//     avgResearchPower: generateGrowth(55, 80)    // 专业平均科研硬实力 55-80
//   }
// }

// const chartData = generateChartData()

// // 确保里程碑日期与图表日期匹配
// const milestones = [
//   {
//     date: '2021年6月', // 应该匹配 2021.06
//     phaseNumber: '一结束',
//     title: '完成核心课程学习，GPA ' + Random.float(3.5, 4.0, 1, 1) + '/4.0',
//     tags: [
//       { text: '课程优秀', class: 'tag-course' }
//     ]
//   },
//   {
//     date: '2022年5月', // 应该匹配 2022.05
//     phaseNumber: '二',
//     title: '通过博士生资格考试',
//     tags: [
//       { text: '资格认证', class: 'tag-certification' },
//       { text: '科研能入', class: 'tag-research' }
//     ]
//   },
//   {
//     date: '2023年2月', // 应该匹配 2023.02
//     phaseNumber: '三',
//     title: '发表首篇CCF-A类论文（第一作者）',
//     tags: [
//       { text: '顶会论文', class: 'tag-paper' },
//       { text: '学术突破', class: 'tag-breakthrough' }
//     ]
//   },
//   {
//     date: '2023年11月', // 应该匹配 2023.11
//     phaseNumber: '四',
//     title: '研究成果获国家发明专利授权',
//     tags: [
//       { text: '专利申请', class: 'tag-patent' },
//       { text: '技术转化', class: 'tag-transform' }
//     ]
//   },
//   {
//     date: '2025年6月', // 毕业里程碑
//     phaseNumber: '五结束',
//     title: '顺利完成博士论文答辩，获得博士学位',
//     tags: [
//       { text: '学位授予', class: 'tag-degree' },
//       { text: '论文答辩', class: 'tag-defense' },
//       { text: '科研成果', class: 'tag-achievement' }
//     ]
//   }
// ]

// console.log('Milestones dates:', milestones.map(m => m.date))

// // Mock API接口
// Mock.mock('/api/dashboard/user-info', 'get', userInfo)
// Mock.mock('/api/dashboard/six-powers-radar', 'get', sixPowersData)
// Mock.mock('/api/dashboard/detailed-powers', 'get', detailedPowers)
// Mock.mock('/api/dashboard/growth-chart', 'get', chartData)
// Mock.mock('/api/dashboard/milestones', 'get', milestones)

// export default {
//   userInfo,
//   sixPowersData,
//   detailedPowers,
//   chartData,
//   milestones
// } 

import Mock from 'mockjs'

const Random = Mock.Random

// 生成固定的综合能力指数，确保不同位置显示一致
const powerScore = Random.integer(80, 95)
const powerScoreStr = powerScore.toString()

// 用户基本信息
const userInfo = {
  name: '张同学',
  level: '硕士二年级',
  major: '计算机科学与技术',
  studentId: '2021' + Random.string('number', 6),
  tutor: '李教授',
  powerScore: powerScore,
  rank: '前' + Random.integer(5, 15) + '%'
}

// 六维能力评估数据
const sixPowersData = {
  studentValues: [
    Random.integer(75, 90), // 硬实力
    Random.integer(70, 85), // 转化力
    Random.integer(80, 95), // 软实力
    Random.integer(65, 80), // 发展力
    Random.integer(70, 85), // 平衡力
    Random.integer(80, 95)  // 模范力
  ],
  avgValues: [
    Random.integer(60, 75), // 硬实力
    Random.integer(55, 70), // 转化力
    Random.integer(60, 75), // 软实力
    Random.integer(50, 65), // 发展力
    Random.integer(60, 75), // 平衡力
    Random.integer(65, 80)  // 模范力
  ]
}

// 详细能力数据
const detailedPowers = [
  {
    name: '硬实力',
    score: sixPowersData.studentValues[0],
    color: '#6236FF',
    className: 'hard-power',
    metrics: [
      { label: '国家级项目主持数', value: Random.integer(2, 5) + '项', progress: Random.integer(65, 85) },
      { label: '论文分区加权指数', value: Random.float(2.0, 3.5, 1, 1).toString(), progress: Random.integer(60, 80) },
      { label: '被引频次', value: Random.integer(80, 150) + '次' },
      { label: '期刊等级', value: '一区×' + Random.integer(1, 3) }
    ]
  },
  {
    name: '转化力',
    score: sixPowersData.studentValues[1],
    color: '#FF9A00',
    className: 'transform-power',
    metrics: [
      { 
        label: '专利转化成功率', 
        value: '高', 
        segments: [
          { label: '技术研发率', value: Random.integer(65, 80) + '%', width: 45, color: '#FF6B6B' },
          { label: '市场应用率', value: Random.integer(60, 75) + '%', width: 55, color: '#FFDD55' }
        ]
      },
      { label: '竞赛成果转化', value: '国家级×' + Random.integer(1, 3) },
      { label: '标准制定参与', value: '行业标准' + Random.integer(1, 2) + '项' }
    ]
  },
  {
    name: '软实力',
    score: sixPowersData.studentValues[2],
    color: '#3C95FF',
    className: 'soft-power',
    metrics: [
      { label: '领导力指数', value: Random.integer(100, 130).toString(), progress: Random.integer(80, 95) },
      { label: '任职评长 (2年) × 组织规模 (' + Random.integer(30, 60) + '人) × 影响力系数 (1.2)', value: '' },
      { label: '志愿服务贡献度', value: Random.integer(120, 180) + '小时', progress: Random.integer(70, 85) },
      { label: '活动响应力', value: '校级×' + Random.integer(3, 7), progress: Random.integer(85, 95) }
    ]
  },
  {
    name: '发展力',
    score: sixPowersData.studentValues[3],
    color: '#4CD263',
    className: 'development-power',
    metrics: [
      { label: '简历匹配度', value: Random.integer(80, 90) + '%', progress: Random.integer(80, 90) },
      { label: '行业趋势适配度', value: '中高' },
      { label: '校友能力差距', value: '+' + Random.integer(10, 20) + '%', progress: Random.integer(60, 75) }
    ]
  },
  {
    name: '平衡力',
    score: sixPowersData.studentValues[4],
    color: '#909399',
    className: 'balance-power',
    metrics: [
      { label: '心理韧性评分', value: '良好', progress: Random.integer(75, 85) },
      { label: '休闲软实力', value: Random.integer(80, 90) + '/100', progress: Random.integer(80, 90) },
      { label: '课外活动丰富度', value: Random.integer(4, 8) + '类', progress: Random.integer(55, 70) }
    ]
  },
  {
    name: '模范力',
    score: sixPowersData.studentValues[5],
    color: '#9C27B0',
    className: 'model-power',
    metrics: [
      { 
        label: '荣誉加权', 
        value: '',
        segments: [
          { label: '一等学生', value: '', width: 30, color: '#BA68C8' },
          { label: '优秀学员', value: '', width: 40, color: '#9575CD' },
          { label: '一等奖学金', value: '', width: 30, color: '#7E57C2' }
        ]
      },
      { label: '榜样牵引系数', value: Random.float(1.5, 2.0, 1, 1).toString(), progress: Random.integer(85, 95) },
      { label: '校级以上荣誉', value: Random.integer(4, 7) + '项', progress: Random.integer(80, 90) }
    ]
  }
]

const generateChartData = () => {
  // 从2020年9月开始到2025年6月
  const startDate = new Date(2020, 8, 1) // 2020.09
  const endDate = new Date(2025, 5, 1) // 2025.06

  // 计算月份差，每隔3个月一个数据点
  const monthsDiff = (endDate.getFullYear() - startDate.getFullYear()) * 12 + (endDate.getMonth() - startDate.getMonth())
  const timePoints = Math.floor(monthsDiff / 3) + 1 // 每3个月一个点

  // 生成日期数组
  const dates = []
  for (let i = 0; i < timePoints; i++) {
    const currentDate = new Date(startDate)
    currentDate.setMonth(startDate.getMonth() + i * 3)
    dates.push(`${currentDate.getFullYear()}.${String(currentDate.getMonth() + 1).padStart(2, '0')}`)
  }

  // 增长轨迹生成函数
  const generateGrowth = (start, maxEnd) => {
    const result = []

    // 找到关键时间点的索引位置
    const dec2022Index = dates.findIndex(date => date === '2022.12')
    const mar2023Index = dates.findIndex(date => date === '2023.03')
    const dec2023Index = dates.findIndex(date => date === '2023.12')
    const jun2024Index = dates.findIndex(date => date === '2024.06')
    const dec2024Index = dates.findIndex(date => date === '2024.12')

    // 关键时间点数组
    const keyPoints = [dec2022Index, mar2023Index, dec2023Index, jun2024Index, dec2024Index]

    let value = start

    for (let i = 0; i < timePoints; i++) {
      // 允许下降概率约15%
      const isDecline = Math.random() < 0.15 && i > 2 // 前几个点不下降

      // 基础变化量
      let change = isDecline ?
          -Math.random() * 2 : // 下降幅度控制在0-2之间
          Math.random() * 2    // 正常增长0-2之间

      // 关键时间点后有额外增长
      if (keyPoints.includes(i - 1)) {
        change = Math.random() * 3 + 1 // 确保关键点后有1-4的增长
      }

      // 2023年3月后累积增长效应
      const currentDate = dates[i].split('.')
      const currentDateTime = new Date(parseInt(currentDate[0]), parseInt(currentDate[1]) - 1).getTime()
      const mar2023Time = new Date(2023, 2).getTime()

      if (mar2023Time <= currentDateTime && !isDecline) {
        const monthsAfterMar2023 = Math.floor((currentDateTime - mar2023Time) / (30 * 24 * 60 * 60 * 1000))
        change += (monthsAfterMar2023 / 12) * Math.random() * 0.5
      }

      // 应用变化
      value += change

      // 控制上下限
      value = Math.max(value, start - 5)
      value = Math.min(value, maxEnd)

      // 添加结果（取整）
      result.push(Math.round(value))
    }

    // 确保整体趋势向上
    for (let i = 5; i < result.length; i += 5) {
      if (result[i] < result[i-5]) {
        result[i] = result[i-5] + 1
      }
    }

    return result
  }

  return {
    dates,
    researchPower: generateGrowth(62, 95),      // 科研硬实力 45-95
    transformPower: generateGrowth(58, 95),     // 成果转化力 45-95
    leadershipPower: generateGrowth(55, 95),    // 团队领导力 45-95
    avgResearchPower: generateGrowth(55, 80)    // 专业平均科研硬实力 55-80
  }
}

const chartData = generateChartData()

// 确保里程碑日期与图表日期匹配
const milestones = [
  {
    date: '2021年6月', // 应该匹配 2021.06
    phaseNumber: '一结束',
    title: '完成核心课程学习，GPA ' + Random.float(3.5, 4.0, 1, 1) + '/4.0',
    tags: [
      { text: '课程优秀', class: 'tag-course' }
    ]
  },
  {
    date: '2022年5月', // 应该匹配 2022.05
    phaseNumber: '二',
    title: '通过博士生资格考试',
    tags: [
      { text: '资格认证', class: 'tag-certification' },
      { text: '科研能入', class: 'tag-research' }
    ]
  },
  {
    date: '2023年2月', // 应该匹配 2023.02
    phaseNumber: '三',
    title: '发表首篇CCF-A类论文（第一作者）',
    tags: [
      { text: '顶会论文', class: 'tag-paper' },
      { text: '学术突破', class: 'tag-breakthrough' }
    ]
  },
  {
    date: '2023年11月', // 应该匹配 2023.11
    phaseNumber: '四',
    title: '研究成果获国家发明专利授权',
    tags: [
      { text: '专利申请', class: 'tag-patent' },
      { text: '技术转化', class: 'tag-transform' }
    ]
  },
  {
    date: '2025年6月', // 毕业里程碑
    phaseNumber: '五结束',
    title: '顺利完成博士论文答辩，获得博士学位',
    tags: [
      { text: '学位授予', class: 'tag-degree' },
      { text: '论文答辩', class: 'tag-defense' },
      { text: '科研成果', class: 'tag-achievement' }
    ]
  }
]

console.log('Milestones dates:', milestones.map(m => m.date))

// Mock API接口
Mock.mock('/api/dashboard/user-info', 'get', userInfo)
Mock.mock('/api/dashboard/six-powers-radar', 'get', sixPowersData)
Mock.mock('/api/dashboard/detailed-powers', 'get', detailedPowers)
Mock.mock('/api/dashboard/growth-chart', 'get', chartData)
Mock.mock('/api/dashboard/milestones', 'get', milestones)

// 心理健康助手专用mock接口
Mock.mock('/api/mental-health/overview', 'get', () => {
  // sessionStorage 缓存，保证同一次会话数据不变
  let cache = null
  try {
    cache = window && window.sessionStorage && window.sessionStorage.getItem('mentalHealthOverviewMock')
  } catch (e) {}
  if (cache) {
    return JSON.parse(cache)
  }

  // 生成基础数据
  const libraryVisits = Random.integer(0, 20)
  const onlineStudyHours = Random.float(0, 24, 1, 1)
  const forumCount = Random.integer(0, 20)

  // riskScore 计算方式与前端一致
  const calcRiskScore = (lib, study, forum) => {
    let score = 100 - (lib * 2 + Number(study) * 2 + forum * 2)
    if (score < 0) score = 0
    if (score > 100) score = 100
    return Math.round(score)
  }

  // 生成前11个分数
  const trendScores = []
  for (let i = 0; i < 11; i++) {
    // 随机生成参数
    const lib = Random.integer(0, 20)
    const study = Random.float(0, 24, 1, 1)
    const forum = Random.integer(0, 20)
    trendScores.push(calcRiskScore(lib, study, forum))
  }
  // 最后一个分数与本次 riskScore 一致
  const lastScore = calcRiskScore(libraryVisits, onlineStudyHours, forumCount)
  trendScores.push(lastScore)

  const data = {
    libraryVisits,
    onlineStudyHours,
    forumCount,
    trendScores
  }
  try {
    window && window.sessionStorage && window.sessionStorage.setItem('mentalHealthOverviewMock', JSON.stringify(data))
  } catch (e) {}
  return data
})

export default {
  userInfo,
  sixPowersData,
  detailedPowers,
  chartData,
  milestones
} 