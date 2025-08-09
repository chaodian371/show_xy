import Mock from 'mockjs'

const { Random } = Mock

// 学院信息
const collegeData = [
  { code: '001', name: '信息与通信工程学院', shortName: '信通院' },
  { code: '002', name: '电子工程学院', shortName: '电子院' },
  { code: '003', name: '计算机学院', shortName: '计院' },
  { code: '004', name: '网络空间安全学院', shortName: '网安院' },
  { code: '005', name: '人工智能学院', shortName: 'AI院' },
  { code: '006', name: '集成电路学院', shortName: '集电院' },
  { code: '007', name: '智能工程与自动化学院', shortName: '自动化院' },
  { code: '008', name: '经济管理学院', shortName: '经管院' },
  { code: '009', name: '理学院', shortName: '理学院' },
  { code: '010', name: '人文学院', shortName: '人文院' },
  { code: '011', name: '数字媒体与设计艺术学院', shortName: '数媒院' },
  { code: '012', name: '马克思主义学院', shortName: '马院' }
]

// 注意：图表类别和颜色配置已移到 stores/modules/group-profile.js 的 CHART_CONFIGS 中

// 生成随机整数
const randomInt = (min, max) => {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

// 生成群体概览统计数据（包含所有分布信息）
const generateGroupOverviewStats = (params = {}) => {
  // 基础导师数量（150-300之间）
  const totalTeachers = randomInt(150, 300)
  
  // 按职称分布（相对真实的比例）
  const professorRatio = 0.25 + Math.random() * 0.15 // 25%-40%
  const associateProfessorRatio = 0.40 + Math.random() * 0.15 // 40%-55%
  
  const professorCount = Math.floor(totalTeachers * professorRatio)
  const associateProfessorCount = Math.floor(totalTeachers * associateProfessorRatio)
  const lecturerCount = totalTeachers - professorCount - associateProfessorCount
  
  // 教学类型分布
  const doctoralSupervisorRatio = 0.35 + Math.random() * 0.15 // 35%-50%
  const doctoralSupervisorCount = Math.floor(totalTeachers * doctoralSupervisorRatio)
  const masterSupervisorCount = totalTeachers - doctoralSupervisorCount
  
  // 学生数量（导师数量的8-15倍）
  const totalStudents = Math.floor(totalTeachers * (8 + Math.random() * 7))
  
  // 学位类型分布
  const doctoralRatio = 0.25 + Math.random() * 0.15 // 25%-40%
  const doctoralCount = Math.floor(totalStudents * doctoralRatio)
  const masterCount = totalStudents - doctoralCount
  
  // 博士培养类型分布
  const academicDoctoralRatio = 0.60 + Math.random() * 0.20 // 60%-80%
  const professionalDoctoralRatio = 0.15 + Math.random() * 0.15 // 15%-30%
  const academicDoctoralCount = Math.floor(doctoralCount * academicDoctoralRatio)
  const professionalDoctoralCount = Math.floor(doctoralCount * professionalDoctoralRatio)
  const otherDoctoralCount = doctoralCount - academicDoctoralCount - professionalDoctoralCount
  
  // 硕士培养类型分布
  const academicMasterRatio = 0.45 + Math.random() * 0.20 // 45%-65%
  const professionalMasterRatio = 0.30 + Math.random() * 0.20 // 30%-50%
  const academicMasterCount = Math.floor(masterCount * academicMasterRatio)
  const professionalMasterCount = Math.floor(masterCount * professionalMasterRatio)
  const otherMasterCount = masterCount - academicMasterCount - professionalMasterCount

  // 生成导师学院分布
  const teacherCollegeDistribution = collegeData.map(college => {
    const totalInCollege = randomInt(8, 35)
    
    // 职称分布
    const collegeProfessorRatio = 0.20 + Math.random() * 0.20
    const collegeAssociateProfessorRatio = 0.35 + Math.random() * 0.20
    
    const collegeProfessors = Math.floor(totalInCollege * collegeProfessorRatio)
    const collegeAssociateProfessors = Math.floor(totalInCollege * collegeAssociateProfessorRatio)
    const collegeLecturers = totalInCollege - collegeProfessors - collegeAssociateProfessors
    
    // 教学类型分布
    const collegeDoctoralSupervisorRatio = 0.30 + Math.random() * 0.20
    const collegeDoctoralSupervisors = Math.floor(totalInCollege * collegeDoctoralSupervisorRatio)
    const collegeMasterSupervisors = totalInCollege - collegeDoctoralSupervisors
    
    return {
      ...college,
      total: totalInCollege,
      professors: collegeProfessors,
      associateProfessors: collegeAssociateProfessors,
      lecturers: collegeLecturers,
      doctoralSupervisors: collegeDoctoralSupervisors,
      masterSupervisors: collegeMasterSupervisors
    }
  })

  // 生成学生学院分布
  const studentCollegeDistribution = collegeData.map(college => {
    const collegeStudents = randomInt(80, 350)
    
    // 学位类型分布
    const collegeDoctoralRatio = 0.20 + Math.random() * 0.20
    const collegeDoctoralCount = Math.floor(collegeStudents * collegeDoctoralRatio)
    const collegeMasterCount = collegeStudents - collegeDoctoralCount
    
    // 博士培养类型分布
    const collegeAcademicDoctoralRatio = 0.55 + Math.random() * 0.25
    const collegeProfessionalDoctoralRatio = 0.15 + Math.random() * 0.20
    const collegeAcademicDoctoral = Math.floor(collegeDoctoralCount * collegeAcademicDoctoralRatio)
    const collegeProfessionalDoctoral = Math.floor(collegeDoctoralCount * collegeProfessionalDoctoralRatio)
    const collegeOtherDoctoral = collegeDoctoralCount - collegeAcademicDoctoral - collegeProfessionalDoctoral
    
    // 硕士培养类型分布
    const collegeAcademicMasterRatio = 0.40 + Math.random() * 0.25
    const collegeProfessionalMasterRatio = 0.25 + Math.random() * 0.25
    const collegeAcademicMaster = Math.floor(collegeMasterCount * collegeAcademicMasterRatio)
    const collegeProfessionalMaster = Math.floor(collegeMasterCount * collegeProfessionalMasterRatio)
    const collegeOtherMaster = collegeMasterCount - collegeAcademicMaster - collegeProfessionalMaster
    
    return {
      ...college,
      total: collegeStudents,
      doctoralCount: collegeDoctoralCount,
      masterCount: collegeMasterCount,
      academicDoctoral: collegeAcademicDoctoral,
      professionalDoctoral: collegeProfessionalDoctoral,
      otherDoctoral: collegeOtherDoctoral,
      academicMaster: collegeAcademicMaster,
      professionalMaster: collegeProfessionalMaster,
      otherMaster: collegeOtherMaster
    }
  })
  
  // 生成导师职称与教学类型的交叉分布数据
  const professorDoctoralCount = Math.floor(professorCount * 0.85) // 教授85%为博导
  const professorMasterCount = professorCount - professorDoctoralCount
  
  const associateProfessorDoctoralCount = Math.floor(associateProfessorCount * 0.45) // 副教授45%为博导
  const associateProfessorMasterCount = associateProfessorCount - associateProfessorDoctoralCount
  
  const lecturerDoctoralCount = Math.floor(lecturerCount * 0.15) // 讲师15%为博导
  const lecturerMasterCount = lecturerCount - lecturerDoctoralCount

  return {
    // 导师分布数据（包含职称与教学类型的交叉数据）
    teacherDistribution: {
      totalTeachers,
      // 职称统计
      professorCount,
      associateProfessorCount,
      lecturerCount,
      // 教学类型统计
      doctoralSupervisorCount,
      masterSupervisorCount,
      // 交叉分布数据（旭日图内外圈对应）
      professorDoctoral: professorDoctoralCount,
      professorMaster: professorMasterCount,
      associateProfessorDoctoral: associateProfessorDoctoralCount,
      associateProfessorMaster: associateProfessorMasterCount,
      lecturerDoctoral: lecturerDoctoralCount,
      lecturerMaster: lecturerMasterCount
    },
    
    // 学生分布数据（包含学位层次与培养类型的交叉数据）
    studentDistribution: {
      totalStudents,
      // 学位层次统计
      doctoralCount,
      masterCount,
      // 培养类型统计
      academicCount: academicDoctoralCount + academicMasterCount,
      professionalCount: professionalDoctoralCount + professionalMasterCount,
      otherCount: otherDoctoralCount + otherMasterCount,
      // 交叉分布数据（旭日图内外圈对应）
      academicDoctoral: academicDoctoralCount,
      professionalDoctoral: professionalDoctoralCount,
      otherDoctoral: otherDoctoralCount,
      academicMaster: academicMasterCount,
      professionalMaster: professionalMasterCount,
      otherMaster: otherMasterCount
    },
    
    // 学院分布数据
    teacherCollegeDistribution,
    studentCollegeDistribution
  }
}

// 生成创新成果概览论文数据（支持筛选）
const generateAchievementPaperData = (params = {}) => {
  console.log('生成论文数据，参数:', params)
  const timeRange = generateTimeRange(params)
  console.log('生成的时间范围:', timeRange)
  
  // 根据筛选条件调整基础数据
  let baseMultiplier = 1.0
  
  // 学院筛选影响
  if (params.college) {
    baseMultiplier *= 0.3 // 单个学院的数据量约为整体的30%
  }
  
  // 学科筛选影响
  if (params.discipline) {
    baseMultiplier *= 0.4 // 单个学科的数据量约为整体的40%
  }
  
  // 团队筛选影响
  if (params.team) {
    baseMultiplier *= 0.2 // 单个团队的数据量约为整体的20%
  }
  
  // 导师筛选影响
  if (params.teacherIds && params.teacherIds.length > 0) {
    baseMultiplier *= (0.1 + params.teacherIds.length * 0.05) // 每个导师约5-15%的数据量
  }
  
  const data = timeRange.map(period => {
    // 基础数据（更合理的分布）
    const baseJournalData = [15, 25, 35, 45, 60] // 中科院一区到其余
    const baseConferenceData = [12, 20, 30, 50] // CCF-A到其余
    
    // 应用筛选倍数
    const journalData = baseJournalData.map(baseValue => {
      const adjustedValue = Math.floor(baseValue * baseMultiplier)
      const variation = Math.floor(adjustedValue * 0.2) // 减少随机性
      return Math.max(0, Math.floor(Math.random() * variation) + adjustedValue)
    })
    
    const conferenceData = baseConferenceData.map(baseValue => {
      const adjustedValue = Math.floor(baseValue * baseMultiplier)
      const variation = Math.floor(adjustedValue * 0.2)
      return Math.max(0, Math.floor(Math.random() * variation) + adjustedValue)
    })
    
    return {
      period,
      journal: journalData,
      conference: conferenceData,
      journalTotal: journalData.reduce((a, b) => a + b, 0),
      conferenceTotal: conferenceData.reduce((a, b) => a + b, 0)
    }
  })
  
  return {
    categories: {
      journal: ['中科院一区', '中科院二区', '中科院三区', '中科院四区', '其余'],
      conference: ['CCF-A', 'CCF-B', 'CCF-C', '其余']
    },
    data: data,
    colors: {
      journal: ['#e74c3c', '#f39c12', '#f1c40f', '#2ecc71', '#95a5a6'],
      conference: ['#9b59b6', '#3498db', '#1abc9c', '#34495e']
    }
  }
}

// 生成创新成果概览项目数据（支持筛选）
const generateAchievementProjectData = (params = {}) => {
  console.log('生成项目数据，参数:', params)
  const timeRange = generateTimeRange(params)
  console.log('生成的时间范围:', timeRange)
  
  // 根据筛选条件调整基础数据
  let baseMultiplier = 1.0
  
  // 学院筛选影响
  if (params.college) {
    baseMultiplier *= 0.3
  }
  
  // 学科筛选影响
  if (params.discipline) {
    baseMultiplier *= 0.4
  }
  
  // 团队筛选影响
  if (params.team) {
    baseMultiplier *= 0.2
  }
  
  // 导师筛选影响
  if (params.teacherIds && params.teacherIds.length > 0) {
    baseMultiplier *= (0.1 + params.teacherIds.length * 0.05)
  }
  
  const data = timeRange.map(period => {
    // 基础数据（更合理的分布）
    const baseProjectCounts = [8, 15, 25, 20, 35] // 国家级到其余
    const baseProjectFunding = [2000, 800, 200, 500, 150] // 对应各级别的经费（万元）
    
    // 应用筛选倍数
    const projectCounts = baseProjectCounts.map(baseValue => {
      const adjustedValue = Math.floor(baseValue * baseMultiplier)
      const variation = Math.floor(adjustedValue * 0.2)
      return Math.max(0, Math.floor(Math.random() * variation) + adjustedValue)
    })
    
    const projectFunding = baseProjectFunding.map(baseValue => {
      const adjustedValue = Math.floor(baseValue * baseMultiplier)
      const variation = Math.floor(adjustedValue * 0.2)
      return Math.max(0, Math.floor(Math.random() * variation) + adjustedValue)
    })
    
    return {
      period,
      counts: projectCounts,
      funding: projectFunding,
      totalCounts: projectCounts.reduce((a, b) => a + b, 0),
      totalFunding: projectFunding.reduce((a, b) => a + b, 0)
    }
  })
  
  return {
    categories: ['国家级', '省部级', '市厅级', '校级', '其余'],
    data: data,
    colors: ['#e74c3c', '#f39c12', '#f1c40f', '#2ecc71', '#95a5a6']
  }
}

// 生成创新成果概览专利数据（支持筛选）
const generateAchievementPatentData = (params = {}) => {
  console.log('生成专利数据，参数:', params)
  const timeRange = generateTimeRange(params)
  console.log('生成的时间范围:', timeRange)
  
  // 根据筛选条件调整基础数据
  let baseMultiplier = 1.0
  
  // 学院筛选影响
  if (params.college) {
    baseMultiplier *= 0.3
  }
  
  // 学科筛选影响
  if (params.discipline) {
    baseMultiplier *= 0.4
  }
  
  // 团队筛选影响
  if (params.team) {
    baseMultiplier *= 0.2
  }
  
  // 导师筛选影响
  if (params.teacherIds && params.teacherIds.length > 0) {
    baseMultiplier *= (0.1 + params.teacherIds.length * 0.05)
  }
  
  const data = timeRange.map(period => {
    // 基础数据（更合理的分布）
    const basePatentCounts = [25, 40] // 授权、申请
    
    // 应用筛选倍数
    const patentCounts = basePatentCounts.map(baseValue => {
      const adjustedValue = Math.floor(baseValue * baseMultiplier)
      const variation = Math.floor(adjustedValue * 0.2)
      return Math.max(0, Math.floor(Math.random() * variation) + adjustedValue)
    })
    
    return {
      period,
      counts: patentCounts,
      totalCounts: patentCounts.reduce((a, b) => a + b, 0)
    }
  })
  
  return {
    categories: ['授权', '申请'],
    data: data,
    colors: ['#2ecc71', '#3498db']
  }
}

// 生成创新成果概览竞赛数据（支持筛选）
const generateAchievementCompetitionData = (params = {}) => {
  console.log('生成竞赛数据，参数:', params)
  const timeRange = generateTimeRange(params)
  console.log('生成的时间范围:', timeRange)
  
  // 根据筛选条件调整基础数据
  let baseMultiplier = 1.0
  
  // 学院筛选影响
  if (params.college) {
    baseMultiplier *= 0.3
  }
  
  // 学科筛选影响
  if (params.discipline) {
    baseMultiplier *= 0.4
  }
  
  // 团队筛选影响
  if (params.team) {
    baseMultiplier *= 0.2
  }
  
  // 导师筛选影响
  if (params.teacherIds && params.teacherIds.length > 0) {
    baseMultiplier *= (0.1 + params.teacherIds.length * 0.05)
  }
  
  const data = timeRange.map(period => {
    // 基础数据（更合理的分布）
    const baseInternationalData = [5, 8, 12, 15, 20, 25, 30] // 国际级奖项
    const baseProvincialData = [10, 15, 20, 25, 35] // 省级奖项
    
    // 应用筛选倍数
    const internationalData = baseInternationalData.map(baseValue => {
      const adjustedValue = Math.floor(baseValue * baseMultiplier)
      const variation = Math.floor(adjustedValue * 0.2)
      return Math.max(0, Math.floor(Math.random() * variation) + adjustedValue)
    })
    
    const provincialData = baseProvincialData.map(baseValue => {
      const adjustedValue = Math.floor(baseValue * baseMultiplier)
      const variation = Math.floor(adjustedValue * 0.2)
      return Math.max(0, Math.floor(Math.random() * variation) + adjustedValue)
    })
    
    return {
      period,
      international: internationalData,
      provincial: provincialData,
      internationalTotal: internationalData.reduce((a, b) => a + b, 0),
      provincialTotal: provincialData.reduce((a, b) => a + b, 0)
    }
  })
  
  return {
    categories: {
      international: ['特等奖', '一等奖', '二等奖', '三等奖', '优秀奖', '入围奖', '参与奖'],
      provincial: ['特等奖', '一等奖', '二等奖', '三等奖', '优秀奖']
    },
    data: data,
    colors: {
      international: ['#e74c3c', '#f39c12', '#f1c40f', '#2ecc71', '#3498db', '#9b59b6', '#34495e'],
      provincial: ['#e74c3c', '#f39c12', '#f1c40f', '#2ecc71', '#3498db']
    }
  }
}

// 生成创新成果概览标准数据（支持筛选） - 已注释
// const generateAchievementStandardData = (params = {}) => {
//   console.log('生成标准数据，参数:', params)
//   const timeRange = generateTimeRange(params)
//   console.log('生成的时间范围:', timeRange)
//   
//   // 根据筛选条件调整基础数据
//   let baseMultiplier = 1.0
//   
//   // 学院筛选影响
//   if (params.college) {
//     baseMultiplier *= 0.3
//   }
//   
//   // 学科筛选影响
//   if (params.discipline) {
//     baseMultiplier *= 0.4
//   }
//   
//   // 团队筛选影响
//   if (params.team) {
//     baseMultiplier *= 0.2
//   }
//   
//   // 导师筛选影响
//   if (params.teacherIds && params.teacherIds.length > 0) {
//     baseMultiplier *= (0.1 + params.teacherIds.length * 0.05)
//   }
//   
//   const data = timeRange.map(period => {
//     // 基础数据（更合理的分布）
//     const baseStandardCounts = [3, 6, 10, 15, 25] // 国际到地方/企业的标准数量
//     
//     // 应用筛选倍数
//     const standardCounts = baseStandardCounts.map(baseValue => {
//       const adjustedValue = Math.floor(baseValue * baseMultiplier)
//       const variation = Math.floor(adjustedValue * 0.2)
//       return Math.max(0, Math.floor(Math.random() * variation) + adjustedValue)
//     })
//     
//     return {
//       period,
//       counts: standardCounts,
//       totalCounts: standardCounts.reduce((a, b) => a + b, 0)
//     }
//   })
//   
//   return {
//     categories: ['国际标准', '国家标准', '行业标准', '地方标准', '企业标准'],
//     data: data,
//     colors: ['#e74c3c', '#f39c12', '#f1c40f', '#2ecc71', '#95a5a6']
//   }
// }

// 生成重大成果数据
const generateMajorAchievements = (params = {}) => {
  const achievements = [
    {
      year: '2024',
      title: '国家自然科学基金重大项目立项',
      type: '国家级项目',
      description: '成功获批国家自然科学基金重大项目"面向6G的智能无线通信理论与关键技术"，项目经费2800万元，将推动我国在6G通信技术方面的原创性突破。',
      impact: 5
    },
    {
      year: '2024',
      title: 'Science期刊封面文章',
      type: '顶级期刊',
      description: '在Science期刊发表封面文章"量子纠错码的深度学习优化方法"，该研究为量子计算的实用化提供了重要理论基础，引起国际学术界广泛关注。',
      impact: 5
    },
    {
      year: '2023',
      title: '国家重点研发计划项目获批',
      type: '国家级项目',
      description: '成功获批国家重点研发计划项目"新一代人工智能关键技术研究"，项目经费5000万元，标志着团队在人工智能领域的研究实力得到国家认可。',
      impact: 5
    },
    {
      year: '2023',
      title: 'IEEE Fellow荣誉',
      type: '国际学术荣誉',
      description: '团队首席科学家获选IEEE Fellow，以表彰其在人工智能领域的杰出贡献和国际影响力，提升了团队在国际学术界的声誉。',
      impact: 5
    },
    {
      year: '2023',
      title: '国际顶会最佳论文奖',
      type: '国际学术奖项',
      description: '在CVPR 2023国际顶级会议上获得最佳论文奖，研究成果"多模态大规模视觉理解框架"引领了计算机视觉领域的新方向。',
      impact: 5
    },
    {
      year: '2023',
      title: '中国专利金奖',
      type: '国家级奖项',
      description: '发明专利"基于深度学习的智能语音识别系统"获得中国专利金奖，该技术已在多个知名企业得到产业化应用，产生巨大经济价值。',
      impact: 4
    },
    {
      year: '2022',
      title: 'Nature期刊论文发表',
      type: '顶级期刊',
      description: '在Nature期刊发表重要研究成果"基于深度学习的量子计算优化算法"，该成果在量子计算领域产生重大影响，被引用超过200次。',
      impact: 5
    },
    {
      year: '2022',
      title: '国家科技进步一等奖',
      type: '国家级奖项',
      description: '团队"新型分布式计算架构及应用"项目获国家科技进步一等奖，成果已在多个重点行业实现规模化应用，产生显著经济和社会效益。',
      impact: 5
    },
    {
      year: '2022',
      title: 'ACM Fellow荣誉',
      type: '国际学术荣誉',
      description: '团队核心成员获选ACM Fellow，以表彰其在计算机科学领域的突出贡献，进一步提升了团队的国际学术地位。',
      impact: 4
    },
    {
      year: '2021',
      title: '国际标准制定',
      type: '国际标准',
      description: '主导制定国际标准ISO/IEC 23090-12，该标准成为多媒体编码领域的国际通用标准，提升了我国在国际标准制定中的话语权。',
      impact: 4
    },
    {
      year: '2021',
      title: '国家技术发明一等奖',
      type: '国家级奖项',
      description: '原创性发明"新型神经网络芯片架构"获国家技术发明一等奖，该技术打破了国外技术垄断，实现了自主可控的AI芯片产业化。',
      impact: 5
    },
    {
      year: '2020',
      title: 'Cell期刊重要发现',
      type: '顶级期刊',
      description: '在Cell期刊发表突破性研究成果"基于AI的蛋白质结构预测新方法"，为生命科学研究提供了重要工具，被Nature评为年度十大科学突破之一。',
      impact: 5
    },
    {
      year: '2020',
      title: '国家杰出青年基金获得者',
      type: '国家级人才',
      description: '团队青年骨干获得国家杰出青年科学基金支持，研究方向为"智能网络安全理论与技术"，为团队注入了新的创新活力。',
      impact: 4
    },
    {
      year: '2019',
      title: '国际合作重大项目',
      type: '国际合作',
      description: '与MIT、斯坦福大学共同承担国际重大合作项目"下一代互联网关键技术研究"，项目总经费1.2亿美元，提升了我国在国际科技合作中的地位。',
      impact: 4
    },
    {
      year: '2019',
      title: '长江学者特聘教授',
      type: '国家级人才',
      description: '团队负责人入选教育部长江学者特聘教授，研究领域为人工智能与机器学习，为团队发展奠定了坚实的人才基础。',
      impact: 3
    }
  ]
  
  // 根据时间范围过滤
  let filteredAchievements = achievements
  
  if (params.dateRange && params.dateRange.length === 2) {
    const [startDate, endDate] = params.dateRange
    const timeMode = params.timeMode || 'year'
    
    if (timeMode === 'year') {
      const startYear = parseInt(startDate)
      const endYear = parseInt(endDate)
      
      filteredAchievements = achievements.filter(achievement => {
        const achievementYear = parseInt(achievement.year)
        return achievementYear >= startYear && achievementYear <= endYear
      })
    } else if (timeMode === 'month') {
      const startYear = parseInt(startDate.split('-')[0])
      const startMonth = parseInt(startDate.split('-')[1])
      const endYear = parseInt(endDate.split('-')[0])
      const endMonth = parseInt(endDate.split('-')[1])
      
      filteredAchievements = achievements.filter(achievement => {
        const achievementYear = parseInt(achievement.year)
        // 简化处理：月份模式下也按年份过滤，实际应用中可以更精确
        return achievementYear >= startYear && achievementYear <= endYear
      })
    }
  }
  
  // 根据其他筛选条件调整成果数量
  let resultAchievements = filteredAchievements
  
  // 根据筛选条件调整成果数量
  if (params.college || params.discipline || params.team || (params.teacherIds && params.teacherIds.length > 0)) {
    // 计算筛选后的成果数量比例
    let achievementRatio = 1.0
    
    if (params.college) {
      achievementRatio *= 0.4 // 单个学院约40%的成果
    }
    
    if (params.discipline) {
      achievementRatio *= 0.5 // 单个学科约50%的成果
    }
    
    if (params.team) {
      achievementRatio *= 0.3 // 单个团队约30%的成果
    }
    
    if (params.teacherIds && params.teacherIds.length > 0) {
      achievementRatio *= (0.2 + params.teacherIds.length * 0.1) // 每个导师约10-30%的成果
    }
    
    // 计算应该返回的成果数量
    const targetCount = Math.max(1, Math.floor(resultAchievements.length * achievementRatio))
    
    // 随机选择指定数量的成果
    resultAchievements = resultAchievements
      .sort(() => Math.random() - 0.5) // 随机打乱
      .slice(0, targetCount)
  }
  
  // 按年份倒序排列
  return resultAchievements.sort((a, b) => parseInt(b.year) - parseInt(a.year))
}

// 生成筛选选项数据
const generateFilterOptions = () => {
  const colleges = [
    '信息与通信工程学院',
    '电子工程学院', 
    '计算机学院', 
    '软件学院', 
    '网络空间安全学院', 
    '人工智能学院', 
    '数字媒体与设计艺术学院',
    '集成电路学院',
    '智能工程与自动化学院',
    '经济管理学院',
    '理学院',
    '人文学院',
    '马克思主义学院'
  ]
  
  const disciplines = [
    '信息与通信工程',
    '电子科学与技术',
    '计算机科学与技术', 
    '软件工程', 
    '网络空间安全', 
    '人工智能', 
    '数字媒体技术',
    '集成电路科学与工程',
    '控制科学与工程',
    '管理科学与工程',
    '数学',
    '物理学',
    '统计学',
    '马克思主义理论'
  ]
  
  const teams = [
    '机器学习团队',
    '计算机视觉团队', 
    '自然语言处理团队', 
    '网络安全团队', 
    '大数据团队',
    '物联网团队',
    '区块链团队',
    '云计算团队',
    '嵌入式系统团队',
    '人机交互团队',
    '量子计算团队',
    '边缘计算团队',
    '5G/6G通信团队',
    '智能芯片团队'
  ]
  
  const teachers = Array.from({ length: 80 }, (_, i) => ({
    id: `teacher_${i + 1}`,
    name: Random.cname(),
    college: Random.pick(colleges),
    discipline: Random.pick(disciplines),
    team: Random.pick(teams),
    title: Random.pick(['教授', '副教授', '讲师'])
  }))
  
  return {
    colleges,
    disciplines,
    teams,
    teachers
  }
}

// 辅助函数：生成时间范围
const generateTimeRange = (params = {}) => {
  console.log('generateTimeRange 输入参数:', params)
  console.log('params.dateRange:', params.dateRange)
  console.log('params.dateRange类型:', typeof params.dateRange)
  console.log('params.dateRange是否为数组:', Array.isArray(params.dateRange))
  
  const timeMode = params.timeMode || 'year'
  const currentYear = new Date().getFullYear()
  console.log('时间模式:', timeMode, '当前年份:', currentYear)
  
  if (params.dateRange && params.dateRange.length === 2) {
    const [start, end] = params.dateRange
    console.log('时间范围:', start, '到', end)
    
    if (timeMode === 'year') {
      const startYear = parseInt(start)
      const endYear = parseInt(end)
      const years = []
      for (let year = startYear; year <= endYear; year++) {
        years.push(year.toString())
      }
      console.log('生成的年份范围:', years)
      return years
    } else {
      const [startYear, startMonth] = start.split('-').map(Number)
      const [endYear, endMonth] = end.split('-').map(Number)
      const months = []
      
      let currentYearLoop = startYear
      let currentMonth = startMonth
      
      while (currentYearLoop < endYear || (currentYearLoop === endYear && currentMonth <= endMonth)) {
        months.push(`${currentYearLoop}-${currentMonth.toString().padStart(2, '0')}`)
        currentMonth++
        if (currentMonth > 12) {
          currentMonth = 1
          currentYearLoop++
        }
      }
      console.log('生成的月份范围:', months)
      return months
    }
  }
  
  // 默认时间范围（2020-2024年）
  if (timeMode === 'year') {
    const years = []
    for (let year = 2020; year <= 2024; year++) {
      years.push(year.toString())
    }
    return years
  } else {
    const months = []
    for (let year = 2020; year <= 2024; year++) {
      for (let month = 1; month <= 12; month++) {
        months.push(`${year}-${month.toString().padStart(2, '0')}`)
      }
    }
    return months
  }
}

// Mock API 路由

// 群体概览统计接口（整合所有分布数据）
Mock.mock(/\/api\/group-profile\/overview-stats/, 'get', (options) => {
  const params = new URLSearchParams(options.url.split('?')[1])
  return {
    code: 200,
    message: '获取成功',
    data: generateGroupOverviewStats(Object.fromEntries(params))
  }
})

// 辅助函数：解析URL参数
const parseUrlParams = (url) => {
  console.log('parseUrlParams 输入URL:', url)
  const params = new URLSearchParams(url.split('?')[1])
  const result = {}
  
  console.log('URLSearchParams entries:')
  for (const [key, value] of params.entries()) {
    console.log(`  ${key}: ${value}`)
  }
  
  for (const [key, value] of params.entries()) {
    // 处理数组参数（如dateRange、teacherIds）
    if (key.includes('[]') || key.includes('%5B%5D')) {
      const cleanKey = key.replace('[]', '').replace('%5B%5D', '')
      if (!result[cleanKey]) {
        result[cleanKey] = []
      }
      result[cleanKey].push(value)
    } else {
      // 对于非数组参数，直接赋值
      result[key] = value
    }
  }
  
  // 特殊处理dateRange参数，确保它被正确解析为数组
  if (result.dateRange && typeof result.dateRange === 'string') {
    try {
      result.dateRange = JSON.parse(result.dateRange)
    } catch (e) {
      // 如果不是JSON格式，尝试按逗号分割
      result.dateRange = result.dateRange.split(',').map(item => item.trim())
    }
  }
  
  console.log('解析的URL参数:', result)
  return result
}

// 创新成果概览相关的 Mock API 路由（支持筛选）
Mock.mock(/\/api\/group-profile\/achievement\/papers/, 'get', (options) => {
  console.log('论文API原始URL:', options.url)
  const params = parseUrlParams(options.url)
  console.log('论文数据筛选参数:', params)
  console.log('dateRange参数:', params.dateRange)
  console.log('dateRange类型:', typeof params.dateRange)
  console.log('dateRange是否为数组:', Array.isArray(params.dateRange))
  console.log('timeMode参数:', params.timeMode)
  
  // 调用generateTimeRange并输出结果
  const timeRange = generateTimeRange(params)
  console.log('generateTimeRange返回的时间范围:', timeRange)
  
  return {
    code: 200,
    message: '获取成功',
    data: generateAchievementPaperData(params)
  }
})

Mock.mock(/\/api\/group-profile\/achievement\/projects/, 'get', (options) => {
  const params = parseUrlParams(options.url)
  console.log('项目数据筛选参数:', params)
  return {
    code: 200,
    message: '获取成功',
    data: generateAchievementProjectData(params)
  }
})

Mock.mock(/\/api\/group-profile\/achievement\/patents/, 'get', (options) => {
  const params = parseUrlParams(options.url)
  console.log('专利数据筛选参数:', params)
  return {
    code: 200,
    message: '获取成功',
    data: generateAchievementPatentData(params)
  }
})

Mock.mock(/\/api\/group-profile\/achievement\/competitions/, 'get', (options) => {
  const params = parseUrlParams(options.url)
  console.log('竞赛数据筛选参数:', params)
  return {
    code: 200,
    message: '获取成功',
    data: generateAchievementCompetitionData(params)
  }
})

Mock.mock(/\/api\/group-profile\/achievement\/standards/, 'get', (options) => {
  const params = parseUrlParams(options.url)
  console.log('标准数据筛选参数:', params)
  return {
    code: 200,
    message: '获取成功',
    data: generateAchievementStandardData(params)
  }
})

Mock.mock(/\/api\/group-profile\/achievement\/major-achievements/, 'get', (options) => {
  const params = parseUrlParams(options.url)
  console.log('重大成果筛选参数:', params)
  return {
    code: 200,
    message: '获取成功',
    data: generateMajorAchievements(params)
  }
})

Mock.mock(/\/api\/group-profile\/achievement\/filter-options/, 'get', () => {
  return {
    code: 200,
    message: '获取成功',
    data: generateFilterOptions()
  }
})

// ========================= 导师分数排序相关功能 =========================

// 导师分数排序相关的数据定义
const teacherRankingColleges = [
  '计算机学院', 
  '软件学院', 
  '网络空间安全学院', 
  '人工智能学院', 
  '数字媒体与设计艺术学院',
  '信息与通信工程学院',
  '电子工程学院',
  '理学院'
]

const teacherRankingDisciplines = [
  '计算机科学与技术',
  '软件工程',
  '网络空间安全',
  '人工智能',
  '数字媒体技术',
  '信息与通信工程',
  '电子工程',
  '数学与应用数学',
  '物理学',
  '统计学'
]

const teacherRankingTeams = [
  '机器学习团队',
  '计算机视觉团队',
  '自然语言处理团队',
  '网络安全团队',
  '大数据团队',
  '物联网团队',
  '区块链团队',
  '云计算团队',
  '嵌入式系统团队',
  '人机交互团队'
]

const teacherTitles = ['教授', '副教授', '讲师']

const teacherTimeRangeOptions = [
  { label: '近三年', value: '近三年' },
  { label: '近五年', value: '近五年' },
  { label: '近十年', value: '近十年' },
  { label: '全部', value: '全部' }
]

// 生成随机中文姓名（导师专用）
const generateTeacherChineseName = () => {
  const surnames = ['李', '王', '张', '刘', '陈', '杨', '赵', '黄', '周', '吴', '徐', '孙', '胡', '朱', '高', '林', '何', '郭', '马', '罗', '梁', '宋', '郑', '谢', '韩', '唐', '冯', '于', '董', '萧', '程', '曹', '袁', '邓', '许', '傅', '沈', '曾', '彭', '吕']
  const givenNames = ['伟', '芳', '娜', '敏', '静', '丽', '强', '磊', '洋', '勇', '艳', '杰', '涛', '明', '超', '秀', '英', '华', '慧', '巧', '美', '雪', '琪', '晶', '淑', '惠', '珠', '翠', '雅', '芝', '玉', '萍', '红', '娟', '蓉', '梅', '琳', '素', '云', '莲', '真', '环', '文', '新', '学', '军', '海', '民', '永', '波', '春', '亮', '建', '国', '志', '忠', '和', '祥', '才', '发', '武', '清', '飞', '彬', '富', '顺', '信', '子', '杰', '楠', '榕', '风', '航', '弘']
  
  const surname = surnames[Math.floor(Math.random() * surnames.length)]
  const givenName = givenNames[Math.floor(Math.random() * givenNames.length)]
  const secondName = Math.random() > 0.6 ? givenNames[Math.floor(Math.random() * givenNames.length)] : ''
  
  return surname + givenName + secondName
}

// 生成10位工号
const generateTeacherEmployeeId = () => {
  return Math.floor(1000000000 + Math.random() * 9000000000).toString()
}

// 生成分数（根据时间范围和职称调整基础分数）
const generateTeacherScore = (title, timeRange) => {
  let baseScore = 60
  
  // 根据职称调整基础分数
  if (title === '教授') baseScore = 75
  else if (title === '副教授') baseScore = 68
  else if (title === '讲师') baseScore = 62
  
  // 根据时间范围调整分数（时间越长，累积成果越多）
  if (timeRange === '全部') baseScore += 8
  else if (timeRange === '近十年') baseScore += 6
  else if (timeRange === '近五年') baseScore += 3
  
  // 添加随机波动（±15分）
  const variation = Math.floor(Math.random() * 31) - 15
  let score = baseScore + variation
  
  // 确保分数在合理范围内（40-100）
  score = Math.max(40, Math.min(100, score))
  
  return score
}

// 生成导师数据
const generateTeacherRankingData = (count = 120, params = {}) => {
  const teachers = []
  
  for (let i = 0; i < count; i++) {
    const title = Random.pick(teacherTitles)
    const college = Random.pick(teacherRankingColleges)
    const discipline = Random.pick(teacherRankingDisciplines)
    const team = Random.pick(teacherRankingTeams)
    const timeRange = params.timeRange || '近三年'
    
    // 生成三个维度的分数
    const researchScore = generateTeacherScore(title, timeRange)
    const teachingScore = generateTeacherScore(title, timeRange)
    // 综合评分是科研力和培养力的加权平均（科研60%，培养40%）
    const comprehensiveScore = Math.round(researchScore * 0.6 + teachingScore * 0.4)
    
    teachers.push({
      id: `teacher_${i}`,
      employeeId: generateTeacherEmployeeId(),
      name: generateTeacherChineseName(),
      title,
      college,
      discipline,
      team,
      comprehensiveScore,
      researchScore,
      teachingScore
    })
  }
  
  return teachers
}

// 根据参数筛选教师数据
const filterTeacherRankingData = (teachers, params) => {
  let filtered = [...teachers]
  
  if (params.college) {
    filtered = filtered.filter(teacher => teacher.college === params.college)
  }
  
  if (params.discipline) {
    filtered = filtered.filter(teacher => teacher.discipline === params.discipline)
  }
  
  if (params.team) {
    filtered = filtered.filter(teacher => teacher.team === params.team)
  }
  
  if (params.teacherName) {
    filtered = filtered.filter(teacher => teacher.name === params.teacherName)
  }
  
  return filtered
}

// 对教师数据进行排序
const sortTeacherRankingData = (teachers, params) => {
  const sortBy = params.sortBy || 'comprehensiveScore'
  const sortOrder = params.sortOrder || 'desc'
  
  return teachers.sort((a, b) => {
    const aValue = a[sortBy]
    const bValue = b[sortBy]
    
    if (sortOrder === 'asc') {
      return aValue - bValue
    } else {
      return bValue - aValue
    }
  })
}

// 对教师数据进行分页
const paginateTeacherRankingData = (teachers, params) => {
  const page = parseInt(params.page) || 1
  const pageSize = parseInt(params.pageSize) || 20
  
  const start = (page - 1) * pageSize
  const end = start + pageSize
  
  return {
    list: teachers.slice(start, end),
    total: teachers.length,
    page,
    pageSize,
    totalPages: Math.ceil(teachers.length / pageSize)
  }
}

// 生成导师分数排序数据
const generateTeacherScoreRanking = (params = {}) => {
  // 生成基础教师数据
  const allTeachers = generateTeacherRankingData(120, params)
  
  // 根据参数筛选
  const filteredTeachers = filterTeacherRankingData(allTeachers, params)
  
  // 排序
  const sortedTeachers = sortTeacherRankingData(filteredTeachers, params)
  
  // 分页
  const paginatedData = paginateTeacherRankingData(sortedTeachers, params)
  
  // 计算统计信息
  const totalTeachers = filteredTeachers.length
  const averageComprehensiveScore = totalTeachers > 0 
    ? (filteredTeachers.reduce((sum, teacher) => sum + teacher.comprehensiveScore, 0) / totalTeachers).toFixed(1)
    : '0'
  const averageResearchScore = totalTeachers > 0
    ? (filteredTeachers.reduce((sum, teacher) => sum + teacher.researchScore, 0) / totalTeachers).toFixed(1)
    : '0'
  const averageTeachingScore = totalTeachers > 0
    ? (filteredTeachers.reduce((sum, teacher) => sum + teacher.teachingScore, 0) / totalTeachers).toFixed(1)
    : '0'
  
  return {
    ...paginatedData,
    statistics: {
      totalTeachers,
      averageComprehensiveScore,
      averageResearchScore,
      averageTeachingScore
    }
  }
}

// 生成导师分数排序筛选选项数据
const generateTeacherRankingFilterOptions = () => {
  // 生成一些示例导师数据
  const teachers = generateTeacherRankingData(50)
  
  return {
    colleges: teacherRankingColleges,
    disciplines: teacherRankingDisciplines,
    teams: teacherRankingTeams,
    timeRangeOptions: teacherTimeRangeOptions,
    teachers: teachers.map(teacher => ({
      id: teacher.id,
      name: teacher.name,
      college: teacher.college,
      discipline: teacher.discipline,
      team: teacher.team,
      title: teacher.title
    }))
  }
}



// 导师分数排序相关的 Mock API 路由
Mock.mock(/\/api\/group-profile\/teacher-score-ranking/, 'get', (options) => {
  const url = new URL(options.url, 'http://localhost')
  const params = Object.fromEntries(url.searchParams.entries())
  
  return {
    code: 200,
    message: '获取成功',
    data: generateTeacherScoreRanking(params)
  }
})

Mock.mock(/\/api\/group-profile\/teacher-ranking-filter-options/, 'get', () => {
  return {
    code: 200,
    message: '获取成功',
    data: generateTeacherRankingFilterOptions()
  }
})

 

// ========================= 导师合作网络相关功能 =========================

// 生成中文姓名
const generateChineseName = () => {
  const surnames = ['李', '王', '张', '刘', '陈', '杨', '赵', '黄', '周', '吴', '徐', '孙', '胡', '朱', '高', '林', '何', '郭', '马', '罗', '梁', '宋', '郑', '谢', '韩', '唐', '冯', '于', '董', '萧', '程', '曹', '袁', '邓', '许', '傅', '沈', '曾', '彭', '吕']
  const givenNames = ['伟', '芳', '娜', '敏', '静', '丽', '强', '磊', '洋', '勇', '艳', '杰', '涛', '明', '超', '秀', '英', '华', '慧', '巧', '美', '雪', '琪', '晶', '淑', '惠', '珠', '翠', '雅', '芝', '玉', '萍', '红', '娟', '蓉', '梅', '琳', '素', '云', '莲', '真', '环', '文', '新', '学', '军', '海', '民', '永', '波', '春', '亮', '建', '国', '志', '忠', '和', '祥', '才', '发', '武', '清', '飞', '彬', '富', '顺', '信', '子', '杰', '楠', '榕', '风', '航', '弘']
  
  const surname = surnames[Math.floor(Math.random() * surnames.length)]
  const givenName = givenNames[Math.floor(Math.random() * givenNames.length)]
  const secondName = Math.random() > 0.6 ? givenNames[Math.floor(Math.random() * givenNames.length)] : ''
  
  return surname + givenName + secondName
}

// 生成合作项目名称
const generateCooperationName = (type) => {
  const paperTitles = [
    '基于深度学习的', '人工智能在', '大数据分析', '机器学习算法', '计算机视觉', 
    '自然语言处理', '区块链技术', '物联网应用', '云计算架构', '边缘计算'
  ]
  const paperSuffixes = [
    '研究与应用', '关键技术研究', '系统设计与实现', '优化算法研究', '性能分析',
    '安全机制研究', '模型构建', '实验验证', '理论分析', '应用探索'
  ]
  
  const patentTitles = [
    '一种基于', '多功能', '智能化', '自动化', '高效率', 
    '新型', '便携式', '无线', '多媒体', '集成式'
  ]
  const patentSuffixes = [
    '数据处理方法', '控制系统', '检测装置', '传感器', '算法优化方法',
    '图像识别系统', '通信协议', '存储结构', '计算方法', '监控系统'
  ]
  
  const projectTitles = [
    '国家自然科学基金', '教育部人文社科', '科技部重点研发', '省自然科学基金', 
    '市科技局项目', '校企合作项目', '横向课题', '产学研合作'
  ]
  const projectSuffixes = [
    '关键技术研究', '产业化应用', '创新平台建设', '人才培养', '技术转移',
    '标准制定', '示范应用', '成果转化', '技术攻关', '应用推广'
  ]
  
  switch(type) {
    case 'paper':
      return paperTitles[Math.floor(Math.random() * paperTitles.length)] + 
             paperSuffixes[Math.floor(Math.random() * paperSuffixes.length)]
    case 'patent':
      return patentTitles[Math.floor(Math.random() * patentTitles.length)] + 
             patentSuffixes[Math.floor(Math.random() * patentSuffixes.length)]
    case 'project':
      return projectTitles[Math.floor(Math.random() * projectTitles.length)] + 
             projectSuffixes[Math.floor(Math.random() * projectSuffixes.length)]
    default:
      return '未知项目'
  }
}

// 生成随机月份
const generateRandomMonth = (year) => {
  const month = Math.floor(Math.random() * 12) + 1
  return `${year}-${month.toString().padStart(2, '0')}`
}

// 生成导师合作网络基础数据
const generateNetworkBaseData = () => {
  const colleges = ['计算机学院', '软件学院', '网络空间安全学院', '人工智能学院', '数字媒体与设计艺术学院']
  
  const disciplines = [
    '计算机科学与技术', 
    '软件工程', 
    '网络空间安全', 
    '人工智能', 
    '数据科学与大数据技术',
    '物联网工程',
    '信息安全',
    '数字媒体技术',
    '计算机应用技术',
    '信息与通信工程',
    '控制科学与工程',
    '电子信息工程',
    '智能科学与技术',
    '区块链工程',
    '虚拟现实技术'
  ]
  
  const teams = ['机器学习团队', '计算机视觉团队', '自然语言处理团队', '网络安全团队', '大数据团队', '物联网团队', '区块链团队', '云计算团队']
  
  // 生成导师数据
  const teacherCount = 50
  const teachers = []
  
  for (let i = 0; i < teacherCount; i++) {
    const college = colleges[Math.floor(Math.random() * colleges.length)]
    const discipline = disciplines[Math.floor(Math.random() * disciplines.length)]
    
    teachers.push({
      id: `teacher_${i}`,
      name: generateChineseName(),
      college: college,
      discipline: discipline,
      team: teams[Math.floor(Math.random() * teams.length)],
      title: ['教授', '副教授', '讲师'][Math.floor(Math.random() * 3)]
    })
  }
  
  return {
    colleges,
    disciplines, 
    teams,
    teachers
  }
}

// 生成导师合作关系数据
const generateNetworkCooperationData = () => {
  const baseData = generateNetworkBaseData()
  const cooperations = []
  const cooperationCount = 200
  
  for (let i = 0; i < cooperationCount; i++) {
    const type = ['paper', 'patent', 'project'][Math.floor(Math.random() * 3)]
    const teacherIds = []
    
    // 每个合作项目涉及2-4个导师
    const collaboratorCount = 2 + Math.floor(Math.random() * 3)
    while (teacherIds.length < collaboratorCount) {
      const teacherId = `teacher_${Math.floor(Math.random() * baseData.teachers.length)}`
      if (!teacherIds.includes(teacherId)) {
        teacherIds.push(teacherId)
      }
    }
    
    // 生成随机年份和月份（2010-2024年范围）
    const year = 2010 + Math.floor(Math.random() * 15)
    const month = generateRandomMonth(year)
    
    cooperations.push({
      id: `cooperation_${i}`,
      name: generateCooperationName(type),
      type: type,
      teachers: teacherIds,
      year: year,
      month: month
    })
  }
  
  return {
    ...baseData,
    cooperations
  }
}

// 群体概览统计相关的 Mock API 路由
Mock.mock(/\/api\/group-profile\/overview-stats/, 'get', () => {
  return {
    code: 200,
    message: '获取成功',
    data: generateGroupOverviewStats()
  }
})

// 创新成果相关的 Mock API 路由 - 已注释，使用上面的支持筛选的版本
// Mock.mock(/\/api\/group-profile\/achievement\/papers/, 'get', () => {
//   return {
//     code: 200,
//     message: '获取成功',
//     data: generateAchievementPaperData()
//   }
// })

// Mock.mock(/\/api\/group-profile\/achievement\/projects/, 'get', () => {
//   return {
//     code: 200,
//     message: '获取成功',
//     data: generateAchievementProjectData()
//   }
// })

// Mock.mock(/\/api\/group-profile\/achievement\/patents/, 'get', () => {
//   return {
//     code: 200,
//     message: '获取成功',
//     data: generateAchievementPatentData()
//   }
// })

// Mock.mock(/\/api\/group-profile\/achievement\/competitions/, 'get', () => {
//   return {
//     code: 200,
//     message: '获取成功',
//     data: generateAchievementCompetitionData()
//   }
// })

// Mock.mock(/\/api\/group-profile\/achievement\/standards/, 'get', () => {
//   return {
//     code: 200,
//     message: '获取成功',
//     data: generateAchievementStandardData()
//   }
// })

Mock.mock(/\/api\/group-profile\/achievement\/major-achievements/, 'get', () => {
  return {
    code: 200,
    message: '获取成功',
    data: generateMajorAchievements()
  }
})

Mock.mock(/\/api\/group-profile\/achievement\/filter-options/, 'get', () => {
  return {
    code: 200,
    message: '获取成功',
    data: generateFilterOptions()
  }
})

// 导师分数排序相关的 Mock API 路由
Mock.mock(/\/api\/group-profile\/teacher-score-ranking/, 'get', () => {
  return {
    code: 200,
    message: '获取成功',
    data: generateTeacherScoreRanking()
  }
})

Mock.mock(/\/api\/group-profile\/teacher-ranking-filter-options/, 'get', () => {
  return {
    code: 200,
    message: '获取成功',
    data: generateTeacherRankingFilterOptions()
  }
})

// 导师合作网络相关的 Mock API 路由
Mock.mock(/\/api\/group-profile\/network\/base-data/, 'get', () => {
  return {
    code: 200,
    message: '获取成功',
    data: generateNetworkBaseData()
  }
})

Mock.mock(/\/api\/group-profile\/network\/cooperation-data/, 'get', () => {
  return {
    code: 200,
    message: '获取成功',
    data: generateNetworkCooperationData()
  }
}) 