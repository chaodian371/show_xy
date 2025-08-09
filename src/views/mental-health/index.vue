<template>
  <div class="mental-health-container">
    <!-- 顶部标题 -->
    <header class="header">
      <h1>心理健康助手</h1>
      <div class="subtitle">聆听心灵之声  放飞快乐心灵</div>
      <div class="header-divider"></div>
    </header>
    <div class="main-content">
      <!-- 左侧实时预警模块 -->
      <section class="realtime-warning">
        <div class="warning-title">
          <span class="warning-rect"></span>
          <span class="warning-text">实时预警</span>
        </div>
        <!-- 子模块1：图书馆出入频次、线上学习时间 -->
        <div class="submodule">
          <div class="sub-title"><span class="dot"></span>图书馆出入频次</div>
          <div class="progress-bar-row">
            <div class="progress-bar-wrap">
              <div class="progress-bar library" :style="{ width: (libraryVisitsDisplay/20*100)+'%' }"></div>
              <div class="progress-bg"></div>
            </div>
            <span class="progress-label black">{{ libraryVisitsDisplay }}次</span>
          </div>
          <div class="sub-title"><span class="dot"></span>线上学习时间</div>
          <div class="progress-bar-row">
            <div class="progress-bar-wrap">
              <div class="progress-bar study" :style="{ width: (Math.round(onlineStudyHoursDisplay)/24*100)+'%' }"></div>
              <div class="progress-bg"></div>
            </div>
            <span class="progress-label black">
              {{ onlineStudyHoursDisplay }}小时
              <span class="slash">/24小时</span>
            </span>
          </div>
          <div v-if="studyTimeTip.text" class="study-tip" :style="{color: studyTimeTip.color, background: studyTimeTip.bg}">
            {{ studyTimeTip.text }}
          </div>
        </div>
        <!-- 子模块2：文本情绪分析 -->
        <div class="submodule">
          <div class="sub-title"><span class="dot"></span>线上互动参与频次</div>
          <div class="progress-bar-row">
            <div class="progress-bar-wrap">
              <div class="progress-bar forum" :style="{ width: (forumCountDisplay/20*100)+'%' }"></div>
              <div class="progress-bg"></div>
            </div>
            <span class="progress-label black">{{ forumCountDisplay }}次</span>
          </div>
          <div class="sub-title"><span class="dot"></span>心理健康趋势分析</div>
          <div style="width:100%;height:220px;margin-bottom:10px;">
            <div ref="trendChartRef" style="width:100%;height:100%;"></div>
          </div>
        </div>
        <!-- 子模块3：心理风险预警 -->
        <div class="submodule">
          <div class="sub-title"><span class="dot"></span>心理风险预警</div>
          <div class="risk-circle-wrap">
            <div class="risk-circle-box">
              <svg class="risk-circle" viewBox="0 0 180 180">
                <circle class="risk-bg" cx="90" cy="90" r="75" />
                <circle class="risk-bar" :stroke="riskColor" cx="90" cy="90" r="75" :stroke-dasharray="circumference" :stroke-dashoffset="riskOffset" />
              </svg>
              <div class="risk-score-center">
                <span class="risk-score-main">{{ riskScoreDisplay }}</span>
                <span class="risk-score-sub">/100分</span>
              </div>
            </div>
            <div class="risk-eval" style="min-height:2.6em;">{{ riskEval }}</div>
          </div>
        </div>
      </section>
      <!-- 右侧预留后续模块 -->
      <section class="right-placeholder">
        <!-- 新增心理健康互动工具箱模块（优化版） -->
        <div class="toolbox-card">
          <div class="toolbox-title-row">
            <span class="toolbox-rect"></span>
            <span class="toolbox-title">心理健康互动工具箱</span>
          </div>
          <div class="toolbox-btns beautify">
            <button class="toolbox-btn survey">问卷调查</button>
            <button class="toolbox-btn game">解压小游戏</button>
            <button class="toolbox-btn mbti">MBTI人格测试</button>
          </div>
        </div>
        <!-- 智能干预方案模块 -->
        <div class="intervention-card">
          <div class="intervention-title-row">
            <span class="intervention-rect"></span>
            <span class="intervention-title">智能干预方案</span>
          </div>
          <div class="intervention-content">
            <!-- 心理课程推荐 -->
            <div class="intervention-item">
              <div class="item-title"><span class="item-icon recommend"></span>心理课程推荐</div>
              <div class="item-list">
                <div v-for="(item, idx) in randomCourses" :key="item.name + idx" class="item-row">
                  <div class="item-info">
                    <div class="item-main">{{ item.name }}</div>
                    <div class="item-sub">{{ item.desc }}</div>
                  </div>
                  <button class="item-btn reserve">预约</button>
                </div>
              </div>
              <button class="item-more more-course">查看更多课程</button>
            </div>
            <!-- 朋辈互助匹配 -->
            <div class="intervention-item">
              <div class="item-title"><span class="item-icon peer"></span>朋辈互助匹配</div>
              <div class="item-list">
                <div v-for="(item, idx) in randomGroups" :key="item.name + idx" class="item-row">
                  <div class="item-info">
                    <div class="item-main">{{ item.name }}</div>
                    <div class="item-sub">{{ item.desc }}</div>
                  </div>
                  <button class="item-btn join">加入</button>
                </div>
              </div>
              <button class="item-more more-group">查看更多小组</button>
            </div>
            <!-- 专业心理咨询 -->
            <div class="intervention-item">
              <div class="item-title"><span class="item-icon consult"></span>专业心理咨询</div>
              <button class="consult-emergency">紧急心理救助</button>
              <div class="consult-list">
                <div v-for="(item, idx) in randomConsultants" :key="item.name + idx" class="consult-card">
                  <div class="consult-info">
                    <div class="consult-name">{{ item.name }}</div>
                    <div class="consult-desc">{{ item.desc }}</div>
                    <button class="consult-btn">预约咨询</button>
                  </div>
                  <img class="consult-photo" :src="item.img" :alt="item.name" />
                </div>
              </div>
              <button class="consult-more">更多心理咨询师</button>
            </div>
          </div>
        </div>
        <!-- 这里后续可添加其他模块 -->
      </section>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, nextTick } from 'vue'
import { getMentalHealthOverview } from '@/api/dashboard'
import * as echarts from 'echarts'

const libraryVisits = ref(0)
const onlineStudyHours = ref(0)
const forumCount = ref(0)
const trendScores = ref([])

// 动画用的显示值
const libraryVisitsDisplay = ref(0)
const onlineStudyHoursDisplay = ref(0)
const forumCountDisplay = ref(0)
const riskScoreDisplay = ref(0)

// 课程、互助小组、咨询师备选
const allCourses = [
  { name: '压力管理技巧', desc: '8次小课·助力减压' },
  { name: '正念冥想入门', desc: 'Coursera平台·自我成长' },
  { name: '情绪调节工作坊', desc: '下周五 14:00·团体活动' },
  { name: '积极心理学实践', desc: '线上课程·提升幸福感' },
  { name: '自我关怀训练营', desc: '每周六 10:00·团体成长' },
  { name: '压力释放瑜伽', desc: '线下体验·身心放松' },
  { name: '幸福力提升课', desc: '幸福心理学·提升幸福感' },
  { name: '人际沟通艺术', desc: '沟通技巧·人际关系' },
  { name: '自信心训练', desc: '自我成长·提升自信' }
]
const allGroups = [
  { name: '研究生压力疏导小组', desc: '12名成员·每周交流' },
  { name: '运动社交小队', desc: '运动减压·兴趣结伴' },
  { name: '学术不开心互助', desc: '学业压力·情绪支持' },
  { name: '考研互助成长营', desc: '考研经验·互相鼓励' },
  { name: '情绪调节分享圈', desc: '情绪管理·共情支持' },
  { name: '兴趣爱好交流组', desc: '兴趣拓展·结识新友' },
  { name: '晨跑互助团', desc: '健康生活·早起打卡' },
  { name: '英语角', desc: '语言学习·兴趣交流' },
  { name: '摄影分享会', desc: '兴趣摄影·作品交流' }
]
const allConsultants = [
  { name: '张若琛心理咨询师', gender: 'male', desc: '专注青少年成长、压力疏导', img: 'https://randomuser.me/api/portraits/men/32.jpg' },
  { name: '陈宗兴心理咨询师', gender: 'male', desc: '情绪调节、家庭关系、成长陪伴', img: 'https://randomuser.me/api/portraits/men/45.jpg' },
  { name: '孙圣杰心理咨询师', gender: 'male', desc: '自我探索、压力管理、心理成长', img: 'https://randomuser.me/api/portraits/men/46.jpg' },
  { name: '巢典心理咨询师', gender: 'female', desc: '情绪疏导、女性成长、亲子关系', img: 'https://randomuser.me/api/portraits/women/44.jpg' },
  { name: '丁希文心理咨询师', gender: 'male', desc: '人际关系、压力调适、成长陪伴', img: 'https://randomuser.me/api/portraits/men/47.jpg' }
]

function animateValue(target, displayRef, duration = 800, isFloat = false) {
  const start = 0
  const end = Number(target)
  const startTime = performance.now()
  function step(now) {
    const progress = Math.min((now - startTime) / duration, 1)
    const value = start + (end - start) * progress
    displayRef.value = isFloat ? value.toFixed(1) : Math.round(value)
    if (progress < 1) {
      requestAnimationFrame(step)
    } else {
      displayRef.value = isFloat ? end.toFixed(1) : end
    }
  }
  requestAnimationFrame(step)
}

// 折线图渲染
const trendChartRef = ref(null)
let trendChartInstance = null
function renderTrendChart() {
  if (!trendChartRef.value) return
  if (!trendChartInstance) {
    trendChartInstance = echarts.init(trendChartRef.value)
  }
  const option = {
    title: {
      text: '心理健康趋势分析',
      left: 'center',
      top: 0,
      textStyle: { fontSize: 18, color: '#1976d2', fontWeight: 'bold' }
    },
    grid: { left: 30, right: 20, top: 40, bottom: 30 },
    xAxis: {
      type: 'category',
      data: Array.from({length: 12}, (_, i) => `第${i+1}周`),
      axisLine: { lineStyle: { color: '#b6c6e6' } },
      axisLabel: { color: '#666' }
    },
    yAxis: {
      type: 'value',
      min: 0,
      max: 100,
      axisLine: { lineStyle: { color: '#b6c6e6' } },
      axisLabel: { color: '#666' },
      splitLine: { lineStyle: { color: '#e0eafc' } }
    },
    series: [{
      data: trendScores.value,
      type: 'line',
      smooth: true,
      symbol: 'circle',
      symbolSize: 8,
      lineStyle: { color: '#1976d2', width: 3 },
      itemStyle: { color: '#36d1c4', borderColor: '#1976d2', borderWidth: 2 },
      areaStyle: { color: 'rgba(25,118,210,0.08)' },
      animationDuration: 1200
    }]
  }
  trendChartInstance.setOption(option)
}

function getRandomItems(arr, n) {
  const copy = arr.slice()
  const res = []
  while (copy.length && res.length < n) {
    const idx = Math.floor(Math.random() * copy.length)
    res.push(copy.splice(idx, 1)[0])
  }
  return res
}

const randomCourses = ref([])
const randomGroups = ref([])
const randomConsultants = ref([])

onMounted(async () => {
  const cache = sessionStorage.getItem('mentalHealthOverview')
  let data
  if (cache) {
    data = JSON.parse(cache)
  } else {
    const res = await getMentalHealthOverview()
    data = res.data
    sessionStorage.setItem('mentalHealthOverview', JSON.stringify(data))
  }
  libraryVisits.value = data.libraryVisits
  onlineStudyHours.value = data.onlineStudyHours
  forumCount.value = data.forumCount
  trendScores.value = data.trendScores || []
  // 动画
  animateValue(libraryVisits.value, libraryVisitsDisplay)
  animateValue(onlineStudyHours.value, onlineStudyHoursDisplay, 800, true)
  animateValue(forumCount.value, forumCountDisplay)
  // 分数动画
  setTimeout(() => animateValue(riskScore.value, riskScoreDisplay), 400)
  // 折线图渲染
  await nextTick()
  renderTrendChart()
  // 随机抽取课程、小组、咨询师
  randomCourses.value = getRandomItems(allCourses, 6)
  randomGroups.value = getRandomItems(allGroups, 6)
  randomConsultants.value = getRandomItems(allConsultants, 3)
})

const riskScore = computed(() => {
  let score = 100 - (libraryVisits.value * 2 + Number(onlineStudyHours.value) * 2 + forumCount.value * 2)
  if (score < 0) score = 0
  if (score > 100) score = 100
  return Math.round(score)
})
const riskColor = computed(() => {
  if (riskScore.value < 40) return '#4caf50'
  if (riskScore.value < 70) return '#1976d2'
  return '#f44336'
})
const circumference = 2 * Math.PI * 75
const riskOffset = computed(() => {
  return circumference * (1 - riskScoreDisplay.value / 100)
})
const riskEval = computed(() => {
  const score = Number(riskScore.value)
  if (isNaN(score)) return '心理风险评估中，请稍候...'
  if (score <= 40) return '心理状态良好，请继续保持~'
  if (score <= 70) return '有一定心理压力，建议适当调整作息和情绪~'
  return '心理风险较高，请及时寻求帮助！'
})

// 线上学习时间提示与颜色
const studyTimeTip = computed(() => {
  const h = Number(onlineStudyHours.value)
  if (h < 2) return {
    color: '#222',
    text: '学习如逆水行舟，贵在坚持。今日学习时间偏少，建议多投入一点哦！',
    bg: '#f5f5f5'
  }
  if (h < 8) return { color: '#222', text: '', bg: '' }
  if (h <= 12) return { color: '#4caf50', text: '', bg: '' }
  return {
    color: '#f44336',
    text: '勤奋固然可贵，休息亦不可少。请注意劳逸结合，保持身心健康！',
    bg: '#fff0f0'
  }
})
</script>

<style scoped>
.mental-health-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #f8fafc 0%, #e0eafc 100%);
  padding-bottom: 64px;
}
.header {
  padding: 32px 0 0 40px;
}
.header h1 {
  font-size: 2.6rem;
  color: #1976d2;
  margin: 0;
  font-weight: 800;
  letter-spacing: 2px;
}
.subtitle {
  font-size: 1.18rem;
  color: #888;
  margin-top: 8px;
  margin-left: 2px;
  letter-spacing: 1px;
}
.header-divider {
  width: 100%;
  max-width: 700px;
  height: 2px;
  background: linear-gradient(90deg, #e0eafc 0%, #b6c6e6 100%);
  margin: 18px 0 0 0;
  border-radius: 2px;
}
.main-content {
  display: flex;
  margin-top: 40px;
  padding: 0 40px;
  align-items: stretch;
  height: auto;
  min-height: 850px;
}
.realtime-warning {
  width: 38vw;
  min-width: 440px;
  max-width: 700px;
  background: linear-gradient(135deg, #e3f0ff 0%, #fafdff 100%);
  border-radius: 28px;
  box-shadow: 0 8px 32px 0 rgba(25,118,210,0.10), 0 1.5px 0 0 #e0eafc inset;
  padding: 48px 44px;
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 850px;
}
.realtime-warning::before {
  content: '';
  position: absolute;
  left: 0; right: 0; top: 0;
  height: 60px;
  background: radial-gradient(ellipse at 50% 0%, #dbeafe 60%, transparent 100%);
  opacity: 0.7;
  z-index: 1;
  pointer-events: none;
}
.realtime-warning > * {
  position: relative;
  z-index: 2;
}
.warning-title {
  display: flex;
  align-items: center;
  margin-bottom: 34px;
}
.warning-rect {
  display: inline-block;
  width: 10px;
  height: 28px;
  background: #1976d2;
  border-radius: 4px;
  margin-right: 16px;
}
.warning-text {
  color: #1976d2;
  font-size: 1.7rem;
  font-weight: bold;
  letter-spacing: 2px;
}
.submodule {
  margin-bottom: 44px;
}
.sub-title {
  font-size: 1.28rem;
  color: #222;
  margin-bottom: 18px;
  display: flex;
  align-items: center;
  font-weight: bold;
}
.dot {
  display: inline-block;
  width: 13px;
  height: 13px;
  background: #1976d2;
  border-radius: 50%;
  margin-right: 12px;
}
.progress-bar-row {
  display: flex;
  align-items: center;
  margin-bottom: 22px;
}
.progress-bar-wrap {
  position: relative;
  flex: 1;
  height: 22px;
  margin-right: 18px;
  display: flex;
  align-items: center;
}
.progress-bg {
  position: absolute;
  left: 0; top: 0; right: 0; bottom: 0;
  background: #e0eafc;
  border-radius: 12px;
  z-index: 0;
}
.progress-bar {
  position: absolute;
  left: 0; top: 0; bottom: 0;
  height: 100%;
  border-radius: 12px;
  z-index: 1;
  display: flex;
  align-items: center;
  font-weight: bold;
  font-size: 1.1rem;
  color: #fff;
  padding-left: 12px;
  transition: width 0.4s cubic-bezier(.4,1.3,.6,1);
}
.progress-bar.library {
  background: linear-gradient(90deg, #ff6b81 0%, #ffb86c 100%);
}
.progress-bar.study {
  background: linear-gradient(90deg, #36d1c4 0%, #409eff 100%);
}
.progress-bar.forum {
  background: linear-gradient(90deg, #7f7fd5 0%, #86a8e7 50%, #91eac9 100%);
}
.progress-label {
  font-size: 1.1rem;
  color: #1976d2;
  font-weight: bold;
  margin-left: 8px;
  min-width: 48px;
}
.progress-label.black {
  color: #222;
  font-weight: 600;
}
.progress-label .slash {
  color: #222;
  font-weight: 600;
  margin-left: 2px;
}
.journal-btns.beautify {
  display: flex;
  gap: 18px;
  margin-bottom: 18px;
}
.journal-btn {
  font-size: 1.13rem;
  padding: 7px 32px;
  border-radius: 7px;
  border: 1.5px solid #1976d2;
  background: #fff;
  color: #1976d2;
  cursor: pointer;
  font-weight: 600;
  transition: background 0.2s, color 0.2s, box-shadow 0.2s;
  box-shadow: 0 2px 8px 0 rgba(25,118,210,0.04);
}
.journal-btn.outline:hover {
  background: #e0eafc;
}
.journal-btn.fill {
  background: linear-gradient(90deg, #1976d2 0%, #36d1c4 100%);
  color: #fff;
  border: none;
  box-shadow: 0 2px 12px 0 rgba(25,118,210,0.10);
}
.journal-btn.fill:hover {
  background: linear-gradient(90deg, #409eff 0%, #36d1c4 100%);
}
.risk-circle-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 10px;
}
.risk-circle-box {
  position: relative;
  width: 180px;
  height: 180px;
  margin-bottom: 6px;
}
.risk-circle {
  width: 180px;
  height: 180px;
  transform: rotate(-90deg);
}
.risk-bg {
  fill: none;
  stroke: #e0eafc;
  stroke-width: 22;
}
.risk-bar {
  fill: none;
  stroke-width: 22;
  stroke-linecap: round;
  transition: stroke 0.3s, stroke-dashoffset 0.3s;
}
.risk-score-center {
  position: absolute;
  left: 50%;
  top: 50%;
  transform: translate(-50%, -50%);
  display: flex;
  flex-direction: row;
  align-items: flex-end;
  justify-content: center;
}
.risk-score-main {
  font-size: 2.8rem;
  font-weight: bold;
  color: #222;
  line-height: 1;
}
.risk-score-sub {
  font-size: 1.1rem;
  color: #888;
  margin-left: 4px;
  align-self: flex-end;
  margin-bottom: 2px;
}
.risk-eval {
  text-align: center;
  font-size: 1.38rem;
  color: #444;
  font-weight: 600;
  margin-top: 6px;
  line-height: 1.7;
  min-height: 2.6em;
}
.right-placeholder {
  flex: 1;
  margin-left: 48px;
  display: flex;
  flex-direction: column;
  height: 100%;
  min-height: 850px;
}
.study-tip {
  margin-top: -10px;
  margin-bottom: 14px;
  font-size: 1.01rem;
  line-height: 1.7;
  border-radius: 8px;
  padding: 6px 18px;
  display: inline-block;
  background: #f5f5f5;
  font-weight: 500;
  box-shadow: 0 1px 6px 0 rgba(25,118,210,0.04);
}
.toolbox-card {
  background: linear-gradient(135deg, #e3f0ff 0%, #fafdff 100%);
  border-radius: 22px;
  box-shadow: 0 4px 18px 0 rgba(25,118,210,0.10), 0 1.5px 0 0 #e0eafc inset;
  padding: 38px 38px 32px 38px;
  margin-bottom: 32px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}
.toolbox-title-row {
  display: flex;
  align-items: center;
  margin-bottom: 32px;
}
.toolbox-rect {
  display: inline-block;
  width: 12px;
  height: 32px;
  background: #1976d2;
  border-radius: 5px;
  margin-right: 18px;
}
.toolbox-title {
  font-size: 1.55rem;
  color: #1976d2;
  font-weight: bold;
  letter-spacing: 2px;
}
.toolbox-btns.beautify {
  display: flex;
  gap: 32px;
  width: 100%;
  justify-content: stretch;
  margin-top: 10px;
}
.toolbox-btn {
  flex: 1 1 0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.22rem;
  padding: 18px 0;
  border-radius: 16px;
  border: none;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.22s, color 0.22s, box-shadow 0.22s, transform 0.18s;
  box-shadow: 0 4px 18px 0 rgba(25,118,210,0.10);
  background: #fff;
  color: #1976d2;
  outline: none;
  position: relative;
  min-width: 0;
}
.toolbox-btn.survey {
  background: linear-gradient(90deg, #FF9800 0%, #FFB347 100%);
  color: #fff;
}
.toolbox-btn.survey:hover {
  background: linear-gradient(90deg, #FFB347 0%, #FF9800 100%);
  box-shadow: 0 8px 32px 0 rgba(255,179,71,0.18);
  transform: translateY(-2px) scale(1.04);
  color: #fff;
}
.toolbox-btn.game {
  background: linear-gradient(90deg, #FF6F61 0%, #FFB6B9 100%);
  color: #fff;
}
.toolbox-btn.game:hover {
  background: linear-gradient(90deg, #FFB6B9 0%, #FF6F61 100%);
  box-shadow: 0 8px 32px 0 rgba(255,182,185,0.16);
  transform: translateY(-2px) scale(1.04);
  color: #fff;
}
.toolbox-btn.mbti {
  background: linear-gradient(90deg, #FFD600 0%, #FFA726 100%);
  color: #fff;
}
.toolbox-btn.mbti:hover {
  background: linear-gradient(90deg, #FFA726 0%, #FFD600 100%);
  box-shadow: 0 8px 32px 0 rgba(255,214,0,0.15);
  transform: translateY(-2px) scale(1.04);
  color: #fff;
}
.intervention-card {
  background: linear-gradient(135deg, #e3f0ff 0%, #fafdff 100%);
  border-radius: 22px;
  box-shadow: 0 4px 18px 0 rgba(25,118,210,0.10), 0 1.5px 0 0 #e0eafc inset;
  padding: 38px 38px 32px 38px;
  margin-bottom: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  flex: 1 1 0;
  min-height: 850px;
  justify-content: flex-start;
  height: 100%;
}
.intervention-title-row {
  display: flex;
  align-items: center;
  margin-bottom: 32px;
}
.intervention-rect {
  display: inline-block;
  width: 12px;
  height: 32px;
  background: #1976d2;
  border-radius: 5px;
  margin-right: 18px;
}
.intervention-title {
  font-size: 1.55rem;
  color: #1976d2;
  font-weight: bold;
  letter-spacing: 2px;
}
.intervention-content {
  display: flex;
  gap: 32px;
  width: 100%;
  justify-content: stretch;
  flex: 1 1 0;
  min-height: 0;
  height: 100%;
}
.intervention-item {
  flex: 1 1 0;
  border-radius: 16px;
  box-shadow: 0 2px 12px 0 rgba(25,118,210,0.06);
  padding: 36px 22px 28px 22px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  min-width: 0;
  min-height: 0;
  height: 100%;
  justify-content: flex-start;
}
.intervention-item:nth-child(1) {
  background: linear-gradient(135deg, #FFF6E5 0%, #FFE9D2 100%);
}
.intervention-item:nth-child(2) {
  background: linear-gradient(135deg, #FFF3F0 0%, #FFE6EC 100%);
}
.intervention-item:nth-child(3) {
  background: linear-gradient(135deg, #FFFBE5 0%, #FFF3D2 100%);
}
.item-title {
  font-size: 1.32rem;
  font-weight: bold;
  color: #b97a56;
  display: flex;
  align-items: center;
  margin-bottom: 22px;
  letter-spacing: 1px;
}
.item-icon {
  display: inline-block;
  width: 22px;
  height: 22px;
  margin-right: 8px;
  border-radius: 6px;
}
.item-icon.recommend {
  background: linear-gradient(135deg, #36d1c4 0%, #409eff 100%);
}
.item-icon.peer {
  background: linear-gradient(135deg, #ffb86c 0%, #ff6b81 100%);
}
.item-icon.consult {
  background: linear-gradient(135deg, #7f7fd5 0%, #91eac9 100%);
}
.item-list {
  width: 100%;
  margin-bottom: 18px;
  display: flex;
  flex-direction: column;
  gap: 48px;
}
.item-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 0;
}
.item-info {
  flex: 1 1 0;
  min-width: 0;
}
.item-main {
  font-size: 1.15rem;
  color: #222;
  font-weight: 700;
  margin-bottom: 2px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.item-sub {
  font-size: 1.08rem;
  color: #7a4c00;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.item-btn {
  font-size: 1.18rem;
  padding: 10px 28px;
  border-radius: 9px;
  border: none;
  font-weight: 700;
  cursor: pointer;
  transition: background 0.18s, color 0.18s, box-shadow 0.18s;
  box-shadow: 0 2px 8px 0 rgba(255,179,71,0.10);
  background: #fff3e0;
  color: #d94f00;
  margin-left: 16px;
}
.item-btn.reserve {
  background: linear-gradient(90deg, #FF6F61 0%, #FFB347 100%);
  color: #fff;
}
.item-btn.reserve:hover {
  background: linear-gradient(90deg, #FFB347 0%, #FF6F61 100%);
}
.item-btn.join {
  background: linear-gradient(90deg, #FFA07A 0%, #FFD580 100%);
  color: #fff;
}
.item-btn.join:hover {
  background: linear-gradient(90deg, #FFD580 0%, #FFA07A 100%);
}
.item-more {
  width: 100%;
  font-size: 1.13rem;
  font-weight: 700;
  border: none;
  border-radius: 12px;
  padding: 13px 0;
  margin-top: 14px;
  box-shadow: 0 2px 8px 0 rgba(255,179,71,0.08);
  letter-spacing: 1px;
  cursor: pointer;
  transition: background 0.16s;
  display: block;
}
.item-more.more-course {
  background: linear-gradient(90deg, #FFE0B2 0%, #FFB74D 100%);
  color: #fff;
}
.item-more.more-course:hover {
  background: linear-gradient(90deg, #FFB74D 0%, #FFE0B2 100%);
}
.item-more.more-group {
  background: linear-gradient(90deg, #FFD6E0 0%, #FFB6B9 100%);
  color: #fff;
}
.item-more.more-group:hover {
  background: linear-gradient(90deg, #FFB6B9 0%, #FFD6E0 100%);
}
.consult-emergency {
  width: 100%;
  background: linear-gradient(90deg, #FFD6A0 0%, #FFB6B9 100%);
  color: #fff;
  font-size: 1.13rem;
  font-weight: 800;
  border: none;
  border-radius: 12px;
  padding: 13px 0;
  margin-bottom: 18px;
  box-shadow: 0 4px 18px 0 rgba(255,182,185,0.13);
  letter-spacing: 1px;
  cursor: pointer;
  transition: background 0.18s;
}
.consult-emergency:hover {
  background: linear-gradient(90deg, #FFB6B9 0%, #FFD6A0 100%);
}
/* 心理咨询师卡片 */
.consult-list {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 48px;
  margin-bottom: 10px;
}
.consult-card {
  background: #fff7e0;
  border-radius: 12px;
  box-shadow: 0 2px 8px 0 rgba(255,179,71,0.08);
  padding: 14px 12px 12px 12px;
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  min-width: 0;
}
.consult-info {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  flex: 1 1 0;
  min-width: 0;
}
.consult-name {
  font-size: 1.12rem;
  font-weight: bold;
  color: #b97a56;
  margin-bottom: 4px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.consult-desc {
  font-size: 1.01rem;
  color: #a67c52;
  margin-bottom: 6px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.consult-btn {
  font-size: 1.08rem;
  padding: 7px 18px;
  border-radius: 8px;
  border: none;
  font-weight: 700;
  background: linear-gradient(90deg, #FFD6A0 0%, #FFB6B9 100%);
  color: #fff;
  cursor: pointer;
  margin-top: 4px;
  transition: background 0.18s;
}
.consult-btn:hover {
  background: linear-gradient(90deg, #FFB6B9 0%, #FFD6A0 100%);
}
.consult-photo {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  object-fit: cover;
  margin-left: 14px;
  background: #f5e9e0;
  border: 2px solid #ffe9d2;
  flex-shrink: 0;
}
.consult-more {
  width: 100%;
  background: linear-gradient(90deg, #FFE0B2 0%, #FFB74D 100%);
  color: #fff;
  font-size: 1.11rem;
  font-weight: 700;
  border: none;
  border-radius: 10px;
  padding: 10px 0;
  margin-top: 10px;
  box-shadow: 0 2px 8px 0 rgba(255,179,71,0.06);
  letter-spacing: 1px;
  cursor: pointer;
  transition: background 0.16s;
}
.consult-more:hover {
  background: linear-gradient(90deg, #FFB74D 0%, #FFE0B2 100%);
}
</style>
