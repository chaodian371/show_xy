<template>
  <div class="group-portrait-container">
    <!-- 页面头部 -->
    <div class="profile-header">
      <div class="page-title">
        <h1>群体画像分析</h1>
        <p>全面展示学生群体的整体特征与发展趋势</p>
      </div>
      <div class="refresh-actions">
        <el-button 
          type="primary" 
          :icon="Refresh"
          @click="handleRefresh"
          size="large"
          :loading="loading"
        >
          刷新数据
        </el-button>
      </div>
    </div>

    <!-- 主要内容区域 -->
    <div class="profile-content">
      <!-- 群体统计概览 -->
      <el-card class="section-card" shadow="hover" v-loading="loading">
      <template #header>
          <div class="card-header">
            <div class="header-left">
              <el-icon :size="20" color="#409eff"><DataAnalysis /></el-icon>
              <span>群体统计概览</span>
            </div>
            <div class="header-right">
              <el-radio-group v-model="overviewStatus" size="small">
                <el-radio-button label="在读">在读</el-radio-button>
                <el-radio-button label="毕业">毕业</el-radio-button>
                <el-radio-button label="全部">全部</el-radio-button>
              </el-radio-group>
            </div>
        </div>
      </template>
        
        <div class="overview-section">
          <div class="overview-grid">
            <!-- 学生类型分布 -->
            <div class="chart-item sunburst-chart">
              <h4 class="chart-title">{{ overviewStatus === '在读' ? '在读学生类型分布' : overviewStatus === '毕业' ? '毕业学生类型分布' : '全部学生类型分布' }}</h4>
              <div class="chart-divider"></div>
              <v-chart :option="studentTypeSunburstOption" autoresize style="height: 400px" />
            </div>
            
            <!-- 各学院学生分布 -->
            <div class="chart-item">
              <div class="chart-header">
                <h4 class="chart-title">{{ overviewStatus === '在读' ? '在读学生学院分布' : overviewStatus === '毕业' ? '毕业学生学院分布' : '全部学生学院分布' }}</h4>
                <div class="college-info">12个学院</div>
              </div>
              <div class="chart-divider"></div>
              <v-chart :option="collegeDistributionOption" autoresize style="height: 300px" />
            </div>
          </div>
          
          <div class="trends-grid">
            <!-- 近三年学生在读人数变化趋势 -->
            <div class="chart-item">
              <div class="chart-header">
                <h4 class="chart-title">{{ overviewStatus === '在读' ? '在读人数变化趋势' : overviewStatus === '毕业' ? '毕业人数变化趋势' : '全部人数变化趋势' }}{{ trendTimeRange === '5' ? '（近五年）' : trendTimeRange === '10' ? '（近十年）' : '（全部）' }}</h4>
                <el-select v-model="trendTimeRange" placeholder="时间范围" size="small" style="width: 120px;">
                  <el-option label="近五年" value="5" />
                  <el-option label="近十年" value="10" />
                  <el-option label="全部" value="all" />
          </el-select>
              </div>
              <div class="chart-divider"></div>
              <v-chart :option="studentTrendOption" autoresize style="height: 280px" />
            </div>
            
            <!-- 近三届学生毕业花费时间变化 -->
            <div class="chart-item">
              <div class="chart-header">
                <h4 class="chart-title">毕业花费时间变化趋势{{ graduationTimeRange === '5' ? '（近五年）' : graduationTimeRange === '10' ? '（近十年）' : '（全部）' }}</h4>
                <el-select v-model="graduationTimeRange" placeholder="时间范围" size="small" style="width: 120px;">
                  <el-option label="近五年" value="5" />
                  <el-option label="近十年" value="10" />
                  <el-option label="全部" value="all" />
                </el-select>
              </div>
              <div class="chart-divider"></div>
              <v-chart :option="graduationTimeOption" autoresize style="height: 280px" />
            </div>
          </div>
        </div>
      </el-card>

      <!-- 六力群体分析对比 -->
      <el-card class="section-card" shadow="hover">
        <template #header>
          <div class="card-header">
            <div class="header-left">
              <el-icon :size="20" color="#409eff"><TrendCharts /></el-icon>
              <span>六力群体分析对比</span>
            </div>
        </div>
      </template>
        
        <div class="six-powers-analysis">
        <!-- 筛选表单 -->
          <div class="filter-form">
        <div class="filter-results">
              <!-- 筛选结果显示 -->
              <div v-if="currentFilters.length > 0" class="filter-results">
                <div v-for="(filter, index) in currentFilters" :key="filter.id" class="filter-result-item">
                  <span class="filter-label">筛选{{ index + 1 }}：</span>
                  <span class="filter-content">{{ filter.description }}</span>
                  <el-button type="text" size="small" @click="removeFilter(index)" class="remove-filter">
                    <el-icon><Close /></el-icon>
                  </el-button>
                </div>
              </div>
            </div>
            
            <div class="filter-row">
              <div class="filter-group">
                <label class="filter-label">年级</label>
                <el-select v-model="sixPowersFilters.grade" placeholder="选择年级" size="small" class="filter-item">
            <el-option label="全部年级" value="all" />
            <el-option label="2021级" value="2021" />
            <el-option label="2022级" value="2022" />
            <el-option label="2023级" value="2023" />
          </el-select>
              </div>
              <div class="filter-group">
                <label class="filter-label">学院</label>
                <el-select v-model="sixPowersFilters.college" placeholder="选择学院" size="small" class="filter-item">
                  <el-option label="全部学院" value="all" />
                  <el-option label="计算机学院" value="computer" />
                  <el-option label="理学院" value="science" />
                  <el-option label="工学院" value="engineering" />
          </el-select>
        </div>
              <div class="filter-group">
                <label class="filter-label">学科</label>
                <el-select v-model="sixPowersFilters.discipline" placeholder="选择学科" size="small" class="filter-item">
                  <el-option label="全部学科" value="all" />
                  <el-option label="计算机科学与技术" value="cs" />
                  <el-option label="软件工程" value="se" />
                  <el-option label="人工智能" value="ai" />
                </el-select>
          </div>
              <div class="filter-group">
                <label class="filter-label">学生类型</label>
                <el-select v-model="sixPowersFilters.studentType" placeholder="选择学生类型" size="small" class="filter-item">
                  <el-option label="全部类型" value="all" />
                  <el-option label="学硕" value="academic_master" />
                  <el-option label="专硕" value="professional_master" />
                  <el-option label="非全硕士" value="parttime_master" />
                  <el-option label="学博" value="academic_doctor" />
                  <el-option label="专博" value="professional_doctor" />
                  <el-option label="非全博士" value="parttime_doctor" />
                </el-select>
          </div>
              <div class="filter-group">
                <label class="filter-label">导师</label>
                <el-input v-model="sixPowersFilters.mentor" placeholder="输入导师姓名" size="small" class="filter-item" />
          </div>
              <div class="filter-group">
                <label class="filter-label">姓名</label>
                <el-input v-model="sixPowersFilters.name" placeholder="输入学生姓名" size="small" class="filter-item" />
        </div>
              <div class="filter-group">
                <label class="filter-label">时间</label>
                <el-date-picker v-model="sixPowersFilters.time" type="daterange" placeholder="选择时间" size="small" class="filter-item" />
      </div>
            </div>
            
            <!-- 第二行筛选条件 -->
            <div class="filter-row">
              <div class="filter-group">
                <label class="filter-label">六力</label>
                <el-select v-model="sixPowersFilters.sixPower" placeholder="选择六力类型" size="small" class="filter-item">
                  <el-option label="全部六力" value="all" />
                  <el-option label="硬实力" value="hard" />
                  <el-option label="软实力" value="soft" />
                  <el-option label="转化力" value="transformation" />
                  <el-option label="平衡力" value="balance" />
                  <el-option label="发展力" value="development" />
                  <el-option label="模范力" value="roleModel" />
                </el-select>
              </div>
            </div>
            <div class="filter-button-row">
              <el-button type="primary" size="small" @click="applySixPowersFilters">添加筛选</el-button>
              <el-button type="default" size="small" @click="resetSixPowersFilters">筛选重置</el-button>
            </div>
        </div>
          
          <div class="analysis-content">
            <!-- 图表行：雷达图和轨迹图 -->
            <div class="charts-row">
              <!-- 六力雷达图 -->
              <div class="radar-section">
                <div class="chart-header">
                  <h4 class="section-title">六力雷达图</h4>
                </div>
                <div class="radar-container">
                  <v-chart :option="sixPowersRadarOption" autoresize style="height: 400px" />
                </div>
              </div>
              
              <!-- 成长轨迹动态图 -->
              <div class="trajectory-section">
                <div class="chart-header">
                  <h4 class="section-title">成长轨迹动态图</h4>
                </div>
                <v-chart :option="trajectoryOption" autoresize style="height: 400px" />
              </div>
            </div>
            
            <!-- 六力详细诊断面板 -->
            <div class="diagnosis-section">
              <div class="chart-header" @click="diagnosisPanelCollapsed = !diagnosisPanelCollapsed" style="cursor: pointer;">
                <div class="header-content">
                  <h4 class="section-title">六力详细诊断面板</h4>
                  <div class="section-subtitle">
                    {{ currentFilters.length > 0 ? `显示${currentFilters.length}个筛选群体的六力平均值对比` : '显示全部学生的六力平均值' }}
                  </div>
                </div>
                <el-icon :class="['collapse-icon', { 'collapsed': diagnosisPanelCollapsed }]">
                  <ArrowDown />
                </el-icon>
              </div>
              
              <div v-show="!diagnosisPanelCollapsed" class="diagnosis-content">
                
                <div class="powers-diagnosis">
                <div v-for="power in sixPowers" :key="power.name" class="power-diagnosis">
                  <div class="power-header">
                    <h5 class="power-title">■{{ power.name }}</h5>
                    <div class="power-averages">
                      <template v-if="currentFilters.length > 0">
                        <span v-for="(avg, index) in power.averages" :key="index" class="filter-avg">
                          筛选{{ index + 1 }}: {{ avg.toFixed(1) }}
                          <span v-if="index < power.averages.length - 1"> | </span>
                        </span>
                        <span class="all-avg"> | 全部平均: {{ allStudentsSixPowers.find(p => p.name === power.name)?.avg.toFixed(1) }}</span>
                      </template>
                      <template v-else>
                        全部平均: {{ power.averages[0].toFixed(1) }}
                      </template>
                    </div>
                  </div>
                  <div class="power-metrics">
                    <div v-for="metric in power.metrics" :key="metric.name" class="metric-item">
                      <span class="metric-name">{{ metric.name }}</span>
                      <span class="metric-value">
                        <template v-if="currentFilters.length > 0">
                          <span v-for="(value, index) in metric.values" :key="index" class="filter-value">
                            筛选{{ index + 1 }}: {{ value.toFixed(1) }}
                            <span v-if="index < metric.values.length - 1"> | </span>
                          </span>
                          <span class="all-value"> | 全部: {{ allStudentsSixPowers.find(p => p.name === power.name)?.metrics.find(m => m.name === metric.name)?.value.toFixed(1) }}</span>
                        </template>
                        <template v-else>
                          全部: {{ metric.values[0].toFixed(1) }}
                        </template>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              </div>
            </div>
        </div>
      </div>
    </el-card>

      <!-- 学生分数排序表 -->
      <el-card class="section-card" shadow="hover">
      <template #header>
          <div class="card-header">
            <div class="header-left">
              <el-icon :size="20" color="#409eff"><List /></el-icon>
              <span>学生分数排序表</span>
        </div>
          </div>
      </template>
        
        <div class="score-ranking">
          <!-- 筛选表单 -->
          <div class="filter-form">
            <!-- 筛选结果显示 -->
            <div v-if="scoreRankingCurrentFilter.hasFilter" class="filter-results">
              <div class="filter-result-item">
                <span class="filter-label">当前筛选：</span>
                <span class="filter-content">{{ scoreRankingCurrentFilter.description }}</span>
                <el-button type="text" size="small" @click="clearScoreRankingFilter" class="remove-filter">
                  <el-icon><Close /></el-icon>
                </el-button>
              </div>
            </div>
            
            <div class="filter-row">
              <div class="filter-group">
                <label class="filter-label">年级</label>
                <el-select v-model="scoreRankingFilters.grade" placeholder="选择年级" size="small" class="filter-item">
                  <el-option label="全部年级" value="all" />
                  <el-option label="2021级" value="2021" />
                  <el-option label="2022级" value="2022" />
                  <el-option label="2023级" value="2023" />
                </el-select>
              </div>
              <div class="filter-group">
                <label class="filter-label">学院</label>
                <el-select v-model="scoreRankingFilters.college" placeholder="选择学院" size="small" class="filter-item">
                  <el-option label="全部学院" value="all" />
                  <el-option label="计算机学院" value="computer" />
                  <el-option label="理学院" value="science" />
                  <el-option label="工学院" value="engineering" />
                </el-select>
              </div>
              <div class="filter-group">
                <label class="filter-label">学科</label>
                <el-select v-model="scoreRankingFilters.discipline" placeholder="选择学科" size="small" class="filter-item">
                  <el-option label="全部学科" value="all" />
                  <el-option label="计算机科学与技术" value="cs" />
                  <el-option label="软件工程" value="se" />
                  <el-option label="人工智能" value="ai" />
                </el-select>
              </div>
              <div class="filter-group">
                <label class="filter-label">学生类型</label>
                <el-select v-model="scoreRankingFilters.studentType" placeholder="选择学生类型" size="small" class="filter-item">
                  <el-option label="全部类型" value="all" />
                  <el-option label="学硕" value="academic_master" />
                  <el-option label="专硕" value="professional_master" />
                  <el-option label="非全硕士" value="parttime_master" />
                  <el-option label="学博" value="academic_doctor" />
                  <el-option label="专博" value="professional_doctor" />
                  <el-option label="非全博士" value="parttime_doctor" />
                </el-select>
              </div>
              <div class="filter-group">
                <label class="filter-label">导师</label>
                <el-input v-model="scoreRankingFilters.mentor" placeholder="输入导师姓名" size="small" class="filter-item" />
            </div>
              <div class="filter-group">
                <label class="filter-label">姓名</label>
                <el-input v-model="scoreRankingFilters.name" placeholder="输入学生姓名" size="small" class="filter-item" />
              </div>
              <div class="filter-group">
                <label class="filter-label">时间</label>
                <el-date-picker v-model="scoreRankingFilters.time" type="daterange" placeholder="选择时间" size="small" class="filter-item" />
              </div>
            </div>
            <div class="filter-button-row">
              <el-button type="primary" size="small" @click="applyScoreRankingFilters">应用筛选</el-button>
              <el-button type="default" size="small" @click="resetScoreRankingFilters">筛选重置</el-button>
            </div>
          </div>
          
          <!-- 学生表格 -->
          <el-table :data="filteredStudentTableData" border stripe height="400" style="width: 100%;">
            <el-table-column prop="studentId" label="学号" width="120" />
            <el-table-column prop="name" label="姓名" width="100" />
            <el-table-column prop="college" label="学院" width="150" />
            <el-table-column prop="discipline" label="学科" width="150" />
            <el-table-column prop="studentType" label="学生类型" width="100" />
            <el-table-column prop="mentor" label="导师" width="120" />
            <el-table-column prop="hardPower" label="硬实力" width="100" sortable />
            <el-table-column prop="softPower" label="软实力" width="100" sortable />
            <el-table-column prop="transformationPower" label="转化力" width="100" sortable />
            <el-table-column prop="balancePower" label="平衡力" width="100" sortable />
            <el-table-column prop="developmentPower" label="发展力" width="100" sortable />
            <el-table-column prop="roleModelPower" label="模范力" width="100" sortable />
            <el-table-column prop="comprehensiveScore" label="综合评分" width="110" sortable />
            </el-table>
          
          <!-- 统计信息 -->
          <div class="table-summary">
            <span class="summary-item">合计学生数: {{ totalStudents }}</span>
            <span class="summary-item">平均综合分: {{ avgComprehensiveScore }}</span>
            <span class="summary-item">平均硬实力: {{ avgHardPower }}</span>
            <span class="summary-item">平均软实力: {{ avgSoftPower }}</span>
        </div>
      </div>
    </el-card>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch, nextTick } from 'vue'
import { use } from 'echarts/core'
import { CanvasRenderer } from 'echarts/renderers'
import { PieChart, BarChart, LineChart, RadarChart, SunburstChart } from 'echarts/charts'
import {
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent
} from 'echarts/components'
import VChart from 'vue-echarts'
import { 
  Refresh, 
  DataAnalysis, 
  TrendCharts, 
  Document, 
  List,
  Close,
  ArrowDown
} from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import {
  getStudentTypeDistribution,
  getCollegeDistribution,
  getGroupTrends,
  getGraduationTimeTrends,
  refreshOverviewData,
  getSixPowersData,
  getStudentRankingData,
  getGrowthTrajectoryData
} from '@/api/admin'

// 注册 ECharts 组件
use([
  CanvasRenderer,
  PieChart,
  BarChart,
  LineChart,
  RadarChart,
  SunburstChart,
  TitleComponent,
  TooltipComponent,
  LegendComponent,
  GridComponent
])

// 筛选条件 - 六力群体分析对比
const sixPowersFilters = ref({
  grade: 'all',
  college: 'all',
  discipline: 'all',
  studentType: 'all',
  sixPower: 'all',
  team: 'all',
  mentor: '',
  name: '',
  time: null
})

// 筛选条件 - 学生分数排序表
const scoreRankingFilters = ref({
  grade: 'all',
  college: 'all',
  discipline: 'all',
  studentType: 'all',
  team: 'all',
  mentor: '',
  name: '',
  time: null
})

// 当前筛选条件 - 六力群体分析对比（支持最多四个群体）
const currentFilters = ref([])

// 当前筛选条件 - 学生分数排序表
const scoreRankingCurrentFilter = ref({
  description: '',
  hasFilter: false
})

// 数据加载状态
const loading = ref(false)

// 折叠状态
const diagnosisPanelCollapsed = ref(true)

// API数据 - 群体统计概览
const studentTypeDistribution = ref(null)
const collegeDistribution = ref(null)
const groupTrends = ref(null)
const graduationTimeTrends = ref(null)

// 六力数据 - 全部学生平均值
const allStudentsSixPowers = ref([
  {
    name: '硬实力',
    avg: 73,
    metrics: [
      { name: '核心论文', value: 2.1 },
      { name: '专利授权', value: 0.8 },
      { name: '课程成绩', value: 85.2 },
      { name: '技术报告', value: 3.5 },
      { name: '科研项目', value: 1.2 }
    ]
  },
  {
    name: '软实力',
    avg: 68,
    metrics: [
      { name: '学生干部级别', value: 2.3 },
      { name: '组织活动规模', value: 150 },
      { name: '英语六级成绩', value: 520 },
      { name: '演讲比赛获奖', value: 1.2 },
      { name: '媒体发表', value: 2.1 }
    ]
  },
  {
    name: '转化力',
    avg: 65,
    metrics: [
      { name: '竞赛获奖', value: 2.8 },
      { name: '成果转化', value: 0.5 },
      { name: '企业合作', value: 1.2 },
      { name: '项目落地', value: 0.8 },
      { name: '技术转移', value: 0.3 }
    ]
  },
  {
    name: '平衡力',
    avg: 72,
    metrics: [
      { name: '压力指数', value: 65 },
      { name: '作息规律', value: 7.2 },
      { name: '社交频率', value: 3.8 },
      { name: '心理咨询', value: 0.5 },
      { name: '运动频率', value: 2.1 }
    ]
  },
  {
    name: '发展力',
    avg: 70,
    metrics: [
      { name: '实习次数', value: 1.8 },
      { name: '专业培训', value: 3.2 },
      { name: '行业峰会参与', value: 1.5 }
    ]
  },
  {
    name: '模范力',
    avg: 69,
    metrics: [
      { name: '荣誉奖项', value: 2.5 },
      { name: '品德评分', value: 88.5 },
      { name: '政治面貌', value: 2.8 },
      { name: '媒体报道', value: 1.2 },
      { name: '志愿服务时长', value: 45 }
    ]
  }
])

// 六力数据 - 筛选后的数据
const sixPowers = ref([
  {
    name: '硬实力',
    averages: [73],
    metrics: [
      { name: '核心论文', values: [2.1] },
      { name: '专利授权', values: [0.8] },
      { name: '课程成绩', values: [85.2] },
      { name: '技术报告', values: [3.5] },
      { name: '科研项目', values: [1.2] }
    ]
  },
  {
    name: '软实力',
    averages: [68],
    metrics: [
      { name: '学生干部级别', values: [2.3] },
      { name: '组织活动规模', values: [150] },
      { name: '英语六级成绩', values: [520] },
      { name: '演讲比赛获奖', values: [1.2] },
      { name: '媒体发表', values: [2.1] }
    ]
  },
  {
    name: '转化力',
    averages: [65],
    metrics: [
      { name: '竞赛获奖', values: [2.8] },
      { name: '成果转化', values: [0.5] },
      { name: '企业合作', values: [1.2] },
      { name: '项目落地', values: [0.8] },
      { name: '技术转移', values: [0.3] }
    ]
  },
  {
    name: '平衡力',
    averages: [72],
    metrics: [
      { name: '压力指数', values: [65] },
      { name: '作息规律', values: [7.2] },
      { name: '社交频率', values: [3.8] },
      { name: '心理咨询', values: [0.5] },
      { name: '运动频率', values: [2.1] }
    ]
  },
  {
    name: '发展力',
    averages: [70],
    metrics: [
      { name: '实习次数', values: [1.8] },
      { name: '专业培训', values: [3.2] },
      { name: '行业峰会参与', values: [1.5] }
    ]
  },
  {
    name: '模范力',
    averages: [69],
    metrics: [
      { name: '荣誉奖项', values: [2.5] },
      { name: '品德评分', values: [88.5] },
      { name: '政治面貌', values: [2.8] },
      { name: '媒体报道', values: [1.2] },
      { name: '志愿服务时长', values: [45] }
    ]
  }
])

// 趋势图时间范围
const trendTimeRange = ref('5')

// 趋势数据 - 改为ref，支持动态更新
const trendData = ref({
  years: [],
  academicMaster: [],
  professionalMaster: [],
  partTimeMaster: [],
  academicDoctor: [],
  professionalDoctor: [],
  partTimeDoctor: [],
  total: []
})

// 毕业时间图时间范围
const graduationTimeRange = ref('5')

// 毕业时间数据
const graduationData = ref({
  years: [],
  master: [],
  doctor: []
})

// 群体概览状态
const overviewStatus = ref('在读')

// 学生表格数据
const studentTableData = ref([])

// 统计信息 - 根据筛选后的数据动态计算
const totalStudents = computed(() => filteredStudentTableData.value.length)

const avgComprehensiveScore = computed(() => {
  if (filteredStudentTableData.value.length === 0) return 0
  const sum = filteredStudentTableData.value.reduce((acc, student) => acc + student.comprehensiveScore, 0)
  return (sum / filteredStudentTableData.value.length).toFixed(1)
})

const avgHardPower = computed(() => {
  if (filteredStudentTableData.value.length === 0) return 0
  const sum = filteredStudentTableData.value.reduce((acc, student) => acc + student.hardPower, 0)
  return (sum / filteredStudentTableData.value.length).toFixed(1)
})

const avgSoftPower = computed(() => {
  if (filteredStudentTableData.value.length === 0) return 0
  const sum = filteredStudentTableData.value.reduce((acc, student) => acc + student.softPower, 0)
  return (sum / filteredStudentTableData.value.length).toFixed(1)
})

// 筛选后的学生表格数据 - 现在直接使用API返回的数据
const filteredStudentTableData = computed(() => {
  return studentTableData.value
})



// 学生类型分布图表配置
const studentTypeSunburstOption = computed(() => {
  // 使用API数据
  const currentData = studentTypeDistribution.value || { total: 0, data: [] }
  
  return {
    tooltip: {
      trigger: 'item',
      backgroundColor: '#ffffff',
      borderColor: '#e4e7ed',
      borderWidth: 1,
      textStyle: {
        color: '#303133',
        fontSize: 12
      },
      formatter: function(params) {
        const data = params.data
        if (data.children && data.children.length > 0) {
          // 内圈学位类型
          const academicCount = data.children.filter(child => child.name.includes('学术型')).reduce((sum, child) => sum + child.value, 0)
          const professionalCount = data.children.filter(child => child.name.includes('专业型')).reduce((sum, child) => sum + child.value, 0)
          const otherCount = data.children.filter(child => child.name.includes('非全')).reduce((sum, child) => sum + child.value, 0)
          
          let tooltip = `<div style="padding: 8px;">
            <div style="font-size: 14px; font-weight: bold; margin-bottom: 8px; color: #303133;">
              ${data.name}: ${data.value}人
            </div>`
          
          if (academicCount > 0) {
            const percentage = ((academicCount / data.value) * 100).toFixed(1)
            tooltip += `<div style="margin: 4px 0;">
              <span style="display: inline-block; width: 10px; height: 10px; background: ${data.name === '博士' ? '#A78BFA' : '#FBBF24'}; border-radius: 50%; margin-right: 8px;"></span>
              学术型: ${academicCount}人 (${percentage}%)
            </div>`
          }
          
          if (professionalCount > 0) {
            const percentage = ((professionalCount / data.value) * 100).toFixed(1)
            tooltip += `<div style="margin: 4px 0;">
              <span style="display: inline-block; width: 10px; height: 10px; background: ${data.name === '博士' ? '#C4B5FD' : '#FCD34D'}; border-radius: 50%; margin-right: 8px;"></span>
              专业型: ${professionalCount}人 (${percentage}%)
            </div>`
          }
          
          if (otherCount > 0) {
            const percentage = ((otherCount / data.value) * 100).toFixed(1)
            tooltip += `<div style="margin: 4px 0;">
              <span style="display: inline-block; width: 10px; height: 10px; background: ${data.name === '博士' ? '#DDD6FE' : '#FDE68A'}; border-radius: 50%; margin-right: 8px;"></span>
              非全: ${otherCount}人 (${percentage}%)
            </div>`
          }
          
          tooltip += '</div>'
          return tooltip
        } else {
          // 外圈具体类型
          const percentage = ((data.value / currentData.total) * 100).toFixed(1)
          return `<div style="padding: 8px;">
            <div style="font-size: 14px; font-weight: bold; color: #303133;">
              ${data.name}: ${data.value}人 (${percentage}%)
            </div>
          </div>`
        }
      }
    },
    series: [
      {
        type: 'sunburst',
        data: currentData.data.map(item => ({
          name: item.name,
          value: item.value,
          itemStyle: { 
            color: item.name === '博士' ? '#8B5CF6' : '#F59E0B',
            borderColor: '#fff',
            borderWidth: 2,
            shadowBlur: 8,
            shadowColor: item.name === '博士' ? 'rgba(139, 92, 246, 0.3)' : 'rgba(245, 158, 11, 0.3)'
          },
          children: item.children.map(child => ({
            name: child.name,
            value: child.value,
            itemStyle: { 
              color: child.name.includes('博士') ? 
                (child.name.includes('学术型') ? '#A78BFA' : child.name.includes('专业型') ? '#C4B5FD' : '#DDD6FE') :
                (child.name.includes('学术型') ? '#FBBF24' : child.name.includes('专业型') ? '#FCD34D' : '#FDE68A'),
              borderColor: '#fff',
              borderWidth: 1,
              shadowBlur: 6,
              shadowColor: child.name.includes('博士') ? 'rgba(167, 139, 250, 0.2)' : 'rgba(251, 191, 36, 0.2)'
            }
          }))
        })),
        radius: [25, 110],
        center: ['50%', '50%'],
        highlightPolicy: 'ancestor',
        nodeClick: false,
        sort: null,
        emphasis: {
          focus: 'ancestor',
          itemStyle: {
            shadowBlur: 25,
            shadowColor: 'rgba(0, 0, 0, 0.4)',
            borderWidth: 3,
            borderColor: '#fff',
            opacity: 0.9
          },
          scaleSize: 1.05
        },
        levels: [
          {},
          {
            // 内圈 - 学位类型
            r0: 25,
            r: 65,
            label: {
              show: true,
              position: 'inside',
              fontSize: 12,
              fontWeight: 'bold',
              color: '#fff',
              textShadowColor: 'rgba(0, 0, 0, 0.6)',
              textShadowBlur: 3,
              formatter: function(params) {
                const percentage = ((params.data.value / currentData.total) * 100).toFixed(1)
                return `${params.data.name}\n${percentage}%`
              }
            },
            itemStyle: {
              borderWidth: 2,
              borderColor: '#fff',
              shadowBlur: 12,
              shadowColor: 'rgba(0, 0, 0, 0.15)'
            }
          },
          {
            // 外圈 - 培养类型
            r0: 65,
            r: 110,
            label: {
              show: true,
              position: 'inside',
              fontSize: 12,
              color: '#fff',
              fontWeight: 'bold',
              textShadowColor: 'rgba(0, 0, 0, 0.6)',
              textShadowBlur: 3,
              formatter: function(params) {
                const trainingType = params.data.name.split('-')[1]
                return trainingType
              }
            },
            itemStyle: {
              borderWidth: 2,
              borderColor: '#fff',
              shadowBlur: 10,
              shadowColor: 'rgba(0, 0, 0, 0.12)'
            }
          }
        ],
        animationType: 'scale',
        animationEasing: 'cubicInOut',
        animationDuration: 1000
      }
    ]
  }
})




// 学院分布图表配置
const collegeDistributionOption = computed(() => {
  // 使用API数据
  const apiData = collegeDistribution.value
  
  // 默认的学院名称
  let xAxisData = ['信通院', '电子院', '计院', '网安院', '集电院', '自动化院', '经管院', '理学院', '人文院', '数媒院', '马院', '其他院']
  let series = []
  
  if (apiData && Array.isArray(apiData)) {
    // API数据格式：数组，每个元素包含name和value
    xAxisData = apiData.map(item => item.name)
    series = [
      {
        name: '学硕',
        type: 'bar',
        stack: '硕士',
        data: apiData.map(item => Math.max(1, Math.floor(item.value * 0.30))),
        itemStyle: { color: '#409EFF' }
      },
      {
        name: '专硕',
        type: 'bar',
        stack: '硕士',
        data: apiData.map(item => Math.max(1, Math.floor(item.value * 0.40))),
        itemStyle: { color: '#67C23A' }
      },
      {
        name: '非全硕士',
        type: 'bar',
        stack: '硕士',
        data: apiData.map(item => Math.max(1, Math.floor(item.value * 0.15))),
        itemStyle: { color: '#E6A23C' }
      },
      {
        name: '学博',
        type: 'bar',
        stack: '博士',
        data: apiData.map(item => Math.max(1, Math.floor(item.value * 0.30))),
        itemStyle: { color: '#F56C6C' }
      },
      {
        name: '专博',
        type: 'bar',
        stack: '博士',
        data: apiData.map(item => Math.max(1, Math.floor(item.value * 0.15))),
        itemStyle: { color: '#909399' }
      },
      {
        name: '非全博士',
        type: 'bar',
        stack: '博士',
        data: apiData.map(item => Math.max(1, Math.floor(item.value * 0.10))),
        itemStyle: { color: '#9C27B0' }
      }
    ]
  }
  
  return {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow'
      },
      formatter: function(params) {
        if (apiData && Array.isArray(apiData)) {
          // API数据格式的tooltip - 使用原有的复杂格式
          let tooltip = `<div style="padding: 8px;">
            <div style="font-size: 14px; font-weight: bold; margin-bottom: 8px; color: #303133;">
              ${params[0].axisValue}
            </div>`
          
          // 按学院分组显示数据
          const masterData = params.filter(p => p.seriesName.includes('硕士'))
          const doctorData = params.filter(p => p.seriesName.includes('博士'))
          
          // 显示所有系列的数据
          params.forEach(p => {
            const color = p.color
            tooltip += `<div style="margin: 4px 0;">
              <span style="display: inline-block; width: 10px; height: 10px; background: ${color}; border-radius: 50%; margin-right: 8px;"></span>
              ${p.seriesName}: ${p.value}人
            </div>`
          })
          
          // 正确计算硕士和博士总数（排除非全）
          const masterTotal = params.filter(p => 
            p.seriesName === '学硕' || p.seriesName === '专硕' || p.seriesName === '非全硕士'
          ).reduce((sum, p) => sum + p.value, 0)
          
          const doctorTotal = params.filter(p => 
            p.seriesName === '学博' || p.seriesName === '专博' || p.seriesName === '非全博士'
          ).reduce((sum, p) => sum + p.value, 0)
          
          tooltip += `<div style="margin: 8px 0; padding-top: 8px; border-top: 1px solid #e4e7ed;">
            <div style="font-weight: bold; color: #409eff;">硕士总计: ${masterTotal}人</div>
            <div style="font-weight: bold; color: #67c23a;">博士总计: ${doctorTotal}人</div>
          </div>`
          
          tooltip += '</div>'
          return tooltip
        } else {
          // 原有格式的tooltip
          let tooltip = `<div style="padding: 8px;">
            <div style="font-size: 14px; font-weight: bold; margin-bottom: 8px; color: #303133;">
              ${params[0].axisValue}
            </div>`
          
          // 按学院分组显示数据
          const masterData = params.filter(p => p.seriesName.includes('硕士'))
          const doctorData = params.filter(p => p.seriesName.includes('博士'))
          
          if (masterData.length > 0) {
            // 正确计算硕士总数（排除非全）
            const masterTotal = params.filter(p => 
              p.seriesName === '学硕' || p.seriesName === '专硕' || p.seriesName === '非全硕士'
            ).reduce((sum, p) => sum + p.value, 0)
            
            tooltip += `<div style="margin: 8px 0;">
              <div style="font-weight: bold; color: #409eff;">硕士: ${masterTotal}人</div>`
            masterData.forEach(p => {
              const color = p.color
              tooltip += `<div style="margin: 4px 0;">
                <span style="display: inline-block; width: 10px; height: 10px; background: ${color}; border-radius: 50%; margin-right: 8px;"></span>
                ${p.seriesName}: ${p.value}人
              </div>`
            })
            tooltip += '</div>'
          }
          
          if (doctorData.length > 0) {
            // 正确计算博士总数（排除非全）
            const doctorTotal = params.filter(p => 
              p.seriesName === '学博' || p.seriesName === '专博' || p.seriesName === '非全博士'
            ).reduce((sum, p) => sum + p.value, 0)
            
            tooltip += `<div style="margin: 8px 0;">
              <div style="font-weight: bold; color: #67c23a;">博士: ${doctorTotal}人</div>`
            doctorData.forEach(p => {
              const color = p.color
              tooltip += `<div style="margin: 4px 0;">
                <span style="display: inline-block; width: 10px; height: 10px; background: ${color}; border-radius: 50%; margin-right: 8px;"></span>
                ${p.seriesName}: ${p.value}人
              </div>`
            })
            tooltip += '</div>'
          }
          
          tooltip += '</div>'
          return tooltip
        }
      }
    },
    legend: {
      data: ['学硕', '专硕', '非全硕士', '学博', '专博', '非全博士'],
      bottom: 10,
      textStyle: {
        fontSize: 12
      }
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '20%',
      top: '10%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: xAxisData,
      axisLabel: {
        interval: 0,
        rotate: 45,
        fontSize: 11
      }
    },
    yAxis: {
      type: 'value',
      name: '人数',
      nameTextStyle: {
        fontSize: 12
      }
    },
    series: series
  }
})

const studentTrendOption = computed(() => ({
  tooltip: {
    trigger: 'axis',
    backgroundColor: '#ffffff',
    borderColor: '#e4e7ed',
    borderWidth: 1,
    textStyle: {
      color: '#303133',
      fontSize: 12
    },
    formatter: function(params) {
      let tooltip = `<div style="padding: 8px;">
        <div style="font-size: 14px; font-weight: bold; margin-bottom: 8px; color: #303133;">
          ${params[0].axisValue}年
        </div>`
      
      let total = 0
      params.forEach(param => {
        const color = param.color
        const value = param.value
        total += value
        tooltip += `<div style="margin: 4px 0;">
          <span style="display: inline-block; width: 10px; height: 10px; background: ${color}; border-radius: 50%; margin-right: 8px;"></span>
          ${param.seriesName}: ${value}人
        </div>`
      })
      
      tooltip += `<div style="margin: 8px 0; padding-top: 8px; border-top: 1px solid #e4e7ed;">
        <span style="font-weight: bold; color: #303133;">总计: ${total}人</span>
      </div>`
      
      tooltip += '</div>'
      return tooltip
    }
  },
  legend: {
    data: ['学硕', '专硕', '非全硕士', '学博', '专博', '非全博士', '总计'],
    bottom: 10,
    textStyle: {
      fontSize: 11
    }
  },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '20%',
    top: '15%',
    containLabel: true
  },
  xAxis: {
    type: 'category',
    boundaryGap: false,
    data: trendData.value.years,
    axisLabel: {
      fontSize: 12
    }
  },
  yAxis: {
    type: 'value',
    name: '人数',
    nameTextStyle: {
      fontSize: 12
    },
    axisLabel: {
      fontSize: 11
    }
  },
  series: [
    {
      name: '学硕',
      type: 'line',
      data: trendData.value.academicMaster,
      itemStyle: {
        color: '#409EFF'
      },
      lineStyle: {
        width: 2,
        color: '#409EFF'
      },
      symbol: 'circle',
      symbolSize: 6
    },
    {
      name: '专硕',
      type: 'line',
      data: trendData.value.professionalMaster,
      itemStyle: {
        color: '#67C23A'
      },
      lineStyle: {
        width: 2,
        color: '#67C23A'
      },
      symbol: 'circle',
      symbolSize: 6
    },
    {
      name: '非全硕士',
      type: 'line',
      data: trendData.value.partTimeMaster,
      itemStyle: {
        color: '#E6A23C'
      },
      lineStyle: {
        width: 2,
        color: '#E6A23C'
      },
      symbol: 'circle',
      symbolSize: 6
    },
    {
      name: '学博',
      type: 'line',
      data: trendData.value.academicDoctor,
      itemStyle: {
        color: '#F56C6C'
      },
      lineStyle: {
        width: 2,
        color: '#F56C6C'
      },
      symbol: 'circle',
      symbolSize: 6
    },
    {
      name: '专博',
      type: 'line',
      data: trendData.value.professionalDoctor,
      itemStyle: {
        color: '#909399'
      },
      lineStyle: {
        width: 2,
        color: '#909399'
      },
      symbol: 'circle',
      symbolSize: 6
    },
    {
      name: '非全博士',
      type: 'line',
      data: trendData.value.partTimeDoctor,
      itemStyle: {
        color: '#9C27B0'
      },
      lineStyle: {
        width: 2,
        color: '#9C27B0'
      },
      symbol: 'circle',
      symbolSize: 6
    },
    {
      name: '总计',
      type: 'line',
      data: trendData.value.total,
      itemStyle: {
        color: '#303133'
      },
      lineStyle: {
        width: 3,
        color: '#303133',
        type: 'dashed'
      },
      symbol: 'diamond',
      symbolSize: 8
    }
  ]
}))

const graduationTimeOption = computed(() => ({
  tooltip: {
    trigger: 'axis',
    backgroundColor: '#ffffff',
    borderColor: '#e4e7ed',
    borderWidth: 1,
    textStyle: {
      color: '#303133',
      fontSize: 12
    },
    formatter: function(params) {
      let tooltip = `<div style="padding: 8px;">
        <div style="font-size: 14px; font-weight: bold; margin-bottom: 8px; color: #303133;">
          ${params[0].axisValue}年
        </div>`
      
      params.forEach(param => {
        const color = param.color
        const value = param.value
        tooltip += `<div style="margin: 4px 0;">
          <span style="display: inline-block; width: 10px; height: 10px; background: ${color}; border-radius: 50%; margin-right: 8px;"></span>
          ${param.seriesName}: ${value}年
        </div>`
      })
      
      tooltip += '</div>'
      return tooltip
    }
  },
  legend: {
    data: ['硕士平均毕业时间', '博士平均毕业时间'],
    bottom: 10,
    textStyle: {
      fontSize: 12
    }
  },
  grid: {
    left: '3%',
    right: '4%',
    bottom: '20%',
    top: '15%',
    containLabel: true
  },
  xAxis: {
    type: 'category',
    data: graduationData.value.years,
    axisLabel: {
      fontSize: 12
    },
    boundaryGap: true
  },
  yAxis: {
    type: 'value',
    name: '年',
    nameTextStyle: {
      fontSize: 12
    },
    axisLabel: {
      fontSize: 11
    }
  },
  series: [
    {
      name: '硕士平均毕业时间',
      type: 'bar',
      data: graduationData.value.master,
      itemStyle: {
        color: '#409EFF'
      },
      barWidth: '40%'
    },
    {
      name: '博士平均毕业时间',
      type: 'bar',
      data: graduationData.value.doctor,
      itemStyle: {
        color: '#67C23A'
      },
      barWidth: '40%'
    },
    {
      name: '硕士趋势线',
      type: 'line',
      data: graduationData.value.master,
      itemStyle: {
        color: '#409EFF'
      },
      lineStyle: {
        width: 2,
        color: '#409EFF'
      },
      symbol: 'circle',
      symbolSize: 6,
      z: 10,
      connectNulls: true,
      smooth: false
    },
    {
      name: '博士趋势线',
      type: 'line',
      data: graduationData.value.doctor,
      itemStyle: {
        color: '#67C23A'
      },
      lineStyle: {
        width: 2,
        color: '#67C23A'
      },
      symbol: 'circle',
      symbolSize: 6,
      z: 10,
      connectNulls: true,
      smooth: false
    }
  ]
}))

const graduationStatusOption = ref({
  tooltip: {
    trigger: 'item'
  },
  legend: {
    orient: 'vertical',
    left: 'left'
  },
  series: [
    {
      name: '毕业状态',
      type: 'pie',
      radius: ['30%', '70%'],
      avoidLabelOverlap: false,
      label: {
        show: false,
        position: 'center'
      },
      emphasis: {
      label: {
        show: true,
          fontSize: '18',
          fontWeight: 'bold'
        }
      },
      labelLine: {
        show: false
      },
      data: [
        { value: 1048, name: '按时毕业' },
        { value: 735, name: '延毕' },
        { value: 580, name: '清退' },
        { value: 484, name: '转硕' },
        { value: 300, name: '转博' }
      ]
    }
  ]
})

const sixPowersRadarOption = computed(() => {
  // 生成图例数据
  const legendData = []
  if (currentFilters.value.length > 0) {
    currentFilters.value.forEach((_, index) => {
      legendData.push(`筛选${index + 1}`)
    })
    legendData.push('全部平均')
  } else {
    legendData.push('全部学生平均')
  }
  
  // 生成系列数据
  const seriesData = []
  if (currentFilters.value.length > 0) {
    // 添加筛选群体的数据
    currentFilters.value.forEach((_, index) => {
      const color = ['#409EFF', '#67C23A', '#E6A23C', '#F56C6C'][index] || '#409EFF'
      seriesData.push({
        value: [
          sixPowers.value.find(p => p.name === '硬实力')?.averages[index] || 0,
          sixPowers.value.find(p => p.name === '转化力')?.averages[index] || 0,
          sixPowers.value.find(p => p.name === '软实力')?.averages[index] || 0,
          sixPowers.value.find(p => p.name === '发展力')?.averages[index] || 0,
          sixPowers.value.find(p => p.name === '平衡力')?.averages[index] || 0,
          sixPowers.value.find(p => p.name === '模范力')?.averages[index] || 0
        ],
        name: `筛选${index + 1}`,
        areaStyle: {
          color: `${color}20`
        },
        lineStyle: {
          width: 2,
          color: color
        },
        itemStyle: {
          color: color
        }
      })
    })
    
    // 添加全部平均数据
    seriesData.push({
      value: [
        allStudentsSixPowers.value.find(p => p.name === '硬实力')?.avg || 0,
        allStudentsSixPowers.value.find(p => p.name === '转化力')?.avg || 0,
        allStudentsSixPowers.value.find(p => p.name === '软实力')?.avg || 0,
        allStudentsSixPowers.value.find(p => p.name === '发展力')?.avg || 0,
        allStudentsSixPowers.value.find(p => p.name === '平衡力')?.avg || 0,
        allStudentsSixPowers.value.find(p => p.name === '模范力')?.avg || 0
      ],
      name: '全部平均',
      areaStyle: {
        color: 'rgba(147, 112, 219, 0.3)'
      },
      lineStyle: {
        width: 2,
        color: '#9370DB'
      },
      itemStyle: {
        color: '#9370DB'
      }
    })
  } else {
    // 没有筛选条件时，只显示全部学生平均
    seriesData.push({
      value: [
        allStudentsSixPowers.value.find(p => p.name === '硬实力')?.avg || 0,
        allStudentsSixPowers.value.find(p => p.name === '转化力')?.avg || 0,
        allStudentsSixPowers.value.find(p => p.name === '软实力')?.avg || 0,
        allStudentsSixPowers.value.find(p => p.name === '发展力')?.avg || 0,
        allStudentsSixPowers.value.find(p => p.name === '平衡力')?.avg || 0,
        allStudentsSixPowers.value.find(p => p.name === '模范力')?.avg || 0
      ],
      name: '全部学生平均',
      areaStyle: {
        color: 'rgba(147, 112, 219, 0.3)'
      },
      lineStyle: {
        width: 2,
        color: '#9370DB'
      },
      itemStyle: {
        color: '#9370DB'
      }
    })
  }
  
  return {
    tooltip: {
      trigger: 'item'
    },
    legend: {
      data: legendData,
      orient: 'horizontal',
      bottom: 10,
      left: 'center',
      textStyle: {
        fontSize: 12
      }
    },
    radar: {
      indicator: [
        { name: '硬实力', max: 100 },
        { name: '转化力', max: 100 },
        { name: '软实力', max: 100 },
        { name: '发展力', max: 100 },
        { name: '平衡力', max: 100 },
        { name: '模范力', max: 100 }
      ],
      radius: '65%',
      center: ['50%', '45%']
    },
    series: [
      {
        name: '能力对比',
        type: 'radar',
        data: seriesData
      }
    ]
  }
})

const trajectoryOption = computed(() => {
  // 添加调试信息
  console.log('trajectoryOption 计算属性被调用')
  console.log('currentFilters:', currentFilters.value)
  console.log('growthTrajectoryData:', growthTrajectoryData.value)
  
  // 生成图例数据
  const legendData = []
  if (currentFilters.value.length > 0) {
    currentFilters.value.forEach((_, index) => {
      legendData.push(`筛选${index + 1}`)
    })
    legendData.push('全部平均')
  } else {
    legendData.push('全部学生平均')
  }
  
  // 生成系列数据
  const seriesData = []
  if (currentFilters.value.length > 0) {
    // 添加筛选群体的数据
    currentFilters.value.forEach((filter, index) => {
      const color = ['#409EFF', '#67C23A', '#E6A23C', '#F56C6C'][index] || '#409EFF'
      const filterData = filter.trajectoryData || growthTrajectoryData.value
      
      console.log(`筛选${index + 1} 的轨迹数据:`, filterData)
      
      seriesData.push({
        name: `筛选${index + 1}`,
        type: 'line',
        data: filterData?.series?.[0]?.data || [65, 68, 72, 75, 78],
        itemStyle: {
          color: color,
          borderColor: color,
          borderWidth: 2
        },
        lineStyle: {
          width: 2,
          color: color
        },
        symbol: 'circle',
        symbolSize: 8
      })
    })
    
    // 添加全部平均数据
    seriesData.push({
      name: '全部平均',
      type: 'line',
      data: growthTrajectoryData.value?.series?.[0]?.data || [62, 65, 68, 70, 72],
      itemStyle: {
        color: 'transparent',
        borderColor: '#9370DB',
        borderWidth: 2
      },
      lineStyle: {
        width: 2,
        color: '#9370DB'
      },
      symbol: 'circle',
      symbolSize: 8
    })
  } else {
    // 没有筛选条件时，只显示全部学生平均
    seriesData.push({
      name: '全部学生平均',
      type: 'line',
      data: growthTrajectoryData.value?.series?.[0]?.data || [62, 65, 68, 70, 72],
      itemStyle: {
        color: 'transparent',
        borderColor: '#9370DB',
        borderWidth: 2
      },
      lineStyle: {
        width: 2,
        color: '#9370DB'
      },
      symbol: 'circle',
      symbolSize: 8
    })
  }
  
  return {
    tooltip: {
      trigger: 'axis'
    },
    legend: {
      data: legendData,
      bottom: 10,
      textStyle: {
        fontSize: 12
      }
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '20%',
      top: '10%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      boundaryGap: false,
      data: growthTrajectoryData.value?.timePoints || ['2022.09.01', '2023.03.01', '2023.09.01', '2024.03.01', '2024.06.01']
    },
    yAxis: {
      type: 'value'
    },
    series: seriesData
  }
})

// 加载群体统计概览数据
const loadOverviewData = async () => {
  try {
    loading.value = true
    
    const [
      studentTypeDistributionRes,
      collegeDistributionRes,
      groupTrendsRes,
      sixPowersRes,
      growthTrajectoryRes,
      studentRankingRes
    ] = await Promise.all([
      getStudentTypeDistribution(overviewStatus.value),
      getCollegeDistribution(overviewStatus.value),
      getGroupTrends(trendTimeRange.value, overviewStatus.value),
      getSixPowersData({ status: overviewStatus.value }), // 传递状态参数
      getGrowthTrajectoryData({ status: overviewStatus.value }), // 传递状态参数
      getStudentRankingData()
    ])
    
    studentTypeDistribution.value = studentTypeDistributionRes.data.data
    collegeDistribution.value = collegeDistributionRes.data.data
    groupTrends.value = groupTrendsRes.data.data
    sixPowersData.value = sixPowersRes.data.data
    growthTrajectoryData.value = growthTrajectoryRes.data.data
    studentRankingData.value = studentRankingRes.data.data
    
    // Update trendData from groupTrends
    trendData.value = {
      years: groupTrends.value.years || [],
      academicMaster: groupTrends.value.academicMaster || [],
      professionalMaster: groupTrends.value.professionalMaster || [],
      partTimeMaster: groupTrends.value.partTimeMaster || [],
      academicDoctor: groupTrends.value.academicDoctor || [],
      professionalDoctor: groupTrends.value.professionalDoctor || [],
      partTimeDoctor: groupTrends.value.partTimeDoctor || [],
      total: groupTrends.value.total || []
    }
    
    // 注意：不在这里更新毕业时间数据，只在时间范围改变时更新
    
    // Set allStudentsSixPowers and sixPowers from sixPowersData
    allStudentsSixPowers.value = sixPowersData.value
    updateSixPowersData() // Call to initialize sixPowers
    
    // Set studentTableData
    studentTableData.value = studentRankingData.value
    
  } catch (error) {
    console.error('加载数据失败:', error)
    ElMessage.error('数据加载失败')
  } finally {
    loading.value = false
  }
}

// 方法
const handleRefresh = async () => {
  try {
    loading.value = true
    
    // 使用当前的时间范围重新获取趋势数据
    const [
      groupTrendsRes,
      graduationTimeTrendsRes,
      growthTrajectoryRes,
      refreshResponse
    ] = await Promise.all([
      getGroupTrends(trendTimeRange.value, overviewStatus.value),
      getGraduationTimeTrends(graduationTimeRange.value),
      getGrowthTrajectoryData({ status: overviewStatus.value }),
      refreshOverviewData()
    ])
    
    const refreshedData = refreshResponse.data.data
    
    studentTypeDistribution.value = refreshedData.studentTypeDistribution
    collegeDistribution.value = refreshedData.collegeDistribution
    sixPowersData.value = refreshedData.sixPowersData
    growthTrajectoryData.value = growthTrajectoryRes.data.data
    studentRankingData.value = refreshedData.studentRankingData
    
    // 使用新的趋势数据（基于当前时间范围）
    const newTrendData = groupTrendsRes.data.data
    trendData.value = {
      years: newTrendData.years || [],
      academicMaster: newTrendData.academicMaster || [],
      professionalMaster: newTrendData.professionalMaster || [],
      partTimeMaster: newTrendData.partTimeMaster || [],
      academicDoctor: newTrendData.academicDoctor || [],
      professionalDoctor: newTrendData.professionalDoctor || [],
      partTimeDoctor: newTrendData.partTimeDoctor || [],
      total: newTrendData.total || []
    }
    
    // 使用新的毕业时间数据（基于当前时间范围）
    const newGraduationData = graduationTimeTrendsRes.data.data
    graduationData.value = {
      years: newGraduationData.years || [],
      master: newGraduationData.master || [],
      doctor: newGraduationData.doctor || []
    }
    
    allStudentsSixPowers.value = refreshedData.sixPowersData
    
    // 更新六力详细诊断面板数据
    updateSixPowersData()
    
    // 刷新所有已添加的筛选群体数据
    await refreshFilteredData()
    
    // 刷新学生分数排序表筛选条件数据
    await refreshScoreRankingFilterData()
    
    // 如果没有筛选条件，更新学生表格数据
    if (!scoreRankingCurrentFilter.value.hasFilter) {
      studentTableData.value = refreshedData.studentRankingData
    }
    
    ElMessage.success('数据刷新成功，包括所有筛选群体数据')
  } catch (error) {
    console.error('刷新数据失败:', error)
    ElMessage.error('刷新数据失败')
  } finally {
    loading.value = false
  }
}

const applySixPowersFilters = async () => {
  // 检查是否已达到最大筛选数量
  if (currentFilters.value.length >= 4) {
    ElMessage.warning('最多只能添加4个筛选条件')
    return
  }
  
  // 检查是否有有效的筛选条件
  const hasValidFilter = sixPowersFilters.value.grade !== 'all' || 
                        sixPowersFilters.value.college !== 'all' || 
                        sixPowersFilters.value.discipline !== 'all' || 
                        sixPowersFilters.value.studentType !== 'all' || 
                        sixPowersFilters.value.sixPower !== 'all' ||
                        sixPowersFilters.value.mentor || 
                        sixPowersFilters.value.name || 
                        sixPowersFilters.value.time
  
  if (!hasValidFilter) {
    ElMessage.warning('请至少选择一个筛选条件')
    return
  }

  try {
    // 显示发送状态到后端的提示
    ElMessage.info('正在发送筛选状态到后端...')
    
    // 记录筛选参数
    console.log('发送筛选参数到后端:', sixPowersFilters.value)
    
    // 调用API获取筛选后的六力数据和成长轨迹数据
    const [sixPowersResponse, trajectoryResponse] = await Promise.all([
      getSixPowersData(sixPowersFilters.value),
      getGrowthTrajectoryData(sixPowersFilters.value)
    ])
    
    console.log('六力数据响应:', sixPowersResponse.data)
    console.log('成长轨迹数据响应:', trajectoryResponse.data)
    
    const filteredSixPowersData = sixPowersResponse.data.data
    const filteredTrajectoryData = trajectoryResponse.data.data

    // 生成筛选描述
    const filterDescription = generateFilterDescription(sixPowersFilters.value)
    
    // 添加新的筛选条件
    currentFilters.value.push({
      id: Date.now(),
      description: filterDescription,
      filters: { ...sixPowersFilters.value },
      data: filteredSixPowersData, // 保存筛选后的六力数据
      trajectoryData: filteredTrajectoryData // 保存筛选后的成长轨迹数据
    })
    
    // 更新六力数据
    updateSixPowersData()
    
    // 重置筛选表单（不清空currentFilters）
    sixPowersFilters.value = {
      grade: 'all',
      college: 'all',
      discipline: 'all',
      studentType: 'all',
      sixPower: 'all',
      team: 'all',
      mentor: '',
      name: '',
      time: null
    }
    
    ElMessage.success('筛选状态成功发送到后端，数据已更新')
  } catch (error) {
    console.error('应用筛选条件失败:', error)
    ElMessage.error('筛选条件应用失败')
  }
}

const applyScoreRankingFilters = async () => {
  // 检查是否有有效的筛选条件
  const hasValidFilter = scoreRankingFilters.value.grade !== 'all' || 
                        scoreRankingFilters.value.college !== 'all' || 
                        scoreRankingFilters.value.discipline !== 'all' || 
                        scoreRankingFilters.value.studentType !== 'all' || 
                        scoreRankingFilters.value.mentor || 
                        scoreRankingFilters.value.name || 
                        scoreRankingFilters.value.time
  
  if (!hasValidFilter) {
    ElMessage.warning('请至少选择一个筛选条件')
    return
  }

  try {
    // 显示发送状态到后端的提示
    ElMessage.info('正在发送筛选状态到后端...')
    
    // 记录筛选参数
    console.log('发送学生分数排序筛选参数到后端:', scoreRankingFilters.value)
    console.log('筛选参数详情:', {
      grade: scoreRankingFilters.value.grade,
      college: scoreRankingFilters.value.college,
      discipline: scoreRankingFilters.value.discipline,
      studentType: scoreRankingFilters.value.studentType,
      mentor: scoreRankingFilters.value.mentor,
      name: scoreRankingFilters.value.name
    })
    
    // 调用API获取筛选后的学生分数排序数据
    const response = await getStudentRankingData(scoreRankingFilters.value)
    
    console.log('学生分数排序数据响应:', response.data)
    console.log('返回的学生数据数量:', response.data.data.length)
    
    const filteredStudentRankingData = response.data.data

    // 生成筛选描述
    const filterDescription = generateFilterDescription(scoreRankingFilters.value)
    
    // 更新当前筛选条件
    scoreRankingCurrentFilter.value = {
      description: filterDescription,
      hasFilter: true,
      filters: { ...scoreRankingFilters.value }
    }
    
    // 更新学生表格数据
    studentTableData.value = filteredStudentRankingData
    
    // 重置筛选表单
    scoreRankingFilters.value = {
      grade: 'all',
      college: 'all',
      discipline: 'all',
      studentType: 'all',
      team: 'all',
      mentor: '',
      name: '',
      time: null
    }
    
    ElMessage.success('筛选状态成功发送到后端，数据已更新')
  } catch (error) {
    console.error('应用学生分数排序筛选条件失败:', error)
    ElMessage.error('筛选条件应用失败')
  }
}

// 生成筛选描述
const generateFilterDescription = (filter) => {
  const parts = []
  
  if (filter.grade !== 'all') {
    parts.push(`${filter.grade}级`)
  }
  if (filter.college !== 'all') {
    const collegeMap = {
      'computer': '计算机学院',
      'science': '理学院',
      'engineering': '工学院'
    }
    parts.push(collegeMap[filter.college] || filter.college)
  }
  if (filter.discipline !== 'all') {
    const disciplineMap = {
      'cs': '计算机科学与技术',
      'se': '软件工程',
      'ai': '人工智能'
    }
    parts.push(disciplineMap[filter.discipline] || filter.discipline)
  }
  if (filter.studentType !== 'all') {
    const typeMap = {
      'academic_master': '学硕',
      'professional_master': '专硕',
      'parttime_master': '非全硕士',
      'academic_doctor': '学博',
      'professional_doctor': '专博',
      'parttime_doctor': '非全博士'
    }
    parts.push(typeMap[filter.studentType] || filter.studentType)
  }
  if (filter.sixPower !== 'all') {
    const sixPowerMap = {
      'hard': '硬实力',
      'soft': '软实力',
      'transformation': '转化力',
      'balance': '平衡力',
      'development': '发展力',
      'roleModel': '模范力'
    }
    parts.push(sixPowerMap[filter.sixPower] || filter.sixPower)
  }
  if (filter.mentor) {
    parts.push(`导师:${filter.mentor}`)
  }
  if (filter.name) {
    parts.push(`姓名:${filter.name}`)
  }
  if (filter.time && filter.time.length === 2) {
    const startDate = new Date(filter.time[0]).toLocaleDateString()
    const endDate = new Date(filter.time[1]).toLocaleDateString()
    parts.push(`${startDate}~${endDate}`)
  }
  
  return parts.join(' ')
}

// 删除特定的筛选条件
const removeFilter = (index) => {
  currentFilters.value.splice(index, 1)
  updateSixPowersData()
  console.log('删除筛选条件:', index)
}

// 清除学生分数排序表筛选条件
const clearScoreRankingFilter = async () => {
  try {
    // 显示发送状态到后端的提示
    ElMessage.info('正在发送清除状态到后端...')
    
    // 重新获取全部学生的分数排序数据
    const response = await getStudentRankingData()
    const allStudentRankingData = response.data.data
    
    // 更新学生表格数据
    studentTableData.value = allStudentRankingData
    
    scoreRankingCurrentFilter.value = {
      description: '',
      hasFilter: false,
      filters: null
    }
    
    ElMessage.success('清除状态成功发送到后端，数据已更新')
  } catch (error) {
    console.error('清除学生分数排序筛选条件失败:', error)
    ElMessage.error('清除筛选条件失败')
  }
}

// 重置六力群体分析对比筛选
const resetSixPowersFilters = async () => {
  try {
    // 显示发送状态到后端的提示
    ElMessage.info('正在发送重置状态到后端...')
    
    // 重新获取全部学生的六力数据和成长轨迹数据
    const [sixPowersResponse, trajectoryResponse] = await Promise.all([
      getSixPowersData(),
      getGrowthTrajectoryData()
    ])
    const allSixPowersData = sixPowersResponse.data.data
    const allTrajectoryData = trajectoryResponse.data.data
    
    // 更新全部学生数据
    allStudentsSixPowers.value = allSixPowersData
    growthTrajectoryData.value = allTrajectoryData
    
    sixPowersFilters.value = {
      grade: 'all',
      college: 'all',
      discipline: 'all',
      studentType: 'all',
      sixPower: 'all',
      team: 'all',
      mentor: '',
      name: '',
      time: null
    }
    currentFilters.value = []
    updateSixPowersData()
    
    ElMessage.success('重置状态成功发送到后端，数据已更新')
  } catch (error) {
    console.error('重置筛选条件失败:', error)
    ElMessage.error('重置筛选条件失败')
  }
}

// 重置学生分数排序表筛选
const resetScoreRankingFilters = async () => {
  try {
    // 显示发送状态到后端的提示
    ElMessage.info('正在发送重置状态到后端...')
    
    // 重新获取全部学生的分数排序数据
    const response = await getStudentRankingData()
    const allStudentRankingData = response.data.data
    
    // 更新学生表格数据
    studentTableData.value = allStudentRankingData
    
    scoreRankingFilters.value = {
      grade: 'all',
      college: 'all',
      discipline: 'all',
      studentType: 'all',
      team: 'all',
      mentor: '',
      name: '',
      time: null
    }
    scoreRankingCurrentFilter.value = {
      description: '',
      hasFilter: false,
      filters: null
    }
    
    ElMessage.success('重置状态成功发送到后端，数据已更新')
  } catch (error) {
    console.error('重置学生分数排序筛选条件失败:', error)
    ElMessage.error('重置筛选条件失败')
  }
}

// 刷新筛选群体数据的通用函数
const refreshFilteredData = async () => {
  if (currentFilters.value.length > 0) {
    ElMessage.info('正在刷新筛选群体数据...')
    
    // 为每个筛选条件重新获取数据
    for (let i = 0; i < currentFilters.value.length; i++) {
      const filter = currentFilters.value[i]
      
      try {
        // 重新获取该筛选条件的六力数据和成长轨迹数据
        const [sixPowersResponse, trajectoryResponse] = await Promise.all([
          getSixPowersData(filter.filters),
          getGrowthTrajectoryData(filter.filters)
        ])
        
        // 更新筛选条件的数据 - 使用Vue.set或直接赋值来确保响应性
        const updatedFilter = {
          ...filter,
          data: sixPowersResponse.data.data,
          trajectoryData: trajectoryResponse.data.data
        }
        
        // 强制触发响应性更新
        currentFilters.value.splice(i, 1, updatedFilter)
        
        console.log(`刷新筛选条件${i + 1}数据成功:`, filter.description)
        console.log(`筛选条件${i + 1}的轨迹数据:`, trajectoryResponse.data.data)
      } catch (error) {
        console.error(`刷新筛选条件${i + 1}数据失败:`, error)
      }
    }
    
    // 更新六力数据
    updateSixPowersData()
    
    // 强制触发图表重新渲染
    console.log('强制触发图表重新渲染')
    // 通过修改一个响应式变量来强制触发计算属性重新计算
    const temp = growthTrajectoryData.value
    growthTrajectoryData.value = null
    nextTick(() => {
      growthTrajectoryData.value = temp
    })
  }
}

// 更新六力数据
const updateSixPowersData = () => {
  if (currentFilters.value.length === 0) {
    // 没有筛选条件时，显示全部学生平均值
    sixPowers.value = allStudentsSixPowers.value.map(power => ({
      name: power.name,
      averages: [power.avg], // 只包含全部平均
      metrics: power.metrics.map(metric => ({
        name: metric.name,
        values: [metric.value] // 只包含全部平均
      }))
    }))
  } else {
    // 有筛选条件时，使用API返回的数据
    const filterData = currentFilters.value.map(filter => filter.data || allStudentsSixPowers.value)
    
    sixPowers.value = allStudentsSixPowers.value.map(power => {
      const averages = []
      const metricsData = power.metrics.map(metric => ({
        name: metric.name,
        values: []
      }))
      
      // 为每个筛选条件收集数据
      for (let i = 0; i < currentFilters.value.length; i++) {
        const filterPowerData = filterData[i].find(p => p.name === power.name)
        if (filterPowerData) {
          averages.push(filterPowerData.avg)
          
          // 收集指标数据
          power.metrics.forEach((metric, metricIndex) => {
            const filterMetric = filterPowerData.metrics.find(m => m.name === metric.name)
            if (filterMetric) {
              metricsData[metricIndex].values.push(filterMetric.value)
            } else {
              metricsData[metricIndex].values.push(0)
            }
          })
        } else {
          averages.push(0)
          power.metrics.forEach((_, metricIndex) => {
            metricsData[metricIndex].values.push(0)
          })
        }
      }
      
      return {
        name: power.name,
        averages: averages,
        metrics: metricsData
      }
    })
  }
}

// 趋势数据现在通过API动态加载

// 毕业时间数据现在通过API动态加载

// 群体概览数据现在通过API动态加载

// 刷新学生分数排序表筛选条件数据的函数
const refreshScoreRankingFilterData = async () => {
  if (scoreRankingCurrentFilter.value.hasFilter) {
    ElMessage.info('正在刷新学生分数排序表筛选数据...')
    
    try {
      // 重新获取该筛选条件的学生分数排序数据
      const response = await getStudentRankingData(scoreRankingCurrentFilter.value.filters)
      
      // 更新学生表格数据
      studentTableData.value = response.data.data
      
      console.log('刷新学生分数排序表筛选数据成功:', scoreRankingCurrentFilter.value.description)
    } catch (error) {
      console.error('刷新学生分数排序表筛选数据失败:', error)
    }
  }
}

onMounted(async () => {
  await loadOverviewData()
  
  // 初始化时加载毕业时间数据
  try {
    const response = await getGraduationTimeTrends(graduationTimeRange.value)
    const newGraduationData = response.data.data
    
    graduationData.value = {
      years: newGraduationData.years || [],
      master: newGraduationData.master || [],
      doctor: newGraduationData.doctor || []
    }
  } catch (error) {
    console.error('初始化毕业时间数据失败:', error)
  }
})

// 监听状态变化，重新加载数据
watch(overviewStatus, async () => {
  try {
    await loadOverviewData()
    
    // 如果有筛选条件，也需要刷新筛选群体的数据
    await refreshFilteredData()
    
    // 刷新学生分数排序表筛选条件数据
    await refreshScoreRankingFilterData()
    
    ElMessage.success('成功发送状态信息到后端')
  } catch (error) {
    console.error('状态切换失败:', error)
    ElMessage.error('状态切换失败')
  }
})

// 监听时间范围变化，重新加载趋势数据
watch(trendTimeRange, async () => {
  try {
    const response = await getGroupTrends(trendTimeRange.value, overviewStatus.value)
    const newTrendData = response.data.data
    
    trendData.value = {
      years: newTrendData.years || [],
      academicMaster: newTrendData.academicMaster || [],
      professionalMaster: newTrendData.professionalMaster || [],
      partTimeMaster: newTrendData.partTimeMaster || [],
      academicDoctor: newTrendData.academicDoctor || [],
      professionalDoctor: newTrendData.professionalDoctor || [],
      partTimeDoctor: newTrendData.partTimeDoctor || [],
      total: newTrendData.total || []
    }
    ElMessage.success('成功发送状态信息到后端')
  } catch (error) {
    console.error('加载趋势数据失败:', error)
    ElMessage.error('趋势数据加载失败')
  }
})

watch(graduationTimeRange, async () => {
  try {
    const response = await getGraduationTimeTrends(graduationTimeRange.value)
    const newGraduationData = response.data.data
    
    graduationData.value = {
      years: newGraduationData.years || [],
      master: newGraduationData.master || [],
      doctor: newGraduationData.doctor || []
    }
    ElMessage.success('成功发送状态信息到后端')
  } catch (error) {
    console.error('加载毕业时间数据失败:', error)
    ElMessage.error('毕业时间数据加载失败')
  }
})



// Add new refs for API data
const sixPowersData = ref(null)
const growthTrajectoryData = ref(null)
const studentRankingData = ref(null)
</script>

<style lang="scss" scoped>
.group-portrait-container {
  min-height: 100vh;
  background: #f5f7fa;
  padding: 20px;
}

.profile-header {
  margin: 0 auto 24px auto;
  max-width: 1400px;
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  
  .page-title {
    h1 {
      margin: 0 0 8px 0;
    font-size: 28px;
      font-weight: 600;
      color: #303133;
      background: linear-gradient(45deg, #409eff, #67c23a);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
      background-clip: text;
  }
    
    p {
      margin: 0;
    color: #606266;
      font-size: 14px;
    }
  }
  
  .refresh-actions {
    flex-shrink: 0;
  }
}

.profile-content {
  max-width: 1400px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 24px;
}

.section-card {
  border-radius: 12px;
  border: none;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.05);
  
  :deep(.el-card__header) {
    background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
    border-bottom: 1px solid #e8e8e8;
    padding: 16px 20px;
    }
  
    .card-header {
  display: flex;
    justify-content: space-between;
  align-items: center;
    font-size: 18px;
    font-weight: 600;
      color: #303133;
    
    .header-left {
    display: flex;
      align-items: center;
      gap: 8px;
    }
    
    .header-right {
      flex-shrink: 0;
    }
  }
}

/* 群体统计概览样式 */
.overview-section {
  .overview-grid {
    display: grid;
    grid-template-columns: 1fr 2fr;
    gap: 24px;
    margin-bottom: 24px;
    
    @media (max-width: 992px) {
      grid-template-columns: 1fr;
    }
    
    .chart-item {
      background: white;
      border-radius: 12px;
      padding: 20px;
      border: 1px solid #e9ecef;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
      transition: box-shadow 0.3s ease;
      
      &:hover {
        box-shadow: 0 6px 20px rgba(0, 0, 0, 0.12);
      }
      
      &.sunburst-chart {
        grid-column: 1;
        height: 400px;
        
        :deep(.echarts) {
          margin-top: -50px;
        }
      }
      
      .chart-header {
      display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 16px;
      }
      
      .chart-title {
        margin: 0;
        font-size: 16px;
        font-weight: 600;
        color: #303133;
      }
      
      .college-info {
        color: #409eff;
        font-weight: 500;
        font-size: 14px;
      }
      
      .chart-divider {
        height: 1px;
        background: #e4e7ed;
        margin: 16px 0;
      }
    }
  }
  
  .trends-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 24px;
    
    @media (max-width: 768px) {
      grid-template-columns: 1fr;
    }
    
    .chart-item {
      background: white;
      border-radius: 12px;
      padding: 20px;
      border: 1px solid #e9ecef;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
      transition: box-shadow 0.3s ease;
      
        &:hover {
        box-shadow: 0 6px 20px rgba(0, 0, 0, 0.12);
      }
      
      .chart-header {
      display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 16px;
      }
      
      .chart-title {
        margin: 0;
        font-size: 16px;
        font-weight: 600;
        color: #303133;
        line-height: 1.4;
      }
      
      .chart-divider {
        height: 1px;
        background: #e4e7ed;
        margin: 16px 0;
      }
    }
  }
}

/* 六力群体分析对比样式 */
.six-powers-analysis {
  .filter-form {
    display: flex;
      flex-direction: column;
    gap: 6px;
    margin-bottom: 24px;
    padding: 12px 20px 20px 20px;
    background: #f8f9fa;
      border-radius: 8px;
    
    .filter-results {
      display: flex;
      flex-direction: column;
      gap: 8px;
      margin-bottom: 6px;
      
      .filter-result-item {
        display: flex;
        align-items: center;
        gap: 8px;
        padding: 8px 12px;
        background: white;
        border-radius: 6px;
        border: 1px solid #e4e7ed;
        
        .filter-label {
          font-weight: 600;
          color: #409eff;
          font-size: 14px;
        }
        
        .filter-content {
          flex: 1;
          color: #303133;
          font-size: 14px;
        }
        
        .remove-filter {
          color: #f56c6c;
          padding: 2px;
          
          &:hover {
            background: #fef0f0;
            border-radius: 4px;
          }
        }
      }
    }
    
    .filter-row {
      display: flex;
      gap: 12px;
      align-items: flex-end;
      flex-wrap: wrap;
      
      .filter-group {
      display: flex;
      flex-direction: column;
        gap: 6px;
        
        .filter-label {
          font-size: 12px;
          font-weight: 500;
          color: #606266;
          margin: 0;
        }
        
        .filter-item {
          min-width: 120px;
          max-width: 140px;
          
          &.el-date-editor {
            min-width: 180px;
            max-width: 200px;
          }
        }
      }
    }
    
    .filter-button-row {
      display: flex;
      gap: 8px;
      justify-content: flex-start;
      margin-top: 8px;
    }
  }
  
  .analysis-content {
  display: flex;
    flex-direction: column;
    gap: 24px;
    
    .charts-row {
      display: flex;
      gap: 24px;
      
      @media (max-width: 768px) {
        flex-direction: column;
      }
      
      .radar-section {
        flex: 1;
        min-width: 0;
      }
      
      .trajectory-section {
        flex: 2;
        min-width: 0;
      }
    }
    
    .radar-section, .trajectory-section, .diagnosis-section {
      background: white;
      border-radius: 12px;
      padding: 0;
      border: 1px solid #e9ecef;
      box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
      transition: box-shadow 0.3s ease;
      overflow: hidden;
      
      &:hover {
        box-shadow: 0 6px 20px rgba(0, 0, 0, 0.12);
      }
      
      .chart-header {
        background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
        border-bottom: 1px solid rgba(0, 0, 0, 0.05);
        padding: 20px 20px 16px 20px;
        display: flex;
        justify-content: space-between;
        align-items: center;
        
        .header-content {
          flex: 1;
          
          .section-subtitle {
            margin-top: 4px;
            font-size: 12px;
            color: #909399;
            font-weight: 400;
            line-height: 1.4;
          }
        }
        
        .collapse-icon {
          transition: transform 0.3s ease;
          color: #606266;
          font-size: 16px;
          flex-shrink: 0;
          
          &.collapsed {
            transform: rotate(-90deg);
          }
        }
      }
      
      .section-title {
        margin: 0;
        font-size: 18px;
        font-weight: 600;
        color: #303133;
        line-height: 1.2;
      }
      
      .radar-container {
        padding: 20px;
      }
      
      .radar-description, .trajectory-description {
        margin-top: 12px;
        padding: 12px;
  background: #e8f4fc;
        color: #409eff;
        border-radius: 6px;
  font-size: 14px;
        line-height: 1.4;
      }
    }
    
    .diagnosis-section {
      .diagnosis-content {
        transition: all 0.3s ease;
      }
      
      .diagnosis-description {
        background: linear-gradient(135deg, #f5f5f5 0%, #bbdefb 100%);
        color: #1976d2;
        padding: 16px 20px;
        border-radius: 12px;
        margin: 20px 20px 24px 20px;
        font-size: 14px;
        text-align: center;
        box-shadow: 0 2px 8px rgba(25, 118, 210, 0.15);
        font-weight: 600;
      }
      
      .powers-diagnosis {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 20px;
        padding: 32px 20px 20px 20px;
        
        @media (max-width: 768px) {
          grid-template-columns: 1fr;
        }
        
        .power-diagnosis {
          background: transparent;
          border-radius: 16px;
          padding: 0;
          border: none;
          box-shadow: 0 6px 20px rgba(0, 0, 0, 0.1);
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
          
          &:hover {
            transform: translateY(-4px);
            box-shadow: 0 12px 30px rgba(0, 0, 0, 0.15);
          }
          
          &:nth-child(1) {
            --power-gradient: linear-gradient(135deg, #ffffff 0%, #f7f5ff 60%, #8b7bb3 100%);
            --power-color: #8b7bb3;
            --power-color-rgb: 139, 123, 179;
            --power-color-light: rgba(139, 123, 179, 0.15);
          }
          
          &:nth-child(2) {
            --power-gradient: linear-gradient(135deg, #ffffff 0%, #fff3e0 60%, #b8946b 100%);
            --power-color: #b8946b;
            --power-color-rgb: 184, 148, 107;
            --power-color-light: rgba(184, 148, 107, 0.15);
          }
          
          &:nth-child(3) {
            --power-gradient: linear-gradient(135deg, #ffffff 0%, #e8f1f5 60%, #7ba1b6 100%);
            --power-color: #7ba1b6;
            --power-color-rgb: 123, 161, 182;
            --power-color-light: rgba(123, 161, 182, 0.1);
          }
          
          &:nth-child(4) {
            --power-gradient: linear-gradient(135deg, #ffffff 0%, #ecf5e1 60%, #7ba17b 100%);
            --power-color: #7ba17b;
            --power-color-rgb: 123, 161, 123;
            --power-color-light: rgba(123, 161, 123, 0.1);
          }
          
          &:nth-child(5) {
            --power-gradient: linear-gradient(135deg, #ffffff 0%, #f6ecec 60%, #a0a2a1 100%);
            --power-color: #a0a2a1;
            --power-color-rgb: 160, 162, 161;
            --power-color-light: rgba(160, 162, 161, 0.1);
          }
          
          &:nth-child(6) {
            --power-gradient: linear-gradient(135deg, #ffffff 0%, #f3e5f5 60%, #9c7ba1 100%);
            --power-color: #9c7ba1;
            --power-color-rgb: 156, 123, 161;
            --power-color-light: rgba(156, 123, 161, 0.1);
          }
          
          .power-header {
            background: var(--power-gradient);
            border-bottom: 1px solid rgba(0, 0, 0, 0.05);
            position: relative;
            z-index: 1;
          }
          
          .power-title {
            margin: 0;
            font-size: 20px;
            font-weight: 700;
            color: #2d3748;
            padding: 20px 24px 0 24px;
          }
          
          .power-averages {
            color: #4a5568;
            font-weight: 600;
            margin: 0;
            font-size: 14px;
            line-height: 1.6;
            padding: 0 24px 20px 24px;
            
            .filter-avg {
              color: var(--power-color);
            }
            
            .all-avg {
              color: #8b5cf6;
            }
          }
          
          .power-metrics {
            padding: 20px 24px;
            background: rgba(255, 255, 255, 0.8);
            
            .metric-item {
              display: flex;
              justify-content: space-between;
              align-items: center;
              margin-bottom: 12px;
              font-size: 14px;
              padding: 8px 0;
              border-radius: 6px;
              transition: all 0.2s ease;
              position: relative;
              
              &:hover {
                background: linear-gradient(135deg, #ffffff 0%, #f0f0f0 50%, var(--power-color-light) 100%);
                padding-left: 8px;
                padding-right: 8px;
                border-radius: 8px;
                box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
                transform: translateY(-1px);
                
                &::before {
                  content: '';
                  position: absolute;
                  left: 0;
                  top: 0;
                  bottom: 0;
                  width: 4px;
                  background: var(--power-color);
                  border-radius: 2px;
                }
                
                &::after {
                  content: '> 详情';
                  position: absolute;
                  right: 8px;
                  top: 50%;
                  transform: translateY(-50%);
                  color: var(--power-color);
                  font-size: 12px;
                  font-weight: 500;
                  opacity: 0.8;
                }
                
                .metric-name {
                  margin-left: 8px;
                  color: var(--power-color);
                  font-weight: 700;
                }
                
                .metric-value {
                  margin-right: 40px;
                  color: var(--power-color);
                  font-weight: 700;
                  
                  .filter-value, .all-value {
                    color: var(--power-color);
                    font-weight: 700;
                  }
                }
              }
              
              &:last-child {
                margin-bottom: 0;
              }
              
              .metric-name {
                color: #4a5568;
                flex-shrink: 0;
                margin-right: 12px;
                font-weight: 600;
              }
              
              .metric-value {
                color: #2d3748;
                font-weight: 600;
                text-align: right;
                line-height: 1.4;
                
                .filter-value {
                  color: #606266;
                  font-size: 12px;
                  font-weight: 600;
                }
                
                .all-value {
                  color: #606266;
                  font-size: 12px;
                  font-weight: 600;
                }
              }
            }
          }
        }
      }
    }
  }
}


/* 学生分数排序表样式 */
.score-ranking {
  .filter-form {
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-bottom: 20px;
    padding: 20px;
    background: #f8f9fa;
    border-radius: 8px;
    
    .filter-row {
      display: flex;
      gap: 12px;
      align-items: flex-end;
      flex-wrap: wrap;
      
      .filter-group {
        display: flex;
        flex-direction: column;
        gap: 6px;
        
        .filter-label {
          font-size: 12px;
          font-weight: 500;
          color: #606266;
          margin: 0;
        }
        
        .filter-item {
          min-width: 120px;
          max-width: 140px;
          
          &.el-date-editor {
            min-width: 180px;
            max-width: 200px;
          }
        }
      }
    }
    
    .filter-button-row {
      display: flex;
      gap: 8px;
      justify-content: flex-start;
      margin-top: 8px;
    }
  }
  
  /* 表格样式 */
  :deep(.el-table) {
    .el-table__header-wrapper {
      .el-table__header {
        background-color: #409eff;
        
        .el-table__cell {
          background-color: #409eff;
          border-bottom: 2px solid #409eff;
          
          .cell {
            display: flex;
            align-items: center;
            justify-content: space-between;
            color: white;
            font-weight: 600;
            
            .el-table__sort-caret {
              position: static;
              margin-left: 4px;
              color: white;
            }
          }
        }
      }
    }
  }
  
  .table-summary {
    margin-top: 16px;
    padding: 12px 16px;
    background: #f8f9fa;
    border-radius: 6px;
    display: flex;
    flex-wrap: wrap;
    gap: 20px;
    
    .summary-item {
      color: #606266;
      font-size: 14px;
      font-weight: 500;
    }
  }
}
</style>

