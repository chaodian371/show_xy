import Mock from 'mockjs'

const Random = Mock.Random

// 六力分析数据
const generateSixPowersData = () => {
  // 每次调用时生成新的综合能力指数
  const overallScore = Random.integer(65, 92)
  const powers = [
    { name: '硬实力', score: Random.integer(60, 85), color: '#f56c6c' },
    { name: '软实力', score: Random.integer(75, 90), color: '#409eff' },
    { name: '转化力', score: Random.integer(65, 80), color: '#e6a23c' },
    { name: '平衡力', score: Random.integer(80, 95), color: '#67c23a' },
    { name: '发展力', score: Random.integer(70, 85), color: '#909399' },
    { name: '模范力', score: Random.integer(70, 85), color: '#909399' }
  ]
  
  // 按分数排序，前2个为优势能力，后3个为需要提升
  powers.sort((a, b) => b.score - a.score)
  
  // 根据综合评分确定整体水平
  let overallLevel = ''
  let overallLevelClass = ''
  let description = ''
  
  if (overallScore >= 85) {
    overallLevel = '优秀'
    overallLevelClass = 'excellent'
    description = '您的六力表现非常出色，继续保持并在优势领域深入发展'
  } else if (overallScore >= 75) {
    overallLevel = '良好'
    overallLevelClass = 'good'
    description = '基于您的六力表现，建议重点关注转化力和硬实力的提升'
  } else if (overallScore >= 65) {
    overallLevel = '一般'
    overallLevelClass = 'average'
    description = '您的整体水平有待提升，建议重点加强薄弱环节的能力培养'
  } else {
    overallLevel = '需要提升'
    overallLevelClass = 'poor'
    description = '建议制定详细的能力提升计划，循序渐进地改善各项能力'
  }
  
  return {
    overallScore: overallScore,
    overallLevel: overallLevel,
    overallLevelClass: overallLevelClass,
    description: description,
    advantagePowers: powers.slice(0, 2),
    improvementPowers: powers.slice(2, 5)
  }
}

// 生成日历事件数据
const generateCalendarEvents = () => {
  const events = {}
  const eventTypes = ['academic', 'conference', 'internship', 'deadline', 'meeting', 'review', 'documentation', 'testing']
  const priorities = ['low', 'medium', 'high', 'critical']
  
  // 获取当前日期
  const now = new Date()
  const currentYear = now.getFullYear()
  const currentMonth = now.getMonth()
  
  // 定义四个月的范围：上一个月、本月、下一个月、下下月
  const months = [
    { year: currentYear, month: currentMonth - 1 }, // 上一个月
    { year: currentYear, month: currentMonth },     // 本月
    { year: currentYear, month: currentMonth + 1 }, // 下一个月
    { year: currentYear, month: currentMonth + 2 }  // 下下月
  ]
  
  // 为每个月生成事件
  months.forEach(({ year, month }) => {
    // 获取该月的天数
    const daysInMonth = new Date(year, month + 1, 0).getDate()
    
    // 为该月生成5-15个事件
    const eventCount = Random.integer(5, 15)
    
    for (let i = 0; i < eventCount; i++) {
      // 随机选择该月的一天
      const day = Random.integer(1, daysInMonth)
      // 使用本地时间创建日期字符串，避免时区问题
      const monthStr = (month + 1).toString().padStart(2, '0')
      const dayStr = day.toString().padStart(2, '0')
      const dateStr = `${year}-${monthStr}-${dayStr}`
      
      // 为这一天生成1-3个事件
      const eventsForDay = Random.integer(1, 3)
      
      for (let j = 0; j < eventsForDay; j++) {
        const eventKey = j === 0 ? dateStr : `${dateStr}-${j + 1}`
        
        // 根据月份调整事件类型和完成状态
        let completed = false
        if (month < currentMonth) {
          // 上个月的事件，80%概率已完成
          completed = Random.boolean(0.8)
        } else if (month === currentMonth) {
          // 本月的事件，30%概率已完成
          completed = Random.boolean(0.3)
        } else {
          // 未来月份的事件，0%概率已完成
          completed = false
        }
        
        events[eventKey] = {
          id: Random.id(), // 添加唯一ID
          title: Random.pick([
            '论文修改开始', 'CVPR DDL', '论文修改完成', '投稿准备开始', '团队会议',
            '代码审查', '文档更新', '测试用例', '项目讨论', '投稿准备完成',
            '暑期实习开始', '学术会议', '新学期开始', '开题报告', '项目答辩',
            '技术分享', '代码重构', '性能优化', '安全审计', '用户测试',
            '项目评审', '技术分享会', '代码提交', '文档编写', '测试执行',
            '需求分析', '设计评审', '代码合并', '部署上线', '性能测试',
            '安全扫描', '用户验收', '项目总结', '经验分享', '技术培训'
          ]),
          type: Random.pick(eventTypes),
          priority: Random.pick(priorities),
          description: Random.sentence(10, 20),
          completed: completed,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        }
      }
    }
  })
  
  return events
}

// 生成资源推荐数据
const generateResourcesData = () => {
  const competitionResources = []
  const courseResources = []
  const internshipResources = []
  
  // 竞赛资源
  for (let i = 0; i < Random.integer(3, 6); i++) {
    competitionResources.push({
      id: i + 1,
      title: Random.pick([
        '华为开发者竞赛', 'ACM程序设计竞赛', '数学建模竞赛', '蓝桥杯竞赛',
        '互联网+创新创业大赛', '挑战杯竞赛', '数学竞赛', '物理竞赛'
      ]),
      description: `截止日期: D${Random.integer(15, 60)} | 适合提升${Random.pick(['软实力', '硬实力', '转化力', '平衡力'])}和${Random.pick(['执行力', '逻辑思维', '分析能力', '创新能力'])}`,
      matchRate: Random.integer(75, 95),
      tags: [
        Random.pick(['软实力', '硬实力', '转化力', '平衡力']),
        Random.pick(['执行力', '逻辑思维', '分析能力', '创新能力'])
      ],
      deadline: Random.date('yyyy-MM-dd'),
      detailUrl: 'https://webvpn.bupt.edu.cn/http/77726476706e69737468656265737421fdee0f9e32207c1e7b0c9ce29b5b/xnxw_content.jsp?urltype=news.NewsContentUrl&wbtreeid=2161&wbnewsid=128896',
      type: 'competition'
    })
  }
  
  // 课程资源
  for (let i = 0; i < Random.integer(3, 6); i++) {
    courseResources.push({
      id: i + 100,
      title: Random.pick([
        '论文写作急救包课程', '机器学习实战课程', '项目管理认证课程',
        '数据结构与算法', '深度学习基础', '软件工程实践', '数据库设计',
        '前端开发实战', '后端架构设计', '移动应用开发'
      ]),
      description: `在线课程 | 适合提升${Random.pick(['学习力', '硬实力', '转化力', '软实力'])}和${Random.pick(['抗压力', '逻辑思维', '分析能力', '沟通能力'])}`,
      matchRate: Random.integer(70, 90),
      tags: [
        Random.pick(['学习力', '硬实力', '转化力', '软实力']),
        Random.pick(['抗压力', '逻辑思维', '分析能力', '沟通能力'])
      ],
      duration: `${Random.integer(4, 16)}周`,
      detailUrl: 'https://webvpn.bupt.edu.cn/http/77726476706e69737468656265737421fdee0f9e32207c1e7b0c9ce29b5b/xnxw_content.jsp?urltype=news.NewsContentUrl&wbtreeid=2161&wbnewsid=128896',
      type: 'course'
    })
  }
  
  // 实习资源
  for (let i = 0; i < Random.integer(3, 6); i++) {
    internshipResources.push({
      id: i + 200,
      title: Random.pick([
        '字节跳动算法实习', '腾讯产品经理实习', '阿里巴巴技术实习',
        '百度AI实习', '美团后端实习', '京东前端实习', '网易游戏实习',
        '小米硬件实习', '华为软件实习', '滴滴数据实习'
      ]),
      description: `暑期实习 | 适合提升${Random.pick(['硬实力', '软实力', '转化力', '平衡力'])}和${Random.pick(['技术能力', '沟通能力', '项目管理', '团队协作'])}`,
      matchRate: Random.integer(80, 95),
      tags: [
        Random.pick(['硬实力', '软实力', '转化力', '平衡力']),
        Random.pick(['技术能力', '沟通能力', '项目管理', '团队协作'])
      ],
      duration: `${Random.integer(2, 4)}个月`,
      detailUrl: 'https://webvpn.bupt.edu.cn/http/77726476706e69737468656265737421fdee0f9e32207c1e7b0c9ce29b5b/xnxw_content.jsp?urltype=news.NewsContentUrl&wbtreeid=2161&wbnewsid=128896',
      type: 'internship'
    })
  }
  
  return {
    competition: competitionResources,
    course: courseResources,
    internship: internshipResources
  }
}

// 生成就业案例数据
const generateEmploymentCases = () => {
  const cases = []
  const companies = ['字节跳动', '腾讯', '阿里巴巴', '百度', '美团', '京东', '网易', '小米', '华为', '滴滴']
  const positions = ['算法工程师', '产品经理', '前端工程师', '后端工程师', '数据科学家', '测试工程师', '运维工程师', 'UI设计师']
  const graduationYears = ['2024', '2023', '2022']
  
  for (let i = 0; i < Random.integer(8, 12); i++) {
    const overallScore = Random.integer(65, 92)
    const powers = [
      { name: '硬实力', score: Random.integer(65, 85) },
      { name: '软实力', score: Random.integer(65, 85) },
      { name: '转化力', score: Random.integer(65, 85) },
      { name: '平衡力', score: Random.integer(65, 85) },
      { name: '发展力', score: Random.integer(65, 85) },
      { name: '模范力', score: Random.integer(65, 85) }
    ]
    
    cases.push({
      gender: Random.pick(['学长A', '学姐B', '学长C', '学姐D', '学长E', '学姐F', '学长G', '学姐H', '学长I', '学姐J']),
      overallScore: overallScore,
      graduationYear: Random.pick(graduationYears),
      position: Random.pick(positions),
      salary: `年薪${Random.integer(180, 350)}k`,
      sixPowersMatch: powers.map(p => `${p.name}${p.score}`).join(' | '),
      employment: Random.pick(companies),
      path: Random.pick([
        'LeetCode刷题 → 实习转正 → 校招offer',
        'SCI论文发表 → 学术会议 → 教职申请',
        '金融竞赛 → 银行实习 → 校招offer',
        '产品实习 → 校园大使 → 校招offer',
        '数据竞赛 → 实习转正 → 校招offer',
        '前端竞赛 → 实习转正 → 校招offer',
        '后端竞赛 → 实习转正 → 校招offer',
        '测试竞赛 → 实习转正 → 校招offer'
      ]),
      tags: [
        Random.pick(['算法', '机器学习', '实习经验']),
        Random.pick(['学术研究', '论文写作', '教学能力']),
        Random.pick(['金融科技', '数据分析', '银行实习'])
      ],
      powers: powers
    })
  }
  
  return cases
}



// 生成完整的案例详情数据（模拟后端数据库查询）
const generateCaseDetail = (caseId) => {
  // 模拟数据库中的案例基础信息
  const caseBaseInfo = {
    1: { studentId: 'STU001', studentName: '学姐A', gender: '女', graduationYear: 2022, major: '计算机科学与技术' },
    2: { studentId: 'STU002', studentName: '学姐B', gender: '女', graduationYear: 2021, major: '软件工程' },
    3: { studentId: 'STU003', studentName: '学长C', gender: '男', graduationYear: 2023, major: '人工智能' },
    4: { studentId: 'STU004', studentName: '学长D', gender: '男', graduationYear: 2020, major: '数据科学' },
    5: { studentId: 'STU005', studentName: '学长E', gender: '男', graduationYear: 2022, major: '网络工程' },
    6: { studentId: 'STU006', studentName: '学姐F', gender: '女', graduationYear: 2021, major: '信息管理' }
  }
  
  const baseInfo = caseBaseInfo[caseId] || { studentId: 'UNKNOWN', studentName: '未知学生', gender: '未知', graduationYear: 2022, major: '未知专业' }
  
  // 生成就业信息
  const employmentOptions = [
    { company: '腾讯', position: '产品经理', salary: '25k-35k' },
    { company: '阿里巴巴', position: '数据分析师', salary: '22k-32k' },
    { company: '字节跳动', position: '算法工程师', salary: '28k-40k' },
    { company: '美团', position: '技术专家', salary: '30k-45k' },
    { company: '百度', position: '高级工程师', salary: '24k-35k' },
    { company: '京东', position: '运营总监', salary: '26k-38k' },
    { company: '网易', position: '前端工程师', salary: '20k-30k' },
    { company: '小米', position: '产品运营', salary: '18k-28k' }
  ]
  
  const employment = employmentOptions[Math.floor(Math.random() * employmentOptions.length)]
  
  // 生成综合评分
  const overallScore = Math.floor(Math.random() * 20) + 80 // 80-99分
  
  // 生成六力评分
  const powers = [
    { name: '硬实力', score: Math.floor(Math.random() * 20) + 80 },
    { name: '软实力', score: Math.floor(Math.random() * 20) + 80 },
    { name: '转化力', score: Math.floor(Math.random() * 20) + 80 },
    { name: '平衡力', score: Math.floor(Math.random() * 20) + 80 },
    { name: '发展力', score: Math.floor(Math.random() * 20) + 80 },
    { name: '模范力', score: Math.floor(Math.random() * 20) + 80 }
  ]
  
  // 生成六力详细诊断数据
  const powerDetails = {
    '硬实力': [
      { name: '核心论文', value: `${Math.floor(Math.random() * 10) + 5}篇` },
      { name: '专利数量', value: `${Math.floor(Math.random() * 8) + 3}项` },
      { name: '技术项目', value: `${Math.floor(Math.random() * 15) + 8}个` },
      { name: '代码贡献', value: `${Math.floor(Math.random() * 20) + 10}万行` },
      { name: '技术认证', value: `${Math.floor(Math.random() * 6) + 3}个` }
    ],
    '软实力': [
      { name: '产品设计', value: `${Math.floor(Math.random() * 12) + 6}个` },
      { name: '用户调研', value: `${Math.floor(Math.random() * 15) + 8}次` },
      { name: '需求分析', value: `${Math.floor(Math.random() * 10) + 5}份` },
      { name: '市场报告', value: `${Math.floor(Math.random() * 8) + 4}份` },
      { name: '竞品分析', value: `${Math.floor(Math.random() * 12) + 6}个` }
    ],
    '转化力': [
      { name: '团队规模', value: `${Math.floor(Math.random() * 20) + 10}人` },
      { name: '项目交付', value: `${Math.floor(Math.random() * 15) + 8}个` },
      { name: '客户满意度', value: `${Math.floor(Math.random() * 20) + 80}%` },
      { name: '收入增长', value: `${Math.floor(Math.random() * 30) + 15}%` },
      { name: '合作伙伴', value: `${Math.floor(Math.random() * 10) + 5}个` }
    ],
    '平衡力': [
      { name: '创新项目', value: `${Math.floor(Math.random() * 8) + 4}个` },
      { name: '跨界合作', value: `${Math.floor(Math.random() * 12) + 6}次` },
      { name: '风险投资', value: `${Math.floor(Math.random() * 50) + 25}万元` },
      { name: '实验次数', value: `${Math.floor(Math.random() * 15) + 8}次` },
      { name: '创意提案', value: `${Math.floor(Math.random() * 10) + 5}个` }
    ],
    '发展力': [
      { name: '项目完成率', value: `${Math.floor(Math.random() * 20) + 80}%` },
      { name: '效率提升', value: `${Math.floor(Math.random() * 25) + 15}%` },
      { name: '成本控制', value: `${Math.floor(Math.random() * 20) + 70}%` },
      { name: '资源利用率', value: `${Math.floor(Math.random() * 20) + 75}%` },
      { name: '目标达成', value: `${Math.floor(Math.random() * 15) + 85}%` }
    ],
    '模范力': [
      { name: '培训次数', value: `${Math.floor(Math.random() * 15) + 8}次` },
      { name: '知识分享', value: `${Math.floor(Math.random() * 12) + 6}次` },
      { name: '导师指导', value: `${Math.floor(Math.random() * 8) + 4}人` },
      { name: '最佳实践', value: `${Math.floor(Math.random() * 10) + 5}个` },
      { name: '行业影响', value: `${Math.floor(Math.random() * 20) + 80}分` }
    ]
  }
  
  // 生成其他相关信息
  const additionalInfo = {
    internshipExperience: `${Math.floor(Math.random() * 5) + 2}段实习经历`,
    projectExperience: `${Math.floor(Math.random() * 8) + 4}个项目经验`,
    skillCertificates: `${Math.floor(Math.random() * 6) + 3}个技能证书`,
    languageSkills: ['英语', '日语', '韩语'].slice(0, Math.floor(Math.random() * 3) + 1),
    expectedSalary: `${Math.floor(Math.random() * 10) + 15}k-${Math.floor(Math.random() * 15) + 25}k`,
    workLocation: ['北京', '上海', '深圳', '杭州', '广州'][Math.floor(Math.random() * 5)]
  }
  
  return {
    // 基础信息
    caseId: caseId,
    studentId: baseInfo.studentId,
    studentName: baseInfo.studentName,
    gender: baseInfo.gender,
    graduationYear: baseInfo.graduationYear,
    major: baseInfo.major,
    
    // 就业信息
    employment: employment.company,
    position: employment.position,
    salary: employment.salary,
    
    // 评分信息
    overallScore: overallScore,
    powers: powers,
    
    // 详细诊断
    powerDetails: powerDetails,
    
    // 其他信息
    ...additionalInfo
  }
}



// 导出模拟数据生成函数
export const generateDevelopmentData = () => {
  return {
    sixPowersData: generateSixPowersData(),
    calendarEvents: generateCalendarEvents(),
    resourcesData: generateResourcesData(),
    employmentCases: generateEmploymentCases()
  }
}

// Mock API 接口
Mock.mock('/api/development/six-powers', 'get', () => {
  return {
    code: 200,
    message: 'success',
    data: generateSixPowersData()
  }
})

Mock.mock('/api/development/calendar-events', 'get', () => {
  return {
    code: 200,
    message: 'success',
    data: generateCalendarEvents()
  }
})

Mock.mock('/api/development/resources', 'get', () => {
  return {
    code: 200,
    message: 'success',
    data: generateResourcesData()
  }
})

Mock.mock('/api/development/employment-cases', 'get', () => {
  return {
    code: 200,
    message: 'success',
    data: generateEmploymentCases()
  }
})



// 新增：获取完整案例详情的API端点
Mock.mock(/\/api\/development\/case-detail/, 'get', (options) => {
  console.log('Mock拦截到case-detail请求:', options.url)
  const url = new URL(options.url, 'http://localhost')
  const caseId = url.searchParams.get('caseId')
  console.log('案例详情API接收到参数:', { caseId })
  
  const caseDetail = generateCaseDetail(parseInt(caseId))
  console.log('生成的完整案例详情:', caseDetail)
  
  return {
    code: 200,
    message: 'success',
    data: caseDetail
  }
})

Mock.mock('/api/development/refresh-data', 'post', () => {
  return {
    code: 200,
    message: 'success',
    data: {
      sixPowersData: generateSixPowersData(),
      calendarEvents: generateCalendarEvents(),
      resourcesData: generateResourcesData(),
      employmentCases: generateEmploymentCases()
    }
  }
})

// 日历事件增删改API
Mock.mock('/api/development/calendar-event', 'post', (options) => {
  const body = JSON.parse(options.body)
  const eventData = {
    id: Random.id(),
    ...body,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString()
  }
  
  return {
    code: 200,
    message: '事件创建成功',
    data: eventData
  }
})

Mock.mock(/\/api\/development\/calendar-event\/(\w+)/, 'put', (options) => {
  const body = JSON.parse(options.body)
  const eventId = options.url.match(/\/api\/development\/calendar-event\/(\w+)/)[1]
  
  const eventData = {
    id: eventId,
    ...body,
    updatedAt: new Date().toISOString()
  }
  
  return {
    code: 200,
    message: '事件更新成功',
    data: eventData
  }
})

Mock.mock(/\/api\/development\/calendar-event\/(\w+)/, 'delete', (options) => {
  const eventId = options.url.match(/\/api\/development\/calendar-event\/(\w+)/)[1]
  
  return {
    code: 200,
    message: '事件删除成功',
    data: { id: eventId }
  }
})
