import Mock from 'mockjs'

const Random = Mock.Random

// 生成学生类型分布数据（太阳图）
const generateStudentTypeDistribution = (status = '在读') => {
  let data
  
  if (status === '在读') {
    // 先生成子节点的具体数值
    const doctorAcademic = Random.integer(200, 280)
    const doctorProfessional = Random.integer(80, 120)
    const doctorPartTime = Random.integer(20, 40)
    const masterAcademic = Random.integer(150, 250)
    const masterProfessional = Random.integer(180, 280)
    const masterPartTime = Random.integer(70, 120)
    
    // 计算父节点的值
    const doctorTotal = doctorAcademic + doctorProfessional + doctorPartTime
    const masterTotal = masterAcademic + masterProfessional + masterPartTime
    const total = doctorTotal + masterTotal
    
    data = {
      total,
      data: [
        {
          name: '博士',
          value: doctorTotal,
          children: [
            { name: '博士-学术型', value: doctorAcademic },
            { name: '博士-专业型', value: doctorProfessional },
            { name: '博士-非全', value: doctorPartTime }
          ]
        },
        {
          name: '硕士',
          value: masterTotal,
          children: [
            { name: '硕士-学术型', value: masterAcademic },
            { name: '硕士-专业型', value: masterProfessional },
            { name: '硕士-非全', value: masterPartTime }
          ]
        }
      ]
    }
  } else if (status === '毕业') {
    // 先生成子节点的具体数值
    const doctorAcademic = Random.integer(140, 200)
    const doctorProfessional = Random.integer(50, 80)
    const doctorPartTime = Random.integer(10, 30)
    const masterAcademic = Random.integer(120, 200)
    const masterProfessional = Random.integer(140, 220)
    const masterPartTime = Random.integer(40, 80)
    
    // 计算父节点的值
    const doctorTotal = doctorAcademic + doctorProfessional + doctorPartTime
    const masterTotal = masterAcademic + masterProfessional + masterPartTime
    const total = doctorTotal + masterTotal
    
    data = {
      total,
      data: [
        {
          name: '博士',
          value: doctorTotal,
          children: [
            { name: '博士-学术型', value: doctorAcademic },
            { name: '博士-专业型', value: doctorProfessional },
            { name: '博士-非全', value: doctorPartTime }
          ]
        },
        {
          name: '硕士',
          value: masterTotal,
          children: [
            { name: '硕士-学术型', value: masterAcademic },
            { name: '硕士-专业型', value: masterProfessional },
            { name: '硕士-非全', value: masterPartTime }
          ]
        }
      ]
    }
  } else {
    // 全部
    // 先生成子节点的具体数值
    const doctorAcademic = Random.integer(340, 480)
    const doctorProfessional = Random.integer(130, 200)
    const doctorPartTime = Random.integer(30, 60)
    const masterAcademic = Random.integer(270, 450)
    const masterProfessional = Random.integer(320, 500)
    const masterPartTime = Random.integer(110, 200)
    
    // 计算父节点的值
    const doctorTotal = doctorAcademic + doctorProfessional + doctorPartTime
    const masterTotal = masterAcademic + masterProfessional + masterPartTime
    const total = doctorTotal + masterTotal
    
    data = {
      total,
      data: [
        {
          name: '博士',
          value: doctorTotal,
          children: [
            { name: '博士-学术型', value: doctorAcademic },
            { name: '博士-专业型', value: doctorProfessional },
            { name: '博士-非全', value: doctorPartTime }
          ]
        },
        {
          name: '硕士',
          value: masterTotal,
          children: [
            { name: '硕士-学术型', value: masterAcademic },
            { name: '硕士-专业型', value: masterProfessional },
            { name: '硕士-非全', value: masterPartTime }
          ]
        }
      ]
    }
  }
  
  return data
}

// 生成学院分布数据
const generateCollegeDistribution = (status = '在读') => {
  const colleges = [
    '信通院', '电子院', '计院', '网安院', '集电院', '自动化院', 
    '经管院', '理学院', '人文院', '数媒院', '马院', '其他院'
  ]
  
  let baseValue
  if (status === '在读') {
    baseValue = Random.integer(200, 600)
  } else if (status === '毕业') {
    baseValue = Random.integer(150, 400)
  } else {
    baseValue = Random.integer(300, 800)
  }
  
  return colleges.map(college => ({
    name: college,
    value: Math.floor(baseValue * Random.float(0.8, 1.2, 1, 1)),
    percentage: Random.float(5, 20, 1, 1)
  }))
}

// 生成群体趋势数据
const generateGroupTrends = (timeRange = '5', status = '在读') => {
  let years = []
  const currentYear = new Date().getFullYear()
  
  if (timeRange === '5') {
    // 近五年
    years = Array.from({length: 5}, (_, i) => String(currentYear - 4 + i))
  } else if (timeRange === '10') {
    // 近十年
    years = Array.from({length: 10}, (_, i) => String(currentYear - 9 + i))
  } else {
    // 全部（从2010年开始）
    years = Array.from({length: currentYear - 2009}, (_, i) => String(2010 + i))
  }
  
  // 根据状态生成不同的数据
  if (status === '在读') {
    return {
      years,
      academicMaster: years.map(() => Random.integer(150, 250)),
      professionalMaster: years.map(() => Random.integer(180, 280)),
      partTimeMaster: years.map(() => Random.integer(60, 120)),
      academicDoctor: years.map(() => Random.integer(100, 150)),
      professionalDoctor: years.map(() => Random.integer(50, 100)),
      partTimeDoctor: years.map(() => Random.integer(30, 60)),
      total: years.map(() => Random.integer(500, 800))
    }
  } else if (status === '毕业') {
    return {
      years,
      academicMaster: years.map(() => Random.integer(120, 200)),
      professionalMaster: years.map(() => Random.integer(150, 230)),
      partTimeMaster: years.map(() => Random.integer(40, 100)),
      academicDoctor: years.map(() => Random.integer(80, 130)),
      professionalDoctor: years.map(() => Random.integer(40, 80)),
      partTimeDoctor: years.map(() => Random.integer(20, 50)),
      total: years.map(() => Random.integer(400, 650))
    }
  } else {
    // 全部状态
    return {
      years,
      academicMaster: years.map(() => Random.integer(180, 280)),
      professionalMaster: years.map(() => Random.integer(220, 320)),
      partTimeMaster: years.map(() => Random.integer(80, 140)),
      academicDoctor: years.map(() => Random.integer(120, 180)),
      professionalDoctor: years.map(() => Random.integer(60, 120)),
      partTimeDoctor: years.map(() => Random.integer(40, 80)),
      total: years.map(() => Random.integer(600, 900))
    }
  }
}

// 生成毕业时间趋势数据
const generateGraduationTimeTrends = (timeRange = '5') => {
  let years = []
  const currentYear = new Date().getFullYear()
  
  if (timeRange === '5') {
    // 近五年
    years = Array.from({length: 5}, (_, i) => String(currentYear - 4 + i))
  } else if (timeRange === '10') {
    // 近十年
    years = Array.from({length: 10}, (_, i) => String(currentYear - 9 + i))
  } else {
    // 全部（从2010年开始）
    years = Array.from({length: currentYear - 2009}, (_, i) => String(2010 + i))
  }
  
  // 始终返回真实的毕业时间数据，不根据状态变化
  return {
    years,
    master: years.map(() => Random.float(2.5, 3.5, 1, 1)),
    doctor: years.map(() => Random.float(4.0, 5.5, 1, 1))
  }
}

// 生成六力数据
const generateSixPowersData = (filters = null) => {
  // 基础数据
  const baseData = [
    {
      name: '硬实力',
      avg: Random.integer(60, 80),
      metrics: [
        { name: '核心论文', value: Random.float(1, 3, 1, 1) },
        { name: '专利授权', value: Random.float(0.5, 1.5, 1, 1) },
        { name: '课程成绩', value: Random.float(80, 90, 1, 1) },
        { name: '技术报告', value: Random.float(2, 5, 1, 1) },
        { name: '科研项目', value: Random.float(1, 2, 1, 1) }
      ]
    },
    {
      name: '软实力',
      avg: Random.integer(60, 80),
      metrics: [
        { name: '学生干部级别', value: Random.float(2, 3, 1, 1) },
        { name: '组织活动规模', value: Random.integer(100, 200) },
        { name: '英语六级成绩', value: Random.integer(500, 600) },
        { name: '演讲比赛获奖', value: Random.float(1, 2, 1, 1) },
        { name: '媒体发表', value: Random.float(1, 3, 1, 1) }
      ]
    },
    {
      name: '转化力',
      avg: Random.integer(60, 80),
      metrics: [
        { name: '竞赛获奖', value: Random.float(2, 4, 1, 1) },
        { name: '成果转化', value: Random.float(0.3, 0.7, 1, 1) },
        { name: '企业合作', value: Random.float(1, 2, 1, 1) },
        { name: '项目落地', value: Random.float(0.5, 1, 1, 1) },
        { name: '技术转移', value: Random.float(0.2, 0.5, 1, 1) }
      ]
    },
    {
      name: '平衡力',
      avg: Random.integer(60, 80),
      metrics: [
        { name: '压力指数', value: Random.integer(50, 70) },
        { name: '作息规律', value: Random.float(6, 8, 1, 1) },
        { name: '社交频率', value: Random.float(3, 5, 1, 1) },
        { name: '心理咨询', value: Random.float(0.3, 0.7, 1, 1) },
        { name: '运动频率', value: Random.float(1, 3, 1, 1) }
      ]
    },
    {
      name: '发展力',
      avg: Random.integer(60, 80),
      metrics: [
        { name: '实习次数', value: Random.float(1, 3, 1, 1) },
        { name: '专业培训', value: Random.float(2, 4, 1, 1) },
        { name: '行业峰会参与', value: Random.float(1, 2, 1, 1) }
      ]
    },
    {
      name: '模范力',
      avg: Random.integer(60, 80),
      metrics: [
        { name: '荣誉奖项', value: Random.float(2, 3, 1, 1) },
        { name: '品德评分', value: Random.float(85, 95, 1, 1) },
        { name: '政治面貌', value: Random.float(2, 3, 1, 1) },
        { name: '媒体报道', value: Random.float(1, 2, 1, 1) },
        { name: '志愿服务时长', value: Random.integer(30, 60) }
      ]
    }
  ]

  // 如果有筛选条件，根据筛选条件调整数据
  if (filters) {
    console.log('生成六力数据，筛选条件:', filters)
    
    return baseData.map(power => {
      let modifier = 1.0
      let baseValue = power.avg
      
      // 根据状态调整
      if (filters.status) {
        if (filters.status === '在读') {
          modifier *= 0.95
          baseValue = Math.floor(baseValue * 0.95)
        } else if (filters.status === '毕业') {
          modifier *= 1.05
          baseValue = Math.floor(baseValue * 1.05)
        } else if (filters.status === '全部') {
          modifier *= 1.0
        }
      }
      
      // 根据年级调整
      if (filters.grade && filters.grade !== 'all') {
        const grade = parseInt(filters.grade)
        if (grade === 2021) {
          modifier *= 0.9
          baseValue = Math.floor(baseValue * 0.9)
        } else if (grade === 2022) {
          modifier *= 1.0
        } else if (grade === 2023) {
          modifier *= 1.1
          baseValue = Math.floor(baseValue * 1.1)
        }
      }
      
      // 根据学院调整
      if (filters.college && filters.college !== 'all') {
        if (filters.college === 'computer') {
          modifier *= 1.1
          baseValue = Math.floor(baseValue * 1.1)
        } else if (filters.college === 'science') {
          modifier *= 0.95
          baseValue = Math.floor(baseValue * 0.95)
        } else if (filters.college === 'engineering') {
          modifier *= 1.05
          baseValue = Math.floor(baseValue * 1.05)
        }
      }
      
      // 根据学科调整
      if (filters.discipline && filters.discipline !== 'all') {
        if (filters.discipline === 'cs') {
          modifier *= 1.15
          baseValue = Math.floor(baseValue * 1.15)
        } else if (filters.discipline === 'se') {
          modifier *= 1.05
          baseValue = Math.floor(baseValue * 1.05)
        } else if (filters.discipline === 'ai') {
          modifier *= 1.1
          baseValue = Math.floor(baseValue * 1.1)
        }
      }
      
      // 根据学生类型调整
      if (filters.studentType && filters.studentType !== 'all') {
        if (filters.studentType.includes('doctor')) {
          modifier *= 1.1
          baseValue = Math.floor(baseValue * 1.1)
        } else if (filters.studentType.includes('master')) {
          modifier *= 0.95
          baseValue = Math.floor(baseValue * 0.95)
        }
      }
      
      // 根据六力类型调整
      if (filters.sixPower && filters.sixPower !== 'all') {
        const sixPowerMap = {
          'hard': '硬实力',
          'soft': '软实力',
          'transformation': '转化力',
          'balance': '平衡力',
          'development': '发展力',
          'roleModel': '模范力'
        }
        const targetPower = sixPowerMap[filters.sixPower]
        
        // 如果当前六力类型匹配筛选条件，则增强该六力的数值
        if (power.name === targetPower) {
          modifier *= 1.2
          baseValue = Math.floor(baseValue * 1.2)
        } else {
          // 其他六力类型稍微降低
          modifier *= 0.9
          baseValue = Math.floor(baseValue * 0.9)
        }
      }
      
      // 确保数据有明显差异
      const finalAvg = Math.min(100, Math.max(0, baseValue + (Math.random() - 0.5) * 3))
      
      return {
        name: power.name,
        avg: Math.floor(finalAvg),
        metrics: power.metrics.map(metric => {
          let metricValue = metric.value * modifier
          
          // 为不同类型的指标应用不同的调整
          if (metric.name.includes('成绩') || metric.name.includes('评分')) {
            metricValue = Math.min(100, Math.max(0, metricValue + (Math.random() - 0.5) * 2))
          } else {
            metricValue = Math.max(0, metricValue + (Math.random() - 0.5) * 0.5)
          }
          
          return {
            name: metric.name,
            value: Math.floor(metricValue * 10) / 10 // 保留一位小数
          }
        })
      }
    })
  }
  
  return baseData
}

// 生成学生分数排序表数据
const generateStudentRankingData = (filters = null) => {
  const colleges = ['计算机学院', '理学院', '工学院']
  const disciplines = ['计算机科学与技术', '软件工程', '人工智能', '数学', '物理', '化学', '机械工程', '电气工程', '材料工程', '生物', '土木工程']
  const studentTypes = ['学硕', '专硕', '非全硕士', '学博', '专博', '非全博士']
  const mentors = ['王教授', '李教授', '张教授', '陈教授', '刘教授', '周教授', '吴教授', '郑教授']

  // 基础数据生成
  let baseData = Array.from({length: Random.integer(20, 50)}, (_, index) => ({
    studentId: `202${Random.integer(1, 3)}1110${String(index + 1).padStart(2, '0')}`,
    name: Random.cname(),
    college: Random.pick(colleges),
    discipline: Random.pick(disciplines),
    studentType: Random.pick(studentTypes),
    mentor: Random.pick(mentors),
    hardPower: Random.integer(70, 95),
    softPower: Random.integer(70, 95),
    transformationPower: Random.integer(70, 95),
    balancePower: Random.integer(70, 95),
    developmentPower: Random.integer(70, 95),
    roleModelPower: Random.integer(70, 95),
    comprehensiveScore: Random.float(75, 95, 1, 1)
  }))

  // 如果有筛选条件，根据筛选条件调整数据
  if (filters) {
    console.log('生成学生分数排序表数据，筛选条件:', filters)
    
    // 根据筛选条件过滤数据
    baseData = baseData.filter(student => {
      // 年级筛选
      if (filters.grade && filters.grade !== 'all') {
        const studentGrade = student.studentId.substring(0, 4)
        if (studentGrade !== filters.grade) {
          return false
        }
      }
      
      // 学院筛选
      if (filters.college && filters.college !== 'all') {
        const collegeMap = {
          'computer': '计算机学院',
          'science': '理学院',
          'engineering': '工学院'
        }
        const targetCollege = collegeMap[filters.college]
        if (student.college !== targetCollege) {
          return false
        }
      }
      
      // 学科筛选
      if (filters.discipline && filters.discipline !== 'all') {
        const disciplineMap = {
          'cs': '计算机科学与技术',
          'se': '软件工程',
          'ai': '人工智能'
        }
        const targetDiscipline = disciplineMap[filters.discipline]
        if (student.discipline !== targetDiscipline) {
          return false
        }
      }
      
      // 学生类型筛选
      if (filters.studentType && filters.studentType !== 'all') {
        const studentTypeMap = {
          'academic_master': '学硕',
          'professional_master': '专硕',
          'parttime_master': '非全硕士',
          'academic_doctor': '学博',
          'professional_doctor': '专博',
          'parttime_doctor': '非全博士'
        }
        const targetStudentType = studentTypeMap[filters.studentType]
        if (student.studentType !== targetStudentType) {
          return false
        }
      }
      
      // 导师筛选
      if (filters.mentor) {
        if (!student.mentor.includes(filters.mentor)) {
          return false
        }
      }
      
      // 姓名筛选
      if (filters.name) {
        if (!student.name.includes(filters.name)) {
          return false
        }
      }
      
      return true
    })

    // 根据筛选条件调整分数
    baseData = baseData.map(student => {
      let modifier = 1.0
      
      // 根据年级调整分数
      if (filters.grade && filters.grade !== 'all') {
        const grade = parseInt(filters.grade)
        if (grade === 2021) {
          modifier *= 0.9
        } else if (grade === 2022) {
          modifier *= 1.0
        } else if (grade === 2023) {
          modifier *= 1.1
        }
      }
      
      // 根据学院调整分数
      if (filters.college && filters.college !== 'all') {
        if (filters.college === 'computer') {
          modifier *= 1.1
        } else if (filters.college === 'science') {
          modifier *= 0.95
        } else if (filters.college === 'engineering') {
          modifier *= 1.05
        }
      }
      
      // 根据学科调整分数
      if (filters.discipline && filters.discipline !== 'all') {
        if (filters.discipline === 'cs') {
          modifier *= 1.15
        } else if (filters.discipline === 'se') {
          modifier *= 1.05
        } else if (filters.discipline === 'ai') {
          modifier *= 1.1
        }
      }
      
      // 根据学生类型调整分数
      if (filters.studentType && filters.studentType !== 'all') {
        if (filters.studentType.includes('doctor')) {
          modifier *= 1.1
        } else if (filters.studentType.includes('parttime')) {
          modifier *= 0.9
        }
      }
      
      return {
        ...student,
        hardPower: Math.min(100, Math.max(0, Math.floor(student.hardPower * modifier + (Random.float() - 0.5) * 5))),
        softPower: Math.min(100, Math.max(0, Math.floor(student.softPower * modifier + (Random.float() - 0.5) * 5))),
        transformationPower: Math.min(100, Math.max(0, Math.floor(student.transformationPower * modifier + (Random.float() - 0.5) * 5))),
        balancePower: Math.min(100, Math.max(0, Math.floor(student.balancePower * modifier + (Random.float() - 0.5) * 5))),
        developmentPower: Math.min(100, Math.max(0, Math.floor(student.developmentPower * modifier + (Random.float() - 0.5) * 5))),
        roleModelPower: Math.min(100, Math.max(0, Math.floor(student.roleModelPower * modifier + (Random.float() - 0.5) * 5))),
        comprehensiveScore: Math.min(100, Math.max(0, (student.comprehensiveScore * modifier + (Random.float() - 0.5) * 3)).toFixed(1))
      }
    })
  }

  return baseData
}

// 生成成长轨迹数据
const generateGrowthTrajectoryData = (filters = null) => {
  // 根据时间筛选参数生成时间点
  let timePoints = ['2024-06', '2024-07', '2024-08', '2024-09', '2024-10']
  
  // 如果有时间筛选条件，根据筛选条件生成时间点
  if (filters && filters.time && Array.isArray(filters.time) && filters.time.length === 2) {
    const [startTime, endTime] = filters.time
    console.log('成长轨迹时间筛选:', startTime, '到', endTime)
    
    // 解析时间格式
    let startYear, startMonth, endYear, endMonth
    
    if (filters.timeMode === 'year') {
      // 年份格式：2020, 2021
      startYear = parseInt(startTime)
      endYear = parseInt(endTime)
      
      // 在年份模式下，只生成年份数据
      timePoints = []
      for (let year = startYear; year <= endYear; year++) {
        timePoints.push(`${year}`)
      }
      console.log('年份模式生成的时间点:', timePoints)
      return {
        timePoints,
        series: [
          {
            name: '综合能力',
            data: timePoints.map(() => Math.floor(Math.random() * 20) + 60) // 生成60-80之间的随机数据
          }
        ]
      }
    } else {
      // 年月格式：2020-01, 2021-12
      const [startYearStr, startMonthStr] = startTime.split('-')
      const [endYearStr, endMonthStr] = endTime.split('-')
      startYear = parseInt(startYearStr)
      endYear = parseInt(endYearStr)
      startMonth = parseInt(startMonthStr)
      endMonth = parseInt(endMonthStr)
      
      // 在年月模式下，生成指定范围的时间点
      timePoints = []
      
      // 计算总月数，避免无限循环
      const totalMonths = (endYear - startYear) * 12 + (endMonth - startMonth) + 1
      
      for (let i = 0; i < totalMonths; i++) {
        const currentYear = startYear + Math.floor((startMonth - 1 + i) / 12)
        const currentMonth = ((startMonth - 1 + i) % 12) + 1
        const monthStr = currentMonth.toString().padStart(2, '0')
        timePoints.push(`${currentYear}-${monthStr}`)
      }
      
      console.log('年月模式生成的时间点:', timePoints)
      
      // 为每个筛选群体生成完全独立的随机数据
      const data = timePoints.map((_, index) => {
        // 为每个时间点生成完全独立的随机数据
        const baseValue = 60 + Math.floor(Math.random() * 20) // 基础值60-80
        const trend = Math.sin(index * 0.5 + Math.random() * 2) * 8 // 添加随机趋势变化
        const random = (Math.random() - 0.5) * 15 // 添加随机波动
        return Math.max(50, Math.min(90, baseValue + trend + random))
      })
      
      return {
        timePoints,
        series: [
          {
            name: '综合能力',
            data: data
          }
        ]
      }
    }
  }
  
  console.log('没有时间筛选条件，使用默认时间点')
  
  // 基础数据 - 为默认数据生成完全独立的随机值
  const defaultData = ['2024-06', '2024-07', '2024-08', '2024-09', '2024-10'].map((_, index) => {
    const baseValue = 65 + Math.floor(Math.random() * 15) // 基础值65-80
    const trend = Math.sin(index * 0.8 + Math.random() * 2) * 10 // 添加随机趋势变化
    const random = (Math.random() - 0.5) * 15 // 添加随机波动
    return Math.max(55, Math.min(85, baseValue + trend + random))
  })
  
  const baseData = {
    timePoints: ['2024-06', '2024-07', '2024-08', '2024-09', '2024-10'],
    series: [
      {
        name: '综合能力',
        data: defaultData
      }
    ]
  }
  
  // 如果有筛选条件，根据筛选条件调整数据
  if (filters) {
    console.log('生成成长轨迹数据，筛选条件:', filters)
    
    let modifier = 1.0
    let baseValues = [...baseData.series[0].data]
    
    // 根据状态调整
    if (filters.status) {
      if (filters.status === '在读') {
        modifier *= 0.95
        baseValues = baseValues.map(v => Math.floor(v * 0.95))
      } else if (filters.status === '毕业') {
        modifier *= 1.05
        baseValues = baseValues.map(v => Math.floor(v * 1.05))
      } else if (filters.status === '全部') {
        modifier *= 1.0
      }
    }
    
    // 根据年级调整
    if (filters.grade && filters.grade !== 'all') {
      const grade = parseInt(filters.grade)
      if (grade === 2021) {
        modifier *= 0.9
        baseValues = baseValues.map(v => Math.floor(v * 0.9))
      } else if (grade === 2022) {
        modifier *= 1.0
      } else if (grade === 2023) {
        modifier *= 1.1
        baseValues = baseValues.map(v => Math.floor(v * 1.1))
      }
    }
    
    // 根据学院调整
    if (filters.college && filters.college !== 'all') {
      if (filters.college === 'computer') {
        modifier *= 1.1
        baseValues = baseValues.map(v => Math.floor(v * 1.1))
      } else if (filters.college === 'science') {
        modifier *= 0.95
        baseValues = baseValues.map(v => Math.floor(v * 0.95))
      } else if (filters.college === 'engineering') {
        modifier *= 1.05
        baseValues = baseValues.map(v => Math.floor(v * 1.05))
      }
    }
    
    // 根据学科调整
    if (filters.discipline && filters.discipline !== 'all') {
      if (filters.discipline === 'cs') {
        modifier *= 1.15
        baseValues = baseValues.map(v => Math.floor(v * 1.15))
      } else if (filters.discipline === 'se') {
        modifier *= 1.05
        baseValues = baseValues.map(v => Math.floor(v * 1.05))
      } else if (filters.discipline === 'ai') {
        modifier *= 1.1
        baseValues = baseValues.map(v => Math.floor(v * 1.1))
      }
    }
    
    // 根据学生类型调整
    if (filters.studentType && filters.studentType !== 'all') {
      if (filters.studentType.includes('doctor')) {
        modifier *= 1.1
        baseValues = baseValues.map(v => Math.floor(v * 1.1))
      } else if (filters.studentType.includes('master')) {
        modifier *= 0.95
        baseValues = baseValues.map(v => Math.floor(v * 0.95))
      }
    }
    
    // 根据六力类型调整
    if (filters.sixPower && filters.sixPower !== 'all') {
      // 六力筛选对成长轨迹的影响相对较小
      modifier *= 1.05
      baseValues = baseValues.map(v => Math.floor(v * 1.05))
    }
    
    // 应用修改器并添加随机变化，确保数据有明显差异
    baseData.series[0].data = baseValues.map(value => 
      Math.min(100, Math.max(0, value + (Math.random() - 0.5) * 3))
    )
  }
  
  return baseData
}

// Mock API接口
Mock.mock(/\/api\/admin\/student-type-distribution/, 'get', (options) => {
  const url = new URL(options.url, 'http://localhost')
  const status = url.searchParams.get('status') || '在读'
  return {
    code: 200,
    message: 'success',
    data: generateStudentTypeDistribution(status)
  }
})

Mock.mock(/\/api\/admin\/college-distribution/, 'get', (options) => {
  const url = new URL(options.url, 'http://localhost')
  const status = url.searchParams.get('status') || '在读'
  return {
    code: 200,
    message: 'success',
    data: generateCollegeDistribution(status)
  }
})

Mock.mock(/\/api\/admin\/group-trends(\?.*)?$/, 'get', (options) => {
  const url = new URL(options.url, 'http://localhost')
  const timeRange = url.searchParams.get('timeRange') || '5'
  const status = url.searchParams.get('status') || '在读'
  return {
    code: 200,
    message: 'success',
    data: generateGroupTrends(timeRange, status)
  }
})

Mock.mock(/\/api\/admin\/graduation-time-trends(\?.*)?$/, 'get', (options) => {
  const url = new URL(options.url, 'http://localhost')
  const timeRange = url.searchParams.get('timeRange') || '5'
  return {
    code: 200,
    message: 'success',
    data: generateGraduationTimeTrends(timeRange)
  }
})

Mock.mock(/\/api\/admin\/six-powers-data(\?.*)?$/, 'get', (options) => {
  const url = new URL(options.url, 'http://localhost')
  const filters = {}
  
  // 解析筛选参数
  if (url.searchParams.has('status')) filters.status = url.searchParams.get('status')
  if (url.searchParams.has('grade')) filters.grade = url.searchParams.get('grade')
  if (url.searchParams.has('college')) filters.college = url.searchParams.get('college')
  if (url.searchParams.has('discipline')) filters.discipline = url.searchParams.get('discipline')
  if (url.searchParams.has('studentType')) filters.studentType = url.searchParams.get('studentType')
  if (url.searchParams.has('sixPower')) filters.sixPower = url.searchParams.get('sixPower')
  if (url.searchParams.has('mentor')) filters.mentor = url.searchParams.get('mentor')
  if (url.searchParams.has('name')) filters.name = url.searchParams.get('name')
  
  return {
    code: 200,
    message: 'success',
    data: generateSixPowersData(Object.keys(filters).length > 0 ? filters : null)
  }
})

Mock.mock(/\/api\/admin\/student-ranking-data(\?.*)?$/, 'get', (options) => {
  const url = new URL(options.url, 'http://localhost')
  const filters = {}
  
  // 解析筛选参数
  if (url.searchParams.has('grade')) filters.grade = url.searchParams.get('grade')
  if (url.searchParams.has('college')) filters.college = url.searchParams.get('college')
  if (url.searchParams.has('discipline')) filters.discipline = url.searchParams.get('discipline')
  if (url.searchParams.has('studentType')) filters.studentType = url.searchParams.get('studentType')
  if (url.searchParams.has('mentor')) filters.mentor = url.searchParams.get('mentor')
  if (url.searchParams.has('name')) filters.name = url.searchParams.get('name')
  
  console.log('学生分数排序表API接收到筛选参数:', filters)
  console.log('完整URL:', options.url)
  
  const result = generateStudentRankingData(Object.keys(filters).length > 0 ? filters : null)
  console.log('生成的学生数据数量:', result.length)
  
  return {
    code: 200,
    message: 'success',
    data: result
  }
})

Mock.mock(/\/api\/admin\/growth-trajectory-data(\?.*)?$/, 'get', (options) => {
  const url = new URL(options.url, 'http://localhost')
  const filters = {}
  
  console.log('成长轨迹API原始URL:', options.url)
  
  // 解析筛选参数
  if (url.searchParams.has('status')) filters.status = url.searchParams.get('status')
  if (url.searchParams.has('grade')) filters.grade = url.searchParams.get('grade')
  if (url.searchParams.has('college')) filters.college = url.searchParams.get('college')
  if (url.searchParams.has('discipline')) filters.discipline = url.searchParams.get('discipline')
  if (url.searchParams.has('studentType')) filters.studentType = url.searchParams.get('studentType')
  if (url.searchParams.has('sixPower')) filters.sixPower = url.searchParams.get('sixPower')
  if (url.searchParams.has('mentor')) filters.mentor = url.searchParams.get('mentor')
  if (url.searchParams.has('name')) filters.name = url.searchParams.get('name')
  if (url.searchParams.has('timeMode')) filters.timeMode = url.searchParams.get('timeMode')
  
  // 解析时间参数（数组格式）
  const timeParams = []
  for (const [key, value] of url.searchParams.entries()) {
    if (key === 'time[]' || key === 'time') {
      timeParams.push(value)
    }
  }
  if (timeParams.length === 2) {
    filters.time = timeParams
  }
  
  console.log('成长轨迹API解析的筛选参数:', filters)
  
  return {
    code: 200,
    message: 'success',
    data: generateGrowthTrajectoryData(Object.keys(filters).length > 0 ? filters : null)
  }
})

Mock.mock('/api/admin/refresh-overview', 'post', () => {
  return {
    code: 200,
    message: 'success',
    data: {
      studentTypeDistribution: generateStudentTypeDistribution(),
      collegeDistribution: generateCollegeDistribution(),
      groupTrends: generateGroupTrends(),
      graduationTimeTrends: generateGraduationTimeTrends(),
      sixPowersData: generateSixPowersData(),
      studentRankingData: generateStudentRankingData()
    }
  }
})
