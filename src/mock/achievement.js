import Mock from 'mockjs'

const Random = Mock.Random

// 影响力网络数据 - 用于影响力图谱
const generateInfluenceNetwork = () => {
  const categories = [
    { name: '本人' },
    { name: '导师/学长' },
    { name: '同级同学' },
    { name: '学弟学妹' }
  ]

  // 完整人名池，确保不重复
  const fullNames = {
    mentors: ['张志明教授', '李慧敏博士', '王建国学长', '陈思雨导师', '刘晓东教授', '赵雪莲博士'],
    peers: ['马文华', '周静怡', '孙志强', '吴美玲', '郑凯旋', '胡晓燕', '林志豪', '何雅文'],
    juniors: ['黄子轩', '罗思涵', '许伟杰', '邓雨萱', '蔡明昊', '梁诗琪', '谢君豪', '苏倩雯']
  }

  // 生成节点数据
  const nodes = [
    { 
      id: 'me', 
      name: '我', 
      category: 0, 
      symbolSize: Random.integer(28, 35), 
      x: 0, 
      y: 0,
      influence: Random.integer(85, 95),
      achievements: Random.integer(15, 25)
    }
  ]

  // 随机选择不重复的名字
  const selectedMentors = Random.shuffle(fullNames.mentors).slice(0, Random.integer(3, 5))
  const selectedPeers = Random.shuffle(fullNames.peers).slice(0, Random.integer(3, 5))
  const selectedJuniors = Random.shuffle(fullNames.juniors).slice(0, Random.integer(2, 4))

  // 生成导师/学长节点
  selectedMentors.forEach((name, i) => {
    nodes.push({
      id: `mentor${i + 1}`,
      name: name,
      category: 1,
      symbolSize: Random.integer(22, 28),
      x: Random.integer(-120, 120),
      y: Random.integer(40, 100),
      influence: Random.integer(80, 95),
      achievements: Random.integer(20, 40),
      title: name.includes('教授') ? '教授' : name.includes('博士') ? '博士研究生' : '优秀学长',
      research: Random.pick(['人工智能', '数据挖掘', '机器学习', '软件工程', '网络安全', '计算机视觉']),
      papers: Random.integer(name.includes('教授') ? 30 : 8, name.includes('教授') ? 60 : 20),
      citations: Random.integer(name.includes('教授') ? 800 : 150, name.includes('教授') ? 1500 : 400)
    })
  })

  // 生成同级同学节点
  selectedPeers.forEach((name, i) => {
    nodes.push({
      id: `peer${i + 1}`,
      name: name,
      category: 2,
      symbolSize: Random.integer(16, 22),
      x: Random.integer(-100, 100),
      y: Random.integer(-80, 80),
      influence: Random.integer(65, 85),
      achievements: Random.integer(8, 18),
      title: '硕士研究生',
      research: Random.pick(['自然语言处理', '图像处理', '算法优化', '系统架构', '前端开发', '后端开发']),
      papers: Random.integer(3, 10),
      citations: Random.integer(50, 200)
    })
  })

  // 生成学弟学妹节点
  selectedJuniors.forEach((name, i) => {
    nodes.push({
      id: `junior${i + 1}`,
      name: name,
      category: 3,
      symbolSize: Random.integer(12, 18),
      x: Random.integer(-100, 100),
      y: Random.integer(-80, 40),
      influence: Random.integer(45, 75),
      achievements: Random.integer(3, 12),
      title: '本科生/硕士一年级',
      research: Random.pick(['Web开发', '移动应用', '数据分析', '游戏开发', '嵌入式系统', 'UI设计']),
      papers: Random.integer(0, 3),
      citations: Random.integer(0, 50)
    })
  })

  // 生成连接数据
  const links = []
  
  // 我与其他人的连接（生成影响强度）
  nodes.forEach(node => {
    if (node.id !== 'me') {
      const strength = Random.float(0.3, 0.9, 1, 1)
      links.push({
        source: 'me',
        target: node.id,
        value: strength,
        lineStyle: {
          width: Math.max(1, strength * 8),
          opacity: 0.6 + strength * 0.4
        }
      })
    }
  })

  // 随机生成其他节点间的连接
  for (let i = 0; i < Random.integer(3, 8); i++) {
    const sourceNode = Random.pick(nodes.filter(n => n.id !== 'me'))
    const targetNode = Random.pick(nodes.filter(n => n.id !== 'me' && n.id !== sourceNode.id))
    
    // 避免重复连接
    const existingLink = links.find(link => 
      (link.source === sourceNode.id && link.target === targetNode.id) ||
      (link.source === targetNode.id && link.target === sourceNode.id)
    )
    
    if (!existingLink) {
      const strength = Random.float(0.2, 0.6, 1, 1)
      links.push({
        source: sourceNode.id,
        target: targetNode.id,
        value: strength,
        lineStyle: {
          width: Math.max(1, strength * 6),
          opacity: 0.4 + strength * 0.3
        }
      })
    }
  }

  return {
    nodes,
    links,
    categories
  }
}

// 影响力指标数据
const influenceMetrics = {
  directInfluence: Random.integer(3, 8),
  indirectInfluence: Random.integer(8, 20),
  influenceIndex: Random.integer(72, 92)
}

// // 模范特征数据 - 用于行为分析
// const modelTraits = [
//   {
//     title: '科研硬实力',
//     description: '高质量论文产出，参与重要科研项目',
//     score: Random.integer(85, 98),
//     color: '#FF6B6B',
//     icon: 'el-icon-star-on'
//   },
//   {
//     title: '成果转化力',
//     description: '技术成果产业化，竞赛获奖能力强',
//     score: Random.integer(80, 95),
//     color: '#4ECDC4',
//     icon: 'el-icon-magic-stick'
//   },
//   {
//     title: '团队软实力',
//     description: '领导力突出，志愿服务贡献度高',
//     score: Random.integer(78, 92),
//     color: '#45B7D1',
//     icon: 'el-icon-user-solid'
//   },
//   {
//     title: '职业发展力',
//     description: '职业规划清晰，能力匹配度高',
//     score: Random.integer(75, 90),
//     color: '#96CEB4',
//     icon: 'el-icon-aim'
//   },
//   {
//     title: '身心平衡力',
//     description: '心理韧性强，课余活动丰富',
//     score: Random.integer(82, 96),
//     color: '#FFEAA7',
//     icon: 'el-icon-scale'
//   },
//   {
//     title: '品德模范力',
//     description: '荣誉称号多，品德表现突出',
//     score: Random.integer(88, 98),
//     color: '#DDA0DD',
//     icon: 'el-icon-medal'
//   }
// ]

// 辐射效应数据
const radiationData = {
  categories: ['直接影响', '二度影响', '三度影响'],
  values: [
    Random.integer(3, 8),
    Random.integer(6, 15),
    Random.integer(4, 12)
  ]
}

// 推荐导师数据 - 基于影响力网络中与"我"影响强度最高的人
const generateRecommendedMentors = (networkData) => {
  // 获取与"我"相连的所有链接，按影响强度排序
  const myConnections = networkData.links
    .filter(link => link.source === 'me')
    .sort((a, b) => b.value - a.value) // 按影响强度降序排序
    .slice(0, Random.integer(3, 5)) // 取前3-5个

  // 基于这些连接生成推荐导师
  return myConnections.map(connection => {
    const targetNode = networkData.nodes.find(node => node.id === connection.target)
    
    // 生成标签
    const generateTags = (node) => {
      const baseTags = []
      
      // 基础标签 - 基于类别
      if (node.category === 1) { // 导师/学长
        baseTags.push('学术指导', '经验丰富')
        if (node.name.includes('教授')) {
          baseTags.push('学术权威')
        } else if (node.name.includes('博士')) {
          baseTags.push('深度研究')
        } else {
          baseTags.push('学长引领')
        }
      } else if (node.category === 2) { // 同级同学
        baseTags.push('同龄交流', '共同成长')
        // 随机添加一个额外标签
        if (Random.boolean()) {
          baseTags.push('互助学习')
        }
      } else if (node.category === 3) { // 学弟学妹
        baseTags.push('传承知识', '互相学习')
        // 随机添加一个额外标签
        if (Random.boolean()) {
          baseTags.push('新生力量')
        }
      }
      
      // 添加研究方向标签
      if (node.research) {
        baseTags.push(node.research)
      }
      
      // 随机确定最终标签数量（4-5个）
      const targetCount = Random.integer(4, 5)
      
      // 如果标签不够，从通用标签池中随机添加
      const additionalTags = ['学术交流', '知识共享', '榜样力量', '合作研究', '思维碰撞', '创新思维', '学术热情']
      while (baseTags.length < targetCount) {
        const availableTags = additionalTags.filter(tag => !baseTags.includes(tag))
        if (availableTags.length > 0) {
          const randomTag = Random.pick(availableTags)
          baseTags.push(randomTag)
        } else {
          break
        }
      }
      
      // 如果标签太多，随机移除一些（保持至少4个）
      while (baseTags.length > targetCount) {
        baseTags.pop()
      }
      
      return baseTags
    }

    return {
      name: targetNode.name,
      title: targetNode.title || '研究学者',
      research: targetNode.research || '跨学科研究',
      papers: targetNode.papers || Random.integer(5, 15),
      citations: targetNode.citations || Random.integer(100, 300),
      tags: generateTags(targetNode),
      avatar: '', // 可以设置头像URL
      matchRate: Math.round(connection.value * 100), // 基于影响强度计算匹配度
      modelPowerIndex: Random.float(7.2, 9.8, 1, 1), // 模范力指数 7.2-9.8
      influencedPeople: Random.integer(8, 45), // 影响人数 8-45人
      influence: connection.value > 0.7 ? '极高' : connection.value > 0.5 ? '高' : '中等',
      connectionStrength: connection.value, // 保存原始影响强度用于排序
      profile: {
        research: targetNode.research || '跨学科研究',
        papers: targetNode.papers || Random.integer(5, 15),
        citations: targetNode.citations || Random.integer(100, 300)
      }
    }
  })
}

// 结对收益数据
const pairingBenefits = [
  {
    title: '学术指导',
    description: '获得专业的学术研究指导和建议',
    icon: 'el-icon-reading',
    color: '#4CAF50'
  },
  {
    title: '经验分享',
    description: '学习成功的科研经验和方法',
    icon: 'el-icon-share',
    color: '#2196F3'
  },
  {
    title: '网络扩展',
    description: '扩大学术社交网络和合作机会',
    icon: 'el-icon-connection',
    color: '#FF9800'
  },
  {
    title: '心理支持',
    description: '获得情感支持和心理鼓励',
    icon: 'el-icon-medal',
    color: '#9C27B0'
  },
  {
    title: '资源共享',
    description: '共享学术资源和研究平台',
    icon: 'el-icon-folder-opened',
    color: '#FF5722'
  },
  {
    title: '职业规划',
    description: '获得职业发展建议和规划指导',
    icon: 'el-icon-map-location',
    color: '#009688'
  }
]

// 生成所有数据
const influenceNetworkData = generateInfluenceNetwork()
const recommendedMentors = generateRecommendedMentors(influenceNetworkData)

// Mock API接口
Mock.mock('/api/achievement/influence-network', 'get', influenceNetworkData)
Mock.mock('/api/achievement/influence-metrics', 'get', influenceMetrics)
// Mock.mock('/api/achievement/model-traits', 'get', modelTraits)
Mock.mock('/api/achievement/radiation-data', 'get', radiationData)
Mock.mock('/api/achievement/recommended-mentors', 'get', recommendedMentors)
Mock.mock('/api/achievement/pairing-benefits', 'get', pairingBenefits)

export default {
  influenceNetworkData,
  influenceMetrics,
//   modelTraits,
  radiationData,
  recommendedMentors,
  pairingBenefits
} 