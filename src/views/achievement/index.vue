<template>
  <div class="achievement-container">
    <!-- 页面头部 -->
    <div class="page-header">
      <div class="header-content">
        <h2>成就勋章社区</h2>
        <p>探索你的学术宇宙，连接榜样力量</p>
      </div>
      <div class="achievement-stats">
        <div class="stat-item">
          <span class="stat-value">{{ userAchievements.totalMedals }}</span>
          <span class="stat-label">获得勋章</span>
        </div>
        <div class="stat-item">
          <span class="stat-value">{{ userAchievements.totalScore }}</span>
          <span class="stat-label">荣誉积分</span>
        </div>
        <!-- <div class="stat-item">
          <span class="stat-value">{{ userAchievements.rank }}</span>
          <span class="stat-label">社区排名</span>
        </div> -->
      </div>
      <!-- 调试信息 - 开发环境显示 -->
      <!-- <div v-if="!loading" style="font-size: 12px; color: #666; margin-top: 10px;">
        数据状态: {{ dashboardData.detailedPowers ? '已加载' : '未加载' }} | 
        勋章数量: {{ allMedalsData.length }} | 
        universeView: {{ universeView }} | 
        loading: {{ loading }}
      </div> -->
    </div>

    <!-- 主要内容区域 -->
    <div class="main-content">
      <!-- 加载状态 -->
      <div 
        v-if="loading" 
        v-loading="loading"
        element-loading-text="正在加载成就数据..."
        element-loading-background="rgba(255, 255, 255, 0.8)"
        class="loading-container"
        style="min-height: 400px; border-radius: 12px; background: rgba(255, 255, 255, 0.95);"
      >
      </div>
      
      <!-- 勋章墙可视化 - 宇宙探索主题 -->
      <div v-else class="universe-section">
        <div class="section-header">
          <div class="header-content">
            <h3>勋章宇宙</h3>
            <p>每一颗星球代表一项荣誉，半径反映稀缺性，亮度代表程度价值</p>
          </div>
          <div class="view-controls">
            <el-radio-group v-model="universeView" size="small">
              <el-radio-button label="all">我的勋章库</el-radio-button>
              <el-radio-button label="sixPowers">查看全部勋章</el-radio-button>
              <!-- <el-radio-button label="honors">荣誉星云</el-radio-button> -->
            </el-radio-group>
          </div>
        </div>
        
        <div class="universe-container">
          <!-- 宇宙图表视图 -->
          <div v-if="universeView === 'all'" class="universe-chart">
            <v-chart 
              :option="universeChartOption" 
              autoresize 
              @click="handleMedalClick"
              style="height: 500px;"
            />
          </div>
          
          <!-- 勋章列表视图 -->
          <div v-if="universeView === 'sixPowers'" class="medals-grid">
            <div class="medals-container">
              <!-- 调试信息 -->
              <div v-if="allMedalsData.length === 0" style="text-align: center; padding: 40px; color: #999;">
                暂无勋章数据，正在加载中...
                <br>
                <small>Debug: dashboardData={{ !!dashboardData.detailedPowers }}, sixPowersData={{ !!dashboardData.sixPowersData }}</small>
              </div>
              
              <div v-for="(medal, index) in allMedalsData" :key="index" class="medal-card" @click="handleMedalCardClick(medal)">
                <div class="medal-card-header">
                  <div class="medal-icon" :style="{ 
                    backgroundColor: medal.color,
                    boxShadow: `0 0 ${awardLevels[medal.awardLevel]?.glow || 15}px ${medal.color}` 
                  }">
                    <i :class="medal.icon"></i>
                  </div>
                  <div class="medal-badge" :class="`badge-${medal.awardLevel}`">
                    {{ medal.awardLevel === 'bronze' ? '铜' : 
                       medal.awardLevel === 'silver' ? '银' : 
                       medal.awardLevel === 'gold' ? '金' : 
                       medal.awardLevel === 'special' ? '特' : medal.awardLevel }}
                  </div>
                </div>
                <div class="medal-card-content">
                  <h5>{{ medal.name }}</h5>
                  <p class="medal-category">{{ medal.category }}</p>
                  <p class="medal-metric">{{ medal.metric }}</p>
                  <div class="medal-points">+{{ medal.points }}分</div>
                </div>
              </div>
            </div>
          </div>
          
          <!-- 宇宙导航面板 - 只在宇宙视图显示 -->
          <div v-if="universeView === 'all'" class="universe-legend">
            <h4>六力星座</h4>
            <div class="legend-items">
              <div v-for="(power, index) in sixPowersLegend" :key="index" class="legend-item">
                <div class="legend-symbol constellation" :style="{ backgroundColor: power.color }"></div>
                <span>{{ power.name }}</span>
              </div>
            </div>
            
            <!-- <h4>发光强度</h4>
            <div class="legend-items">
              <div v-for="(awardLevel, key) in awardLevels" :key="key" class="legend-item">
                <div class="legend-symbol glow-indicator" :style="{ 
                  backgroundColor: '#666666',
                  boxShadow: `0 0 ${awardLevel.glow}px #666666`,
                  width: `${awardLevel.size * 0.6}px`,
                  height: `${awardLevel.size * 0.6}px`
                }"></div>
                <span>{{ awardLevel.name }}</span>
              </div>
            </div> -->
          </div>

          <!-- 勋章统计面板 - 只在勋章列表视图显示 -->
          <div v-if="universeView === 'sixPowers'" class="medals-stats">
            <el-card>
              <template #header>
                <h4>勋章统计</h4>
              </template>
              <div class="stats-grid">
                <div class="stat-item">
                  <span class="stat-label">特殊荣誉</span>
                  <span class="stat-value special">{{ getMedalCountByLevel('special') }}</span>
                </div>
                <div class="stat-item">
                  <span class="stat-label">金质奖项</span>
                  <span class="stat-value gold">{{ getMedalCountByLevel('gold') }}</span>
                </div>
                <div class="stat-item">
                  <span class="stat-label">银质奖项</span>
                  <span class="stat-value silver">{{ getMedalCountByLevel('silver') }}</span>
                </div>
                <div class="stat-item">
                  <span class="stat-label">铜质奖项</span>
                  <span class="stat-value bronze">{{ getMedalCountByLevel('bronze') }}</span>
                </div>
              </div>
              <div class="category-stats">
                <h5>按类别统计</h5>
                <div v-for="(power, index) in sixPowersLegend" :key="index" class="category-item">
                  <div class="category-color" :style="{ backgroundColor: power.color }"></div>
                  <span class="category-name">{{ power.name }}</span>
                  <span class="category-count">{{ getMedalCountByCategory(power.name) }}枚</span>
                </div>
              </div>
            </el-card>
          </div>
        </div>
      </div>

      <!-- 榜样影响力网络 -->
      <div class="influence-section" style="margin-top: 24px;">
        <div class="section-header">
          <div class="header-content">
            <h3>榜样影响力网络与榜样结对</h3>
            <p>连接高模范力学生，构建学术共同体</p>
          </div>
          <!-- 调试信息 -->
          <!-- <div style="font-size: 12px; color: #999; margin-top: 5px;">
            Debug - loading: {{ loading }}, networkData: {{ !!achievementData.influenceNetworkData }}, mentors: {{ recommendedMentors.length }}
          </div> -->
        </div>

        <!-- 影响力网络图谱和推荐结对 -->
        <div class="influence-network-container">
          <!-- 影响力图谱 -->
          <el-card class="network-section-card">
            <template #header>
              <h4>榜样影响力网络</h4>
            </template>
            <div class="network-chart">
              <v-chart 
                :option="networkChartOption" 
                autoresize 
                @click="handleNodeClick"
                style="height: 400px;"
              />
            </div>
          </el-card>
          
          <!-- 榜样结对推荐 -->
          <el-card class="pairing-section-card">
            <template #header>
              <h4>为您推荐的榜样结对计划</h4>
            </template>
            <div class="mentor-cards-container">
              <div class="mentor-cards" :class="recommendedMentors.length <= 3 ? 'cards-fit-container' : 'cards-scroll'">
                <el-card v-for="(mentor, index) in recommendedMentors" :key="index" class="mentor-card">
                  <div class="mentor-header">
                    <el-avatar :size="60" :src="mentor.avatar">{{ mentor.name[0] }}</el-avatar>
                    <div class="mentor-info">
                      <h5>{{ mentor.name }}</h5>
                      <p>{{ mentor.title }}</p>
                      <div class="mentor-tags">
                        <el-tag v-for="tag in mentor.tags" :key="tag" size="small">{{ tag }}</el-tag>
                      </div>
                    </div>
                  </div>
                  <div class="mentor-stats">
                    <div class="stat">
                      <span class="stat-label">模范力指数:</span>
                      <span class="stat-value">{{ mentor.modelPowerIndex }}</span>
                    </div>
                    <div class="stat">
                      <span class="stat-label">影响人数:</span>
                      <span class="stat-value">{{ mentor.influencedPeople }}</span>
                    </div>
                    <div class="stat">
                      <span class="stat-label">匹配度:</span>
                      <span class="stat-value">{{ mentor.matchRate }}%</span>
                    </div>
                  </div>
                  <div class="mentor-actions">
                    <el-button type="primary" size="small" @click="requestPairing(mentor)">
                      申请结对
                    </el-button>
                    <!-- <el-button size="small" @click="viewProfile(mentor)">查看详情</el-button> -->
                  </div>
                </el-card>
              </div>
            </div>
          </el-card>
        </div>


      </div>
    </div>

    <!-- 勋章详情弹窗 -->
    <el-dialog 
      v-model="medalDialogVisible" 
      width="650px"
      custom-class="medal-dialog"
    >
      <template #header="{ close, titleId, titleClass }">
        <div :id="titleId" :class="titleClass" style="margin-left: 15px; margin-top: 8px; padding-left: 4px;">
          {{ selectedMedal?.name }}
        </div>
      </template>
      <div v-if="selectedMedal" class="medal-detail" style="padding: 0 24px; margin: 0; margin-top: -18px;">
        <div class="medal-header">
          <div class="medal-icon" :style="{ 
            backgroundColor: selectedMedal.color,
            boxShadow: `0 0 ${awardLevels[selectedMedal.awardLevel]?.glow || 15}px ${selectedMedal.color}` 
          }">
            <i :class="selectedMedal.icon"></i>
          </div>
          <div class="medal-info">
            <!-- <h3>{{ selectedMedal.name }}</h3>
            <p class="medal-category">{{ selectedMedal.category }}</p> -->
            <p class="medal-description">{{ selectedMedal.description }}</p>
          </div>
        </div>
        
        <div class="medal-stats">
          <div class="stat-row">
            <span>评价指标:</span>
            <span class="metric-highlight">{{ selectedMedal.metric }}</span>
          </div>
          <div class="stat-row" v-if="selectedMedal.actualValue">
            <span>当前数值:</span>
            <span class="metric-value">{{ selectedMedal.actualValue }}</span>
          </div>

          <div class="stat-row" v-if="selectedMedal.awardLevel">
            <span>奖项等级:</span>
            <span class="award-level" :class="`level-${selectedMedal.awardLevel}`">
              {{ selectedMedal.awardLevel === 'bronze' ? '铜质奖项' : 
                 selectedMedal.awardLevel === 'silver' ? '银质奖项' : 
                 selectedMedal.awardLevel === 'gold' ? '金质奖项' : 
                 selectedMedal.awardLevel === 'special' ? '特殊荣誉' : selectedMedal.awardLevel }}
            </span>
          </div>
          <div class="stat-row">
            <span>荣誉积分:</span>
            <span>+{{ selectedMedal.points }}</span>
          </div>
        </div>

        <div class="medal-requirements" style="margin-top: 20px;">
          <h4>获得要求</h4>
          <ul>
            <li v-for="(req, index) in selectedMedal.requirements" :key="index">
              {{ req }}
            </li>
          </ul>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import { getDetailedPowers, getSixPowersRadar, getInfluenceNetworkData, getRecommendedMentors } from '@/api/dashboard'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { ScatterChart, GraphChart, BarChart } from 'echarts/charts'
import {
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent
} from 'echarts/components'
import VChart from 'vue-echarts'

// 注册 ECharts 组件
use([
  CanvasRenderer,
  ScatterChart,
  GraphChart,
  BarChart,
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent
])

// 响应式数据
const universeView = ref('all')
const medalDialogVisible = ref(false)
const selectedMedal = ref(null)

// API数据存储
const dashboardData = ref({})
const achievementData = ref({})
const loading = ref(true)

// 用户成就数据 - 基于动态生成的勋章计算
const userAchievements = computed(() => {
  // 如果数据未加载完成，返回默认值
  if (loading.value || !dashboardData.value.detailedPowers) {
    return {
      totalMedals: 0,
      totalScore: 0,
      rank: 'Top 20%'
    }
  }
  
  const medals = generateMedalsFromData()
  const totalMedals = medals.length
  const totalScore = medals.reduce((sum, medal) => sum + (medal.points || 0), 0)
  
  // 根据总分计算排名
  const getRank = (score) => {
    if (score >= 5000) return 'Top 1%'
    else if (score >= 4000) return 'Top 3%'
    else if (score >= 3000) return 'Top 5%'
    else if (score >= 2000) return 'Top 10%'
    else if (score >= 1500) return 'Top 15%'
    else return 'Top 20%'
  }
  
  return {
    totalMedals,
    totalScore,
    rank: getRank(totalScore)
  }
})

// 奖项等级配置 - 通过发光强度区分等级
const awardLevels = {
  special: { name: '特殊荣誉', glow: 150, size: 50, level: 0 },
  gold: { name: '金质奖项', glow: 60, size: 35, level: 0 },
  silver: { name: '银质奖项', glow: 25, size: 20, level: 1 },
  bronze: { name: '铜质奖项', glow: 8, size: 12, level: 2 }
}

// 六力图例和颜色配置
const sixPowersLegend = [
  { name: '硬实力', color: '#FF6B6B' },
  { name: '转化力', color: '#4ECDC4' },
  { name: '软实力', color: '#45B7D1' },
  { name: '发展力', color: '#96CEB4' },
  { name: '平衡力', color: '#FFEAA7' },
  { name: '模范力', color: '#DDA0DD' },
  { name: '特殊荣誉', color: '#FFD700' }
]

// 获取六力颜色的辅助函数
const getSixPowerColor = (category) => {
  const powerConfig = sixPowersLegend.find(power => power.name === category)
  return powerConfig ? powerConfig.color : '#999999'
}



// 生成所有勋章数据 - 包含完整的勋章信息
const allMedalsData = computed(() => {
  // 如果数据未加载完成，返回空数组
  if (loading.value || !dashboardData.value.detailedPowers) {
    return []
  }
  
  const medals = generateMedalsFromData()
  return medals.map(medal => {
    const awardConfig = awardLevels[medal.awardLevel] || awardLevels.bronze
    const sixPowerColor = getSixPowerColor(medal.category)
    
    return {
      ...medal,
      color: medal.awardLevel === 'special' ? '#FFD700' : sixPowerColor,
      icon: getMedalIcon(medal.category),
      requirements: generateRequirements(medal.name, medal.awardLevel),
      description: `基于${medal.metric}评价指标获得的${awardConfig.name}，体现在${medal.category}方面的卓越表现`
    }
  })
})

// 生成宇宙勋章数据 - 基于实际数据动态生成
const generateUniverseData = () => {
  const data = []
  const medals = allMedalsData.value
  
  // 如果勋章数据为空，返回空数组
  if (!medals || medals.length === 0) {
    return data
  }

  medals.forEach((medal, index) => {
    const awardConfig = awardLevels[medal.awardLevel]
    const angle = (index / medals.length) * 2 * Math.PI
    const radius = 50 + medal.level * 20 + Math.random() * 30
    
    data.push({
      name: medal.name,
      value: [
        Math.cos(angle) * radius,
        Math.sin(angle) * radius,
        medal.points
      ],
      symbolSize: awardConfig.size,
      itemStyle: {
        color: medal.color,
        shadowBlur: awardConfig.glow,
        shadowColor: medal.color,
        shadowOffsetX: 0,
        shadowOffsetY: 0,
        borderColor: medal.color,
        borderWidth: medal.awardLevel === 'special' ? 4 : Math.max(awardConfig.glow / 10, 2),
        opacity: medal.awardLevel === 'special' ? 1 : 0.9
      },
      emphasis: {
        itemStyle: {
          shadowBlur: awardConfig.glow * 1.5,
          shadowColor: medal.color,
          borderWidth: Math.max(awardConfig.glow / 8, 3)
        }
      },
      medal: medal
    })
  })

  return data
}

// 根据dashboard数据动态生成勋章
const generateMedalsFromData = () => {
  const medals = []
  const detailedPowers = dashboardData.value.detailedPowers
  const sixPowersData = dashboardData.value.sixPowersData
  
  console.log('generateMedalsFromData 调用 - detailedPowers:', detailedPowers)
  console.log('generateMedalsFromData 调用 - sixPowersData:', sixPowersData)
  
  // 如果数据未加载，返回空数组
  if (!detailedPowers || !sixPowersData) {
    console.log('数据未加载，返回空勋章数组')
    return medals
  }
  
  // 检查数据结构
  if (!Array.isArray(detailedPowers)) {
    console.error('detailedPowers 不是数组:', detailedPowers)
    return medals
  }
  
  if (!sixPowersData.studentValues || !Array.isArray(sixPowersData.studentValues)) {
    console.error('sixPowersData.studentValues 不存在或不是数组:', sixPowersData)
    return medals
  }
  
  // 为每个具体指标定义奖项和获奖标准
  const awardCriteria = {
    // 硬实力奖项
         '国家级项目主持数': {
       name: '项目主持人',
       bronze: { threshold: 2, points: 2.5 },
       silver: { threshold: 3, points: 3.5 },
       gold: { threshold: 4, points: 5.0 }
     },
     '论文分区加权指数': {
       name: '论文精英',
       bronze: { threshold: 2.0, points: 2.3 },
       silver: { threshold: 2.5, points: 3.3 },
       gold: { threshold: 3.0, points: 4.8 }
     },
     '被引频次': {
       name: '引用之王',
       bronze: { threshold: 80, points: 2.2 },
       silver: { threshold: 100, points: 3.2 },
       gold: { threshold: 130, points: 4.6 }
     },
     '期刊等级': {
       name: '期刊学者',
       bronze: { threshold: 1, points: 2.4 },
       silver: { threshold: 2, points: 3.4 },
       gold: { threshold: 3, points: 4.9 }
     },
    
         // 转化力奖项
     '专利转化成功率': {
       name: '转化大师',
       bronze: { threshold: '中', points: 2.6 },
       silver: { threshold: '高', points: 3.6 },
       gold: { threshold: '极高', points: 5.2 }
     },
     '竞赛成果转化': {
       name: '竞赛冠军',
       bronze: { threshold: 1, points: 2.1 },
       silver: { threshold: 2, points: 3.1 },
       gold: { threshold: 3, points: 4.5 }
     },
     '标准制定参与': {
       name: '标准制定者',
       bronze: { threshold: 1, points: 2.7 },
       silver: { threshold: 2, points: 3.7 },
       gold: { threshold: 3, points: 5.3 }
     },
    
         // 软实力奖项
     '领导力指数': {
       name: '领导之星',
       bronze: { threshold: 100, points: 2.0 },
       silver: { threshold: 115, points: 3.0 },
       gold: { threshold: 125, points: 4.4 }
     },
     '志愿服务贡献度': {
       name: '志愿典范',
       bronze: { threshold: 120, points: 1.9 },
       silver: { threshold: 150, points: 2.9 },
       gold: { threshold: 170, points: 4.3 }
     },
     '活动响应力': {
       name: '团队核心',
       bronze: { threshold: 3, points: 1.8 },
       silver: { threshold: 5, points: 2.8 },
       gold: { threshold: 6, points: 4.2 }
     },
    
         // 发展力奖项
     '简历匹配度': {
       name: '职场精英',
       bronze: { threshold: 80, points: 2.0 },
       silver: { threshold: 85, points: 3.0 },
       gold: { threshold: 90, points: 4.4 }
     },
     '行业趋势适配度': {
       name: '趋势洞察者',
       bronze: { threshold: '中', points: 1.9 },
       silver: { threshold: '中高', points: 2.9 },
       gold: { threshold: '高', points: 4.3 }
     },
     '校友能力差距': {
       name: '能力超越者',
       bronze: { threshold: 10, points: 2.1 },
       silver: { threshold: 15, points: 3.1 },
       gold: { threshold: 20, points: 4.5 }
     },
    
         // 平衡力奖项
     '心理韧性评分': {
       name: '韧性之星',
       bronze: { threshold: '良好', points: 1.8 },
       silver: { threshold: '优秀', points: 2.8 },
       gold: { threshold: '卓越', points: 4.2 }
     },
     '休闲软实力': {
       name: '休闲达人',
       bronze: { threshold: 75, points: 1.7 },
       silver: { threshold: 85, points: 2.7 },
       gold: { threshold: 90, points: 4.1 }
     },
     '课外活动丰富度': {
       name: '全面发展者',
       bronze: { threshold: 4, points: 1.6 },
       silver: { threshold: 6, points: 2.6 },
       gold: { threshold: 7, points: 4.0 }
     },
    
         // 模范力奖项
     '榜样牵引系数': {
       name: '榜样标兵',
       bronze: { threshold: 1.5, points: 2.5 },
       silver: { threshold: 1.7, points: 3.5 },
       gold: { threshold: 1.9, points: 5.0 }
     },
     '校级以上荣誉': {
       name: '荣誉典范',
       bronze: { threshold: 4, points: 2.4 },
       silver: { threshold: 5, points: 3.4 },
       gold: { threshold: 6, points: 4.9 }
     }
  }
  
  // 解析数据值的辅助函数
  const parseValue = (value, metric) => {
    if (typeof value === 'number') return value
    if (typeof value === 'string') {
      // 处理数字+单位的情况
      const numMatch = value.match(/(\d+\.?\d*)/);
      if (numMatch) {
        const num = parseFloat(numMatch[1]);
        // 特殊处理某些指标
        if (metric.includes('期刊等级') && value.includes('一区×')) {
          return num; // 一区论文数量
        }
        if (metric.includes('竞赛成果') && value.includes('国家级×')) {
          return num; // 国家级竞赛数量
        }
        if (metric.includes('活动响应力') && value.includes('校级×')) {
          return num; // 校级活动数量
        }
        if (metric.includes('标准制定') && value.includes('项')) {
          return num; // 标准制定项目数
        }
        if (metric.includes('休闲软实力') && value.includes('/100')) {
          return num; // 休闲软实力评分
        }
        if (metric.includes('校友能力差距') && value.includes('+')) {
          return num; // 能力差距百分比
        }
        return num;
      }
      return value; // 返回原字符串用于文字比较
    }
    return value;
  }
  
  // 判断是否达到获奖标准
  const checkAwardLevel = (criteria, actualValue, metric) => {
    const parsedValue = parseValue(actualValue, metric.label);
    
    // 数值型比较
    if (typeof parsedValue === 'number' && typeof criteria.gold.threshold === 'number') {
      if (parsedValue >= criteria.gold.threshold) return 'gold';
      if (parsedValue >= criteria.silver.threshold) return 'silver';
      if (parsedValue >= criteria.bronze.threshold) return 'bronze';
    }
    
    // 字符串型比较（如专利转化成功率、行业趋势适配度）
    if (typeof parsedValue === 'string') {
      const levelMap = {
        '低': 1, '中': 2, '中高': 3, '高': 4, '极高': 5,
        '差': 1, '一般': 2, '良好': 3, '优秀': 4, '卓越': 5
      };
      
      const valueLevel = levelMap[parsedValue] || 0;
      const goldLevel = levelMap[criteria.gold.threshold] || 0;
      const silverLevel = levelMap[criteria.silver.threshold] || 0;
      const bronzeLevel = levelMap[criteria.bronze.threshold] || 0;
      
      if (valueLevel >= goldLevel && goldLevel > 0) return 'gold';
      if (valueLevel >= silverLevel && silverLevel > 0) return 'silver';
      if (valueLevel >= bronzeLevel && bronzeLevel > 0) return 'bronze';
    }
    
    return null; // 未达到获奖标准
  }
  
  // 遍历所有能力数据，检查每个指标是否获奖
  detailedPowers.forEach((power, powerIndex) => {
    console.log(`处理第${powerIndex}个能力:`, power.name, '指标数量:', power.metrics?.length)
    
    if (!power.metrics || !Array.isArray(power.metrics)) {
      console.warn('跳过无效的power:', power)
      return
    }
    
    power.metrics.forEach((metric, metricIndex) => {
      console.log(`  处理指标 ${metricIndex}:`, metric.label, '=', metric.value)
      // 查找匹配的奖项标准
      let matchedCriteria = null;
      let criteriaKey = null;
      
      for (const [key, criteria] of Object.entries(awardCriteria)) {
        if (metric.label.includes(key)) {
          matchedCriteria = criteria;
          criteriaKey = key;
          break;
        }
      }
      
      if (matchedCriteria) {
        const awardLevel = checkAwardLevel(matchedCriteria, metric.value, metric);
        
        if (awardLevel) {
          const levelInfo = matchedCriteria[awardLevel];
          const awardConfig = awardLevels[awardLevel];
          
          medals.push({
            name: matchedCriteria.name,
            category: power.name,
            points: levelInfo.points,
            level: awardConfig.level,
            metric: metric.label,
            actualValue: metric.value,
            awardLevel: awardLevel // bronze, silver, gold
          });
        }
      }
    });
  });
  
  // 添加特殊综合荣誉
  try {
    const studentValues = sixPowersData.studentValues
    if (studentValues && studentValues.length >= 6) {
      const avgScore = studentValues.reduce((sum, val) => sum + (val || 0), 0) / 6;
      console.log('六力平均分:', avgScore)
      
      if (avgScore >= 80) {
        medals.push({
          name: '六力全能王',
          category: '特殊荣誉',
          points: 9.0,
          level: awardLevels.special.level,
          metric: '六力均衡发展',
          actualValue: avgScore.toFixed(1),
          awardLevel: 'special'
        });
        console.log('添加六力全能王勋章')
      }
      
      if (studentValues[0] >= 80) { // 硬实力优秀
        medals.push({
          name: '学术之星',
          category: '特殊荣誉',
          points: 8.0,
          level: awardLevels.special.level,
          metric: '综合学术表现',
          actualValue: studentValues[0],
          awardLevel: 'special'
        });
        console.log('添加学术之星勋章')
      }
    }
  } catch (error) {
    console.error('特殊荣誉生成失败:', error)
  }
  
  console.log('最终生成的勋章数量:', medals.length)
  console.log('生成的勋章列表:', medals)
  return medals;
}



// 获取勋章图标
const getMedalIcon = (category) => {
  const icons = {
    '硬实力': 'el-icon-star-on',
    '转化力': 'el-icon-magic-stick',
    '软实力': 'el-icon-user-solid',
    '发展力': 'el-icon-aim',
    '平衡力': 'el-icon-scale',
    '模范力': 'el-icon-medal',
    '特殊荣誉': 'el-icon-trophy'
  }
  return icons[category] || 'el-icon-star-on'
}



// 生成获得要求 - 基于具体奖项名称和等级
const generateRequirements = (medalName, awardLevel = 'bronze') => {
  const requirements = {
    // 硬实力勋章要求
    '项目主持人': {
      bronze: ['主持国家级科研项目2项', '项目执行良好，无重大问题', '在项目中承担重要工作', '具备基本的项目管理能力'],
      silver: ['主持国家级科研项目3项以上', '项目结题验收评级良好', '项目成果具有一定学术价值', '在项目团队中发挥重要作用'],
      gold: ['主持国家级科研项目4项以上', '项目结题验收评级为优秀', '项目成果产生重要学术影响', '在项目管理方面树立标杆']
    },
    '论文精英': {
      bronze: ['论文分区加权指数达到2.0以上', '发表SCI论文质量合格', '论文具有一定创新性', '获得学术界基本认可'],
      silver: ['论文分区加权指数达到2.5以上', '发表高质量SCI论文多篇', '论文影响因子较高', '在专业领域有一定声誉'],
      gold: ['论文分区加权指数达到3.0以上', '发表顶级期刊论文', '论文被广泛引用和关注', '在学术界享有盛誉']
    },
    '引用之王': {
      bronze: ['论文累计被引用次数达到80次以上', 'H指数达到基本水平', '学术影响力初步显现', '获得同行关注'],
      silver: ['论文累计被引用次数达到100次以上', '单篇论文被引次数较高', 'H指数表现良好', '在学术圈有一定知名度'],
      gold: ['论文累计被引用次数达到130次以上', '多篇高被引论文', 'H指数在同龄人中领先', '在学术界具有显著影响力']
    },
    '期刊学者': {
      bronze: ['在一区期刊发表论文1篇', '论文质量达到期刊标准', '研究工作获得认可', '具备期刊发表经验'],
      silver: ['在一区期刊发表论文2篇', '论文质量优秀', '研究成果具有重要价值', '在期刊界有一定声誉'],
      gold: ['在一区期刊发表论文3篇以上', '论文质量卓越', '研究成果引领前沿', '成为期刊重要作者']
    },
    
    // 转化力勋章要求
    '转化大师': {
      bronze: ['专利转化成功率达到中等水平', '具备基本的转化能力', '了解产业化流程', '参与转化项目实施'],
      silver: ['专利转化成功率高', '转化成果产生良好效益', '在产学研合作中发挥作用', '具备优秀转化能力'],
      gold: ['专利转化成功率极高', '转化成果产生重大经济社会效益', '引领产业技术发展', '成为转化领域标杆']
    },
    '竞赛冠军': {
      bronze: ['获得国家级学科竞赛奖项1次', '竞赛表现良好', '具备竞赛参与经验', '展现基本竞赛能力'],
      silver: ['获得国家级学科竞赛奖项2次', '竞赛成绩优秀', '项目具有创新性', '在竞赛中表现突出'],
      gold: ['获得国家级学科竞赛奖项3次以上', '多次获得高等级奖项', '竞赛项目引领趋势', '成为竞赛标杆人物']
    },
    '标准制定者': {
      bronze: ['参与制定行业标准1项', '在标准制定中发挥作用', '了解标准化流程', '具备标准制定经验'],
      silver: ['参与制定行业标准2项', '在标准制定中承担重要工作', '推动标准技术进步', '获得行业认可'],
      gold: ['参与制定行业标准3项以上', '主导重要标准制定工作', '标准产生重大行业影响', '成为标准化领域专家']
    },
    
    // 软实力勋章要求
    '领导之星': {
      bronze: ['领导力指数达到100分以上', '具备基本领导能力', '能够管理小型团队', '获得团队成员认可'],
      silver: ['领导力指数达到115分以上', '成功领导中型项目', '团队管理能力优秀', '在组织中发挥重要作用'],
      gold: ['领导力指数达到125分以上', '成功领导大型复杂项目', '卓越的团队管理能力', '成为公认的优秀领导者']
    },
    '志愿典范': {
      bronze: ['累计志愿服务时长达到120小时以上', '积极参与志愿活动', '服务态度良好', '获得基本好评'],
      silver: ['累计志愿服务时长达到150小时以上', '组织重要志愿活动', '服务质量优秀', '在志愿服务中表现突出'],
      gold: ['累计志愿服务时长达到170小时以上', '引领志愿服务潮流', '服务影响力显著', '成为志愿服务标杆']
    },
    '团队核心': {
      bronze: ['成功组织校级活动3次以上', '活动执行良好', '具备基本组织能力', '获得参与者认可'],
      silver: ['成功组织校级活动5次以上', '活动质量优秀，影响力较大', '组织协调能力强', '在团队中发挥核心作用'],
      gold: ['成功组织校级活动6次以上', '活动创新性突出，影响力巨大', '卓越的组织领导能力', '成为活动组织标杆']
    },
    
    // 发展力勋章要求
    '职场精英': {
      bronze: ['简历匹配度达到80%以上', '专业技能基本符合需求', '职业规划相对清晰', '具备就业竞争力'],
      silver: ['简历匹配度达到85%以上', '专业技能完全匹配需求', '职业发展路径明确', '获得用人单位青睐'],
      gold: ['简历匹配度达到90%以上', '专业技能超越市场需求', '职业发展前景广阔', '成为行业抢手人才']
    },
    '趋势洞察者': {
      bronze: ['对行业趋势有基本认知', '知识结构相对合理', '具备一定适应能力', '关注行业发展'],
      silver: ['对行业趋势把握较为准确', '知识结构与需求匹配度高', '适应能力强', '能够跟上行业步伐'],
      gold: ['对行业趋势把握精准', '知识结构引领未来需求', '前瞻性思维突出', '能够引领行业发展方向']
    },
    '能力超越者': {
      bronze: ['核心能力超出校友平均水平10%', '在专业领域有一定优势', '综合素质良好', '展现发展潜力'],
      silver: ['核心能力超出校友平均水平15%', '在专业领域具有明显优势', '综合素质优秀', '展现巨大潜力'],
      gold: ['核心能力超出校友平均水平20%以上', '在专业领域绝对领先', '综合素质卓越', '成为标杆人物']
    },
    
    // 平衡力勋章要求
    '韧性之星': {
      bronze: ['心理韧性评分达到良好等级', '面对压力时表现稳定', '具备基本抗压能力', '情绪管理较好'],
      silver: ['心理韧性评分达到优秀等级', '面对挫折时表现出色', '抗压能力强', '能够帮助他人调节情绪'],
      gold: ['心理韧性评分达到卓越等级', '在极大压力下仍能保持最佳状态', '成为他人学习的榜样', '心理素质超群']
    },
    '休闲达人': {
      bronze: ['休闲软实力评分达到75分以上', '兴趣爱好相对丰富', '生活质量较好', '工作学习较为平衡'],
      silver: ['休闲软实力评分达到85分以上', '兴趣爱好多样化', '生活品质优秀', '工作学习生活协调性好'],
      gold: ['休闲软实力评分达到90分以上', '兴趣爱好广泛且有特长', '生活品质卓越', '成为平衡生活的典范']
    },
    '全面发展者': {
      bronze: ['参与课外活动类型达到4种以上', '在多个领域有基本表现', '活动参与度较高', '展现综合素质'],
      silver: ['参与课外活动类型达到6种以上', '在多个领域表现优秀', '活动贡献度高', '综合发展突出'],
      gold: ['参与课外活动类型达到7种以上', '在多个领域都有卓越表现', '成为全面发展标杆', '影响力显著']
    },
    
    // 模范力勋章要求
    '榜样标兵': {
      bronze: ['榜样牵引系数达到1.5以上', '在同学中有一定威望', '行为品德获得认可', '能够影响周围同学'],
      silver: ['榜样牵引系数达到1.7以上', '在同学中威望较高', '品德表现优秀', '带动作用明显'],
      gold: ['榜样牵引系数达到1.9以上', '在同学中享有崇高威望', '品德表现卓越', '成为公认的学习榜样']
    },
    '荣誉典范': {
      bronze: ['获得校级以上荣誉4项以上', '荣誉类型有一定多样性', '在某些维度表现突出', '获得基本认可'],
      silver: ['获得校级以上荣誉5项以上', '荣誉类型多样且质量较高', '在多个维度表现优秀', '成为同学中的优秀代表'],
      gold: ['获得校级以上荣誉6项以上', '荣誉类型丰富且含金量极高', '在多个维度都达到卓越', '成为典型标杆人物']
    },
    
    // 特殊综合荣誉要求
    '学术之星': {
      special: ['在学术研究方面取得突破性成果', '多项学术指标达到优秀水平', '在学术界享有一定声誉', '获得权威机构或专家认可']
    },
    '六力全能王': {
      special: ['在硬实力、转化力、软实力、发展力、平衡力、模范力六个维度均达到优秀', '综合发展全面均衡', '各项能力相互促进协调发展', '成为全面发展的杰出代表']
    }
  }
  
  return requirements[medalName]?.[awardLevel] || requirements[medalName]?.bronze || ['表现优异', '达到相应评选标准', '获得权威认可']
}

// 宇宙图表配置
const universeChartOption = computed(() => {
  // 如果数据未加载完成，返回基础配置
  if (loading.value || !allMedalsData.value.length) {
    return {
      backgroundColor: '#0B1426',
      title: {
        text: '我的学术宇宙',
        left: 'center',
        top: 20,
        textStyle: {
          color: '#fff',
          fontSize: 18
        }
      },
      xAxis: { type: 'value', show: false, min: -150, max: 150 },
      yAxis: { type: 'value', show: false, min: -150, max: 150 },
      series: [{ type: 'scatter', data: [] }]
    }
  }

  return {
    backgroundColor: '#0B1426',
    title: {
      text: '我的学术宇宙',
      left: 'center',
      top: 20,
      textStyle: {
        color: '#fff',
        fontSize: 18
      }
    },
    tooltip: {
      trigger: 'item',
      formatter: (params) => {
        const medal = params.data.medal
        if (!medal) return ''
        const awardLevelText = medal.awardLevel === 'bronze' ? '铜质奖项' : 
                              medal.awardLevel === 'silver' ? '银质奖项' : 
                              medal.awardLevel === 'gold' ? '金质奖项' : medal.awardLevel
        return `
          <div style="text-align: left; max-width: 300px;">
            <strong>${medal.name}</strong><br/>
            <span style="color: #409EFF;">评价指标: ${medal.metric}</span><br/>
            <span>六力类别: ${medal.category}</span><br/>
            <span>奖项等级: ${awardLevelText}</span><br/>
            <span>荣誉积分: ${medal.points}</span>
          </div>
        `
      }
    },
    xAxis: {
      type: 'value',
      show: false,
      min: -150,
      max: 150
    },
    yAxis: {
      type: 'value',
      show: false,
      min: -150,
      max: 150
    },
    series: [
      {
        type: 'scatter',
        data: generateUniverseData(),
        symbolSize: function(data, params) {
          // 使用数据中设置的symbolSize，如果没有则根据积分计算
          return params.data.symbolSize || data[2] / 20
        },
        label: {
          show: true,
          position: [10, -5], // 右斜上方位置：向右偏移10px，向上偏移5px
          formatter: '{b}',
          fontSize: function(params) {
            // 根据星球大小调整字体大小
            const size = params.data.symbolSize || 15;
            return Math.max(9, Math.min(14, size * 0.6));
          },
          color: '#fff',
          fontWeight: 'bold',
          textBorderColor: 'rgba(0,0,0,0.9)',
          textBorderWidth: 2,
          backgroundColor: 'rgba(0,0,0,0.3)',
          padding: [2, 4],
          borderRadius: 3
        },
        emphasis: {
          scale: 1.5,
          label: {
            position: [12, -8], // 悬停时稍微调整位置，适应放大后的星球
            fontSize: function(params) {
              const size = params.data.symbolSize || 15;
              return Math.max(12, Math.min(16, size * 0.8));
            },
            color: '#FFD700',
            textBorderColor: 'rgba(0,0,0,1)',
            textBorderWidth: 3,
            backgroundColor: 'rgba(0,0,0,0.5)',
            padding: [3, 6],
            borderRadius: 4
          }
        },
        animationDuration: 1000,
        animationEasing: 'cubicOut'
      }
    ]
  }
})

// 影响力网络数据 - 从API数据获取
const networkData = computed(() => achievementData.value.influenceNetworkData)

// 影响力网络图表配置
const networkChartOption = computed(() => {
  const data = networkData.value
  if (!data || !data.categories || !data.nodes || !data.links) {
    return {} // 数据未加载时返回空配置
  }
  
  return {
    backgroundColor: '#F5F7FA',
    // title: {
    //   text: '影响力网络',
    //   left: 'center',
    //   top: 20
    // },
    tooltip: {
      trigger: 'item',
      formatter: (params) => {
        if (params.dataType === 'node') {
          return `${params.data.name}<br/>影响力等级: ${params.data.category}`
        } else {
          return `${params.data.source} → ${params.data.target}<br/>影响强度: ${params.data.value}`
        }
      }
    },
    legend: {
      data: data.categories.map(cat => cat.name),
      bottom: 20
    },
    series: [
      {
        type: 'graph',
        layout: 'force',
        data: data.nodes,
        links: data.links,
        categories: data.categories,
        roam: true,
        label: {
          show: true,
          position: 'right',
          formatter: '{b}'
        },
        labelLayout: {
          hideOverlap: true
        },
        scaleLimit: {
          min: 0.4,
          max: 2
        },
        lineStyle: {
          color: 'source',
          curveness: 0.3
        },
        emphasis: {
          focus: 'adjacency',
          lineStyle: {
            width: 10
          }
        },
        force: {
          repulsion: 100,
          gravity: 0.1
        }
      }
    ]
  }
})

// 推荐导师数据 - 从API数据获取
const recommendedMentors = computed(() => achievementData.value.recommendedMentors || [])

// 统计方法
const getMedalCountByLevel = (level) => {
  return allMedalsData.value.filter(medal => medal.awardLevel === level).length
}

const getMedalCountByCategory = (category) => {
  return allMedalsData.value.filter(medal => medal.category === category).length
}

// 事件处理
const handleMedalClick = (params) => {
  if (params.data && params.data.medal) {
    selectedMedal.value = params.data.medal
    medalDialogVisible.value = true
  }
}

const handleMedalCardClick = (medal) => {
  selectedMedal.value = medal
  medalDialogVisible.value = true
}

const handleNodeClick = (params) => {
  if (params.dataType === 'node') {
    console.log('点击节点:', params.data.name)
  }
}

const requestPairing = async (mentor) => {
  try {
    // 显示确认对话框
    await ElMessageBox.confirm(
      `确认要申请与 ${mentor.name} 进行榜样结对吗？\n\n导师信息：\n• 模范力指数：${mentor.modelPowerIndex}\n• 影响人数：${mentor.influencedPeople}\n• 匹配度：${mentor.matchRate}%`,
      '申请榜样结对',
      {
        confirmButtonText: '确认申请',
        cancelButtonText: '取消',
        type: 'info',
        showCancelButton: true,
        customClass: 'pairing-confirm-dialog'
      }
    )
    
    // 模拟发送申请请求
    ElMessage({
      type: 'loading',
      message: '正在提交申请...',
      duration: 1000
    })
    
    // 模拟API调用延迟
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    // 模拟申请成功
    ElMessage.success({
      message: `已成功向 ${mentor.name} 发送结对申请！请等待导师确认。`,
      duration: 3000
    })
    
    // 这里可以添加实际的API调用逻辑
    // const response = await api.requestPairing({
    //   mentorId: mentor.id,
    //   studentId: currentUser.id
    // })
    
    console.log(`申请与${mentor.name}结对 - 申请已提交`)
    
  } catch (error) {
    if (error === 'cancel') {
      ElMessage.info('已取消申请')
    } else {
      console.error('申请结对时出错:', error)
      ElMessage.error('申请失败，请稍后重试')
    }
  }
}

const viewProfile = (mentor) => {
  console.log('查看详情:', mentor)
}

// 数据加载函数
const loadData = async () => {
  try {
    loading.value = true
    
    // 首先尝试加载dashboard数据
    try {
      const [detailedPowers, sixPowersData] = await Promise.all([
        getDetailedPowers(),
        getSixPowersRadar()
      ])
      
      console.log('Dashboard API响应:', { detailedPowers, sixPowersData })
      
      dashboardData.value = {
        detailedPowers: detailedPowers.data || detailedPowers,
        sixPowersData: sixPowersData.data || sixPowersData
      }
      
      console.log('Dashboard数据组装完成:', dashboardData.value)
    } catch (error) {
      console.error('Dashboard数据加载失败:', error)
    }
    
    // 然后加载achievement数据
    try {
      const [networkData, mentorsData] = await Promise.all([
        getInfluenceNetworkData(),
        getRecommendedMentors()
      ])
      
      console.log('Achievement API响应:', { networkData, mentorsData })
      
      achievementData.value = {
        influenceNetworkData: networkData.data || networkData,
        recommendedMentors: mentorsData.data || mentorsData
      }
      
      console.log('Achievement数据组装完成:', achievementData.value)
    } catch (error) {
      console.error('Achievement数据加载失败:', error)
    }
    
  } catch (error) {
    console.error('整体数据加载失败:', error)
    ElMessage.error('数据加载失败，请刷新页面重试')
      } finally {
      loading.value = false
      console.log('数据加载完成，loading状态:', loading.value)
      
      // 如果数据加载失败，添加一些测试数据
      if (!dashboardData.value.detailedPowers) {
        console.log('添加测试数据')
        dashboardData.value = {
          detailedPowers: [
            {
              name: '硬实力',
              metrics: [
                { label: '国家级项目主持数', value: 3 },
                { label: '论文分区加权指数', value: 2.8 },
                { label: '被引频次', value: 120 },
                { label: '期刊等级', value: '一区×2' }
              ]
            }
          ],
          sixPowersData: {
            studentValues: [85, 78, 82, 75, 80, 88]
          }
        }
      }
      
      if (!achievementData.value.influenceNetworkData) {
        console.log('设置默认的achievement数据')
        achievementData.value = {
          influenceNetworkData: {
            nodes: [
              { id: 'student1', name: '张同学', category: '学术影响者' },
              { id: 'student2', name: '李同学', category: '创新先锋' },
              { id: 'student3', name: '王同学', category: '社会贡献者' }
            ],
            links: [
              { source: 'student1', target: 'student2', value: 0.8 },
              { source: 'student2', target: 'student3', value: 0.6 }
            ],
            categories: [
              { name: '学术影响者' },
              { name: '创新先锋' },
              { name: '社会贡献者' }
            ]
          },
          recommendedMentors: [
            {
              name: '张导师',
              title: '计算机科学教授',
              tags: ['机器学习', '数据挖掘'],
              modelPowerIndex: 95,
              influencedPeople: 120,
              matchRate: 88,
              avatar: 'https://randomuser.me/api/portraits/men/32.jpg'
            },
            {
              name: '李导师', 
              title: '软件工程副教授',
              tags: ['软件架构', '项目管理'],
              modelPowerIndex: 87,
              influencedPeople: 85,
              matchRate: 82,
              avatar: 'https://randomuser.me/api/portraits/women/44.jpg'
            }
          ]
        }
      }
    }
}

// 生命周期
onMounted(async () => {
  console.log('成就勋章社区页面已加载')
  await loadData()
})
</script>

<style lang="scss" scoped>
.achievement-container {
  padding: 20px;
  background: linear-gradient(135deg, #3C95FF 0%, #764ba2 100%);
  min-height: 100vh;
  color: #333;

  .page-header {
    background: rgba(255, 255, 255, 0.95);
    border-radius: 12px;
    padding: 24px;
    margin-bottom: 24px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);

    .header-content {
      h2 {
        font-size: 28px;
        color: #2c3e50;
        margin-bottom: 8px;
      }
      p {
        color: #7f8c8d;
        font-size: 16px;
      }
    }

    .achievement-stats {
      display: flex;
      gap: 32px;

      .stat-item {
        text-align: center;
        .stat-value {
          display: block;
          font-size: 24px;
          font-weight: bold;
          color: #3498db;
        }
        .stat-label {
          color: #7f8c8d;
          font-size: 14px;
        }
      }
    }
  }

  .main-content {
    display: flex;
    flex-direction: column;
    gap: 24px;

    .universe-section, .influence-section {
      background: rgba(255, 255, 255, 0.95);
      border-radius: 12px;
      padding: 24px;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);

      .section-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 20px;

        .header-content {
          h3 {
            font-size: 20px;
            color: #2c3e50;
            margin-bottom: 4px;
          }
          p {
            color: #7f8c8d;
            font-size: 14px;
            margin: 0;
          }
        }
      }
    }

    .universe-container {
      display: grid;
      grid-template-columns: 1fr 250px; /* 主内容区域自适应，侧边栏固定250px */
      gap: 24px;
      min-height: 500px; /* 确保容器高度一致 */

      .universe-chart {
        background: #0B1426;
        border-radius: 8px;
        overflow: hidden;
        height: 500px; /* 固定高度 */
      }

              .medals-grid {
          height: 500px; /* 与 universe-chart 保持相同固定高度 */
          
          .medals-container {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
            gap: 16px;
            height: 100%; /* 占满父容器高度 */
            overflow-y: auto;
            padding-right: 8px;

          &::-webkit-scrollbar {
            width: 6px;
          }

          &::-webkit-scrollbar-track {
            background: #f1f1f1;
            border-radius: 3px;
          }

          &::-webkit-scrollbar-thumb {
            background: #c1c1c1;
            border-radius: 3px;
          }

          &::-webkit-scrollbar-thumb:hover {
            background: #a8a8a8;
          }

          .medal-card {
            background: #fff;
            border-radius: 12px;
            padding: 16px;
            border: 1px solid #e9ecef;
            transition: all 0.3s ease;
            cursor: pointer;
            position: relative;

            &:hover {
              transform: translateY(-4px);
              box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
              border-color: #409EFF;
            }

            .medal-card-header {
              display: flex;
              align-items: center;
              justify-content: space-between;
              margin-bottom: 12px;
              position: relative;

              .medal-icon {
                width: 48px;
                height: 48px;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 20px;
                color: white;
                flex-shrink: 0;
              }

              .medal-badge {
                position: absolute;
                top: -4px;
                right: -4px;
                width: 24px;
                height: 24px;
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 12px;
                font-weight: bold;
                color: white;

                &.badge-bronze {
                  background: #CD7F32;
                }

                &.badge-silver {
                  background: #C0C0C0;
                }

                &.badge-gold {
                  background: #FFD700;
                }

                &.badge-special {
                  background: #FFD700;
                  border: 2px solid #FFA500;
                }
              }
            }

            .medal-card-content {
              h5 {
                margin-bottom: 6px;
                color: #2c3e50;
                font-size: 16px;
                font-weight: 600;
              }

              .medal-category {
                color: #409EFF;
                font-size: 12px;
                margin-bottom: 4px;
                font-weight: 500;
              }

              .medal-metric {
                color: #7f8c8d;
                font-size: 13px;
                margin-bottom: 8px;
                line-height: 1.4;
              }

              .medal-points {
                color: #27AE60;
                font-weight: bold;
                font-size: 14px;
              }
            }
          }
        }
      }

      .universe-legend {
        padding: 20px;
        background: #f8f9fa;
        border-radius: 8px;
        height: 500px; /* 固定高度，与主内容区域保持一致 */
        overflow-y: auto; /* 内容超出时滚动 */

        h4 {
          margin-bottom: 12px;
          color: #2c3e50;
        }

        .legend-items {
          margin-bottom: 20px;

          .legend-item {
            display: flex;
            align-items: center;
            margin-bottom: 8px;

            .legend-symbol {
              width: 16px;
              height: 16px;
              border-radius: 50%;
              margin-right: 8px;

              &.constellation {
                border-radius: 3px;
              }

              &.glow-indicator {
                border-radius: 50%;
                transition: all 0.3s ease;
              }
            }

            span {
              font-size: 14px;
              color: #333;
            }
          }
        }
      }

      .medals-stats {
        height: 500px; /* 固定高度，与主内容区域保持一致 */
        overflow-y: auto; /* 内容超出时滚动 */
        
        .stats-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 12px;
          margin-bottom: 20px;

          .stat-item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 8px 12px;
            background: #f8f9fa;
            border-radius: 6px;

            .stat-label {
              font-size: 14px;
              color: #666;
            }

            .stat-value {
              font-size: 18px;
              font-weight: bold;

              &.special {
                color: #FFD700;
              }

              &.gold {
                color: #FFD700;
              }

              &.silver {
                color: #C0C0C0;
              }

              &.bronze {
                color: #CD7F32;
              }
            }
          }
        }

        .category-stats {
          h5 {
            margin-bottom: 12px;
            color: #2c3e50;
            font-size: 16px;
          }

          .category-item {
            display: flex;
            align-items: center;
            margin-bottom: 8px;

            .category-color {
              width: 12px;
              height: 12px;
              border-radius: 3px;
              margin-right: 8px;
            }

            .category-name {
              flex: 1;
              font-size: 14px;
              color: #333;
            }

            .category-count {
              font-size: 14px;
              font-weight: bold;
              color: #409EFF;
            }
          }
        }
      }
    }

    .influence-network-container {
      display: flex;
      flex-direction: column;
      gap: 32px;

      .network-section-card {
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        border: 1px solid #e8e8e8;
        border-left: 4px solid #3498db;

        :deep(.el-card__header) {
          background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
          border-bottom: 1px solid #e8e8e8;
        }

        h4 {
          margin: 0;
          color: #2c3e50;
          font-size: 18px;
          font-weight: 600;
          position: relative;
          padding-left: 20px;

          &::before {
            content: '🌐';
            position: absolute;
            left: 0;
            font-size: 16px;
          }
        }

        .network-chart {
          background: #f8f9fa;
          border-radius: 8px;
          overflow: hidden;
          border: 1px solid #e9ecef;
        }
      }

      .pairing-section-card {
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        border: 1px solid #e8e8e8;
        border-left: 4px solid #27ae60;

        :deep(.el-card__header) {
          background: linear-gradient(135deg, #f4f8f4 0%, #e8f5e8 100%);
          border-bottom: 1px solid #e8e8e8;
        }

        h4 {
          margin: 0;
          color: #2c3e50;
          font-size: 18px;
          font-weight: 600;
          position: relative;
          padding-left: 20px;

          &::before {
            content: '🤝';
            position: absolute;
            left: 0;
            font-size: 16px;
          }
        }

        .mentor-cards-container {
          width: 100%;
          overflow-x: scroll; /* 改为 scroll 确保滚动条始终显示 */
          padding-bottom: 10px;

          &::-webkit-scrollbar {
            height: 8px;
          }

          &::-webkit-scrollbar-track {
            background: #f1f1f1;
            border-radius: 4px;
          }

          &::-webkit-scrollbar-thumb {
            background: #c1c1c1;
            border-radius: 4px;
          }

          &::-webkit-scrollbar-thumb:hover {
            background: #a8a8a8;
          }
        }

        .mentor-cards {
          display: flex;
          gap: 20px;
          padding: 0 4px;

          /* 统一的卡片尺寸 - 始终基于三张卡片填满容器的宽度 */
          .mentor-card {
            flex: 0 0 calc((100% - 40px) / 3); /* 减去两个gap的宽度(20px * 2) */
            width: calc((100% - 40px) / 3);
          }

          /* 当卡片数量 <= 3 时，正好填满容器宽度 */
          &.cards-fit-container {
            width: 100%;
          }

          /* 当卡片数量 > 3 时，启用横向滚动，卡片尺寸不变 */
          &.cards-scroll {
            width: max-content;
          }

          .mentor-card {
            transition: all 0.3s ease;
            border: 1px solid #e9ecef;

            &:hover {
              transform: translateY(-2px);
              box-shadow: 0 6px 20px rgba(0, 0, 0, 0.12);
            }

            .mentor-header {
              display: flex;
              align-items: center;
              margin-bottom: 16px;

              .mentor-info {
                margin-left: 12px;
                flex: 1;

                h5 {
                  margin-bottom: 4px;
                  color: #2c3e50;
                  font-size: 16px;
                  white-space: nowrap;
                  overflow: hidden;
                  text-overflow: ellipsis;
                }

                p {
                  color: #7f8c8d;
                  font-size: 14px;
                  margin-bottom: 8px;
                  white-space: nowrap;
                  overflow: hidden;
                  text-overflow: ellipsis;
                }

                .mentor-tags {
                  display: flex;
                  gap: 4px;
                  flex-wrap: wrap;
                  min-height: 48px; /* 固定最小高度，确保两行 */
                  max-height: 48px; /* 固定最大高度，确保两行 */
                  overflow: hidden;
                  align-content: flex-start;
                  
                  :deep(.el-tag) {
                    margin: 1px 0; /* 控制标签的上下间距 */
                    height: 20px; /* 固定标签高度 */
                    line-height: 18px; /* 调整行高 */
                    font-size: 11px; /* 稍微缩小字体 */
                  }
                }
              }
            }

            .mentor-stats {
              display: grid;
              grid-template-columns: repeat(3, 1fr);
              gap: 8px;
              margin-bottom: 16px;
              padding: 12px;
              background: #f8f9fa;
              border-radius: 6px;

              .stat {
                text-align: center;
                padding: 6px;
                background: white;
                border-radius: 4px;
                box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);

                .stat-label {
                  display: block;
                  color: #666;
                  font-size: 10px;
                  margin-bottom: 4px;
                  font-weight: 500;
                  white-space: nowrap;
                }
                
                .stat-value {
                  display: block;
                  font-weight: bold;
                  color: #3498db;
                  font-size: 13px;
                }
              }
            }

            .mentor-actions {
              display: flex;
              gap: 8px;
              justify-content: space-between;

              .el-button {
                flex: 1;
              }
            }
          }
        }
      }
    }


  }
}

/* 弹窗样式 */
:global(.medal-dialog .el-dialog__body) {
  padding: 32px 40px !important;
}

:deep(.medal-dialog) {
  .medal-detail {
    padding: 0;
    
    .medal-header {
      display: flex;
      align-items: center;
      margin-bottom: 24px;

      .medal-icon {
        width: 60px;
        height: 60px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        margin-right: 20px;
        font-size: 24px;
        color: white;
        flex-shrink: 0;
      }

      .medal-info {
        h3 {
          margin-bottom: 4px;
          color: #2c3e50;
        }

        .medal-category {
          color: #3498db;
          font-weight: bold;
          margin-bottom: 8px;
        }

        .medal-description {
          color: #7f8c8d;
          line-height: 1.6;
          font-size: 15px;
          margin: 0;
          flex: 1;
        }
      }
    }

    .medal-stats {
      background: #f8f9fa !important;
      padding: 24px 28px !important;
      border-radius: 8px !important;
      margin-bottom: 24px !important;

      .stat-row {
        display: flex !important;
        justify-content: space-between !important;
        margin-bottom: 14px !important;
        padding: 0 8px !important;

        &:last-child {
          margin-bottom: 0 !important;
        }

        span:first-child {
          color: #666;
          font-size: 14px;
        }

        span:last-child {
          font-weight: bold;
          font-size: 14px;
        }

        .metric-highlight {
          color: #409EFF !important;
          font-weight: bold !important;
          background: rgba(64, 158, 255, 0.1);
          padding: 2px 6px;
          border-radius: 4px;
        }

        .metric-value {
          color: #67C23A !important;
          font-weight: bold !important;
          background: rgba(103, 194, 58, 0.1);
          padding: 2px 6px;
          border-radius: 4px;
        }

        .award-level {
          font-weight: bold !important;
          padding: 2px 8px;
          border-radius: 4px;
          
          &.level-bronze {
            color: #CD7F32 !important;
            background: rgba(205, 127, 50, 0.1);
          }
          
          &.level-silver {
            color: #C0C0C0 !important;
            background: rgba(192, 192, 192, 0.1);
          }
          
          &.level-gold {
            color: #FFD700 !important;
            background: rgba(255, 215, 0, 0.1);
          }
          
          &.level-special {
            color: #FFD700 !important;
            background: rgba(255, 215, 0, 0.1);
          }
        }
      }
    }

    .medal-requirements {
      padding: 0 8px !important;
      
      h4 {
        margin-bottom: 18px !important;
        color: #2c3e50 !important;
        font-size: 16px !important;
      }

      ul {
        padding-left: 28px !important;
        margin: 0 !important;

        li {
          margin-bottom: 10px !important;
          color: #7f8c8d !important;
          line-height: 1.6 !important;
          font-size: 14px !important;
        }
      }
    }
  }
  }

  /* 响应式设计 */
  @media (max-width: 768px) {
    .achievement-container {
      padding: 12px;

    .page-header {
      flex-direction: column;
      gap: 16px;
      text-align: center;

      .achievement-stats {
        justify-content: center;
      }
    }

    .universe-container {
      flex-direction: column;

      .universe-legend, .medals-stats {
        width: 100%;
      }

      .medals-grid {
        .medals-container {
          grid-template-columns: 1fr;
          max-height: 600px;
        }
      }
    }

    .influence-network-container {
      .pairing-section-card {
        .mentor-cards-container {
          overflow-x: auto;
        }

        .mentor-cards {
          .mentor-card {
            flex: 0 0 280px; /* 移动端稍微缩小卡片宽度 */

            .mentor-header {
              .mentor-info {
                .mentor-tags {
                  min-height: 44px; /* 移动端稍微调整高度 */
                  max-height: 44px;
                  
                  :deep(.el-tag) {
                    height: 18px;
                    line-height: 16px;
                    font-size: 10px;
                  }
                }
              }
            }

            .mentor-stats {
              grid-template-columns: 1fr;
              gap: 6px;

              .stat {
                padding: 4px;

                .stat-label {
                  font-size: 9px;
                }

                .stat-value {
                  font-size: 12px;
                }
              }
            }

            .mentor-actions {
              flex-direction: column;
              gap: 6px;

              .el-button {
                width: 100%;
              }
            }
          }
        }
      }
    }
  }
}
</style>

<style>
/* 全局弹窗样式 - 确保生效 */
.el-dialog.medal-dialog .el-dialog__body {
  padding: 32px 40px !important;
}

.el-dialog__body {
  padding: 32px 40px !important;
}

.medal-dialog {
  --el-dialog-padding-primary: 32px 40px !important;
}

/* 调整弹窗标题位置 */
.medal-dialog .el-dialog__header {
  padding: 20px 24px 8px 28px !important;
}

.medal-dialog .el-dialog__title {
  margin-left: 4px !important;
  margin-top: 2px !important;
}

.medal-dialog .el-dialog__body {
  padding-top: 10px !important;
}

/* 申请结对确认对话框样式 */
.pairing-confirm-dialog {
  .el-message-box__content {
    white-space: pre-line;
    line-height: 1.6;
    
    .el-message-box__message {
      color: #606266;
      font-size: 14px;
    }
  }
  
  .el-message-box__btns {
    .el-button--primary {
      background: linear-gradient(135deg, #409EFF 0%, #2d8ffc 100%);
      border: none;
      
      &:hover {
        background: linear-gradient(135deg, #66b3ff 0%, #409EFF 100%);
      }
    }
  }
}
</style>

