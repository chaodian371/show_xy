<template>
  <div class="resource-planning-container">
    <div class="profile-header">
      <div class="page-title">
        <h1>资源规划中心</h1>
        <p>全面展示学生群体的整体特征与发展趋势</p>
      </div>
      <div class="refresh-actions">
        <el-button 
          type="primary" 
          :icon="Refresh"
          @click="handleRefresh"
          size="large"
        >
          刷新数据
        </el-button>
      </div>
    </div>
    <!-- 页面头部 -->
    <!-- <div class="page-header">
      <div class="header-content">
        <h1 class="main-title">资源规划中心</h1>
        <div class="welcome-info">
          <p class="welcome-text">欢迎回来,张同学!</p>
          <p class="student-info">硕士二年级|计算机科学与技术学号:2025111888</p>
          <p class="mentor-info">导师:李教授</p>
        </div>
      </div>
      <div class="header-actions">
        <div class="performance-summary">
          <div class="summary-item">
            <span class="summary-label">您的综合实力指数:</span>
            <span class="summary-value">89</span>
          </div>
          <div class="summary-item">
            <span class="summary-label">同专业排名:</span>
            <span class="summary-value">13%</span>
          </div>
        </div>
        <el-dropdown>
          <span class="user-dropdown">
            张同学 <el-icon><ArrowDown /></el-icon>
          </span>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item>个人设置</el-dropdown-item>
              <el-dropdown-item>退出登录</el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
            </div>
    </div> -->

    <!-- 主要内容区域 -->
    <div class="main-content">
      <!-- 我的六力分析报告 -->
      <el-card class="section-card" shadow="hover">
        <template #header>
          <div class="card-header">
            <el-icon :size="20" color="#409eff"><DataAnalysis /></el-icon>
            <span>我的六力分析报告</span>
          </div>
        </template>

        <div class="six-powers-section">
          <div class="overall-rating">
            <div class="rating-circle">
              <div class="rating-number">{{ loading ? '--' : sixPowersData.overallScore }}</div>
              <div class="rating-label">综合评分</div>
            </div>
            <div class="rating-info">
              <div class="rating-level">整体水平: 
                <span v-if="loading" class="level-badge loading">加载中...</span>
                <span v-else class="level-badge" :class="sixPowersData.overallLevelClass">{{ sixPowersData.overallLevel }}</span>
              </div>
              <div class="rating-desc">{{ loading ? '正在获取您的能力分析数据...' : sixPowersData.description }}</div>
            </div>
          </div>
          
          <div class="powers-grid">
            <!-- 优势能力 -->
            <div class="power-category advantage">
              <div class="category-header">
                <el-icon :size="16" color="#67c23a"><CircleCheck /></el-icon>
              <h4 class="category-title">优势能力</h4>
                <span class="category-count">{{ sixPowersData.advantagePowers.length }}项</span>
              </div>
              <div class="power-items">
                <div class="power-item" v-for="(power, index) in sixPowersData.advantagePowers" :key="index">
                  <div class="power-info">
                    <span class="power-name">{{ power.name }}</span>
                    <div class="power-progress">
                      <el-progress 
                        :percentage="power.score" 
                        :color="power.color"
                        :stroke-width="8"
                        :show-text="false"
                      />
                      <span class="power-score">{{ power.score }}分</span>
                </div>
                  </div>
                  <el-button type="primary" size="small" text>
                    <el-icon><ArrowRight /></el-icon>
                    详情
                  </el-button>
                </div>
              </div>
            </div>

            <!-- 需要提升 -->
            <div class="power-category improvement">
              <div class="category-header">
                <el-icon :size="16" color="#e6a23c"><Warning /></el-icon>
              <h4 class="category-title">需要提升</h4>
                <span class="category-count">{{ sixPowersData.improvementPowers.length }}项</span>
              </div>
              <div class="power-items">
                <div class="power-item" v-for="(power, index) in sixPowersData.improvementPowers" :key="index">
                  <div class="power-info">
                    <span class="power-name">{{ power.name }}</span>
                    <div class="power-progress">
                      <el-progress 
                        :percentage="power.score" 
                        :color="power.color"
                        :stroke-width="8"
                        :show-text="false"
                      />
                      <span class="power-score">{{ power.score }}分</span>
                  </div>
                </div>
                  <el-button type="warning" size="small" text>
                    <el-icon><ArrowRight /></el-icon>
                    详情
                  </el-button>
                </div>
              </div>
                </div>
                </div>
              </div>
            </el-card>

      <!-- 日历与资源推荐 -->
      <el-card class="section-card" shadow="hover">
        <template #header>
          <div class="card-header">
            <el-icon :size="20" color="#409eff"><Calendar /></el-icon>
            <span>日历与资源推荐</span>
                  </div>
        </template>
        
        <div class="calendar-resources-section">
          <!-- 日历部分 -->
          <div class="calendar-section">
            <div class="calendar-header">
              <div class="month-info">
                <h4 class="section-title">{{ monthTitle }}</h4>
                <span class="month-stats">{{ monthStats }}</span>
              </div>
              <div class="calendar-actions">
                <div class="navigation-group">
                  <el-button 
                    size="small" 
                    class="nav-btn year-btn" 
                    @click="goToPreviousYear" 
                    title="上一年"
                  >
                    <el-icon><ArrowLeft /></el-icon>
                    <el-icon><ArrowLeft /></el-icon>
                  </el-button>
                  <el-button 
                    size="small" 
                    class="nav-btn month-btn" 
                    @click="goToPreviousMonth" 
                    title="上个月"
                  >
                    <el-icon><ArrowLeft /></el-icon>
                  </el-button>
                  <el-button 
                    size="small" 
                    class="nav-btn today-btn" 
                    @click="goToToday" 
                    title="回到今天"
                  >
                    <el-icon><Calendar /></el-icon>
                  </el-button>
                  <el-button 
                    size="small" 
                    class="nav-btn month-btn" 
                    @click="goToNextMonth" 
                    title="下个月"
                  >
                    <el-icon><ArrowRight /></el-icon>
                  </el-button>
                  <el-button 
                    size="small" 
                    class="nav-btn year-btn" 
                    @click="goToNextYear" 
                    title="下一年"
                  >
                    <el-icon><ArrowRight /></el-icon>
                    <el-icon><ArrowRight /></el-icon>
                  </el-button>
                </div>
              </div>
            </div>
            
            <div class="calendar-weekdays">
              <span v-for="day in ['日', '一', '二', '三', '四', '五', '六']" :key="day" class="weekday">
                {{ day }}
              </span>
            </div>
            
            <div class="calendar-grid">
              <div class="calendar-day" v-for="day in getMonthDays" :key="`${day.date.getTime()}`" 
                   :class="{ 
                     'past': day.date < new Date() && !day.isToday,
                     'current-month': day.isCurrentMonth,
                     'other-month': !day.isCurrentMonth
                   }"
                   @click="selectDate(day)">
                <!-- 新建事件按钮 - 右上角 -->
                <div class="add-event-btn" 
                     :class="{ 'has-events': day.events && day.events.length > 0 }"
                     @click.stop="addNewEventForDate(day)" 
                     title="添加事件">
                  <div class="add-icon">+</div>
                </div>
                
                <span class="day-number">{{ day.day }}</span>
                <div class="events-container">
                  <!-- 现有事件 -->
                  <div v-if="day.events && day.events.length > 0">
                    <div v-for="(event, index) in day.events.slice(0, 4)" :key="index" 
                         class="event-display"
                         :class="getEventStatusClass(event)"
                         @click.stop="showEventDetail(event)">
                      <div class="event-text">{{ event.title }}</div>
                    </div>
                    <div v-if="day.events.length > 4" class="more-events" @click.stop="showDayEvents(day)">
                      <div class="more-text">+{{ day.events.length - 4 }}</div>
                    </div>
                  </div>
              </div>
            </div>
          </div>

            <div class="calendar-legend">
              <div class="legend-item">
                <div class="legend-dot completed"></div>
                <span>已完成</span>
              </div>
              <div class="legend-item">
                <div class="legend-dot overdue"></div>
                <span>未完成</span>
              </div>
              <div class="legend-item">
                <div class="legend-dot today-task"></div>
                <span>今日任务</span>
              </div>
              <div class="legend-item">
                <div class="legend-dot future"></div>
                <span>未来计划</span>
              </div>
            </div>
            
            <!-- 本月事项总结 -->
            <div class="month-summary">
              <div class="summary-header" @click="toggleSummary">
                <h5 class="summary-title">本月事项总结</h5>
                <el-icon class="toggle-icon" :class="{ 'is-expanded': isSummaryExpanded }">
                  <ArrowDown />
                </el-icon>
              </div>
              <div class="summary-sections" v-show="isSummaryExpanded">
                <!-- 未完成事项 -->
                <div class="summary-section overdue">
                  <div class="section-header" @click="toggleSummarySection('overdue')">
                    <el-icon><Warning /></el-icon>
                    <span class="section-title">未完成事项 ({{ overdueCount }})</span>
                    <el-icon class="toggle-icon" :class="{ 'is-expanded': !isSummarySectionCollapsed.overdue }">
                      <ArrowDown />
                    </el-icon>
                  </div>
                  <div class="section-content" v-show="!isSummarySectionCollapsed.overdue">
                    <div v-if="overdueEvents.length === 0" class="empty-state">
                      暂无未完成事项
                    </div>
                    <div v-else class="event-list">
                      <div v-for="event in overdueEvents" :key="event.dateStr || event.date" class="event-item">
                        <div class="event-info">
                          <div class="event-title">{{ event.title }}</div>
                          <div class="event-date">{{ formatDate(event.date) }}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <!-- 已完成事项 -->
                <div class="summary-section completed">
                  <div class="section-header" @click="toggleSummarySection('completed')">
                    <el-icon><CircleCheck /></el-icon>
                    <span class="section-title">已完成事项 ({{ completedCount }})</span>
                    <el-icon class="toggle-icon" :class="{ 'is-expanded': !isSummarySectionCollapsed.completed }">
                      <ArrowDown />
                    </el-icon>
                  </div>
                  <div class="section-content" v-show="!isSummarySectionCollapsed.completed">
                    <div v-if="completedEvents.length === 0" class="empty-state">
                      暂无已完成事项
                    </div>
                    <div v-else class="event-list">
                      <div v-for="event in completedEvents" :key="event.dateStr || event.date" class="event-item">
                        <div class="event-info">
                          <div class="event-title">{{ event.title }}</div>
                          <div class="event-date">{{ formatDate(event.date) }}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <!-- 待完成事项 -->
                <div class="summary-section future">
                  <div class="section-header" @click="toggleSummarySection('future')">
                    <el-icon><Calendar /></el-icon>
                    <span class="section-title">待完成事项 ({{ futureCount }})</span>
                    <el-icon class="toggle-icon" :class="{ 'is-expanded': !isSummarySectionCollapsed.future }">
                      <ArrowDown />
                    </el-icon>
                  </div>
                  <div class="section-content" v-show="!isSummarySectionCollapsed.future">
                    <div v-if="futureEvents.length === 0" class="empty-state">
                      暂无待完成事项
                    </div>
                    <div v-else class="event-list">
                      <div v-for="event in futureEvents" :key="event.dateStr || event.date" class="event-item">
                        <div class="event-info">
                          <div class="event-title">{{ event.title }}</div>
                          <div class="event-date">{{ formatDate(event.date) }}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- 资源推荐部分 -->
          <div class="resources-section">
            <div class="resources-header">
              <div class="header-info">
              <h4 class="section-title">匹配资源</h4>
                <span class="resources-count">{{ getTotalResourcesCount() }}项推荐</span>
              </div>
              <el-button type="primary" size="small" text @click="refreshRecommendations">
                <el-icon><Refresh /></el-icon>
                刷新推荐
              </el-button>
          </div>
            
            <div class="resources-categories">
              <!-- 竞赛资源 -->
              <div class="resource-category">
                <div class="category-header" @click="toggleCategory('competition')">
                  <el-icon :size="16" color="#e6a23c"><Trophy /></el-icon>
                  <h5 class="category-title">竞赛资源</h5>
                  <span class="category-count">{{ resourcesData.competition.length }}个</span>
                  <el-icon class="toggle-icon" :class="{ 'is-expanded': !isCategoryCollapsed.competition }">
                    <ArrowDown />
                  </el-icon>
                </div>
                <div class="resource-cards" v-show="!isCategoryCollapsed.competition">
                                  <el-card v-for="resource in getDisplayResources('competition')" :key="resource.id" 
                         class="resource-card competition-card" shadow="hover">
                  <div class="resource-content">
                      <div class="resource-badge competition">竞赛</div>
                      <h6 class="resource-title">{{ resource.title }}</h6>
                      <p class="resource-desc">{{ resource.description }}</p>
                      <div class="resource-tags">
                        <el-tag v-for="tag in resource.tags" :key="tag" size="small" type="warning">
                          {{ tag }}
                        </el-tag>
                      </div>
                    <div class="resource-footer">
                        <div class="match-info">
                          <span class="match-rate">匹配度 {{ resource.matchRate }}%</span>
                          <el-progress :percentage="resource.matchRate" :stroke-width="4" :show-text="false" />
                        </div>
                        <el-button type="success" size="small" @click="addResourceToCalendar(resource)">
                          <el-icon><Plus /></el-icon>
                          添加到日历
                        </el-button>
        </div>
      </div>
                </el-card>
                </div>
              </div>
              
              <!-- 课程资源 -->
              <div class="resource-category">
                <div class="category-header" @click="toggleCategory('course')">
                  <el-icon :size="16" color="#409eff"><Reading /></el-icon>
                  <h5 class="category-title">课程资源</h5>
                  <span class="category-count">{{ resourcesData.course.length }}个</span>
                  <el-icon class="toggle-icon" :class="{ 'is-expanded': !isCategoryCollapsed.course }">
                    <ArrowDown />
                  </el-icon>
                </div>
                <div class="resource-cards" v-show="!isCategoryCollapsed.course">
                                  <el-card v-for="resource in getDisplayResources('course')" :key="resource.id" 
                         class="resource-card course-card" shadow="hover">
                  <div class="resource-content">
                      <div class="resource-badge course">课程</div>
                      <h6 class="resource-title">{{ resource.title }}</h6>
                      <p class="resource-desc">{{ resource.description }}</p>
                      <div class="resource-tags">
                        <el-tag v-for="tag in resource.tags" :key="tag" size="small" type="primary">
                          {{ tag }}
                        </el-tag>
                      </div>
                    <div class="resource-footer">
                        <div class="match-info">
                          <span class="match-rate">匹配度 {{ resource.matchRate }}%</span>
                          <el-progress :percentage="resource.matchRate" :stroke-width="4" :show-text="false" />
                        </div>
                        <el-button type="success" size="small" @click="addResourceToCalendar(resource)">
                          <el-icon><Plus /></el-icon>
                          添加到日历
                        </el-button>
                    </div>
                  </div>
                </el-card>
              </div>
            </div>
            
              <!-- 实习资源 -->
              <div class="resource-category">
                <div class="category-header" @click="toggleCategory('internship')">
                  <el-icon :size="16" color="#67c23a"><Briefcase /></el-icon>
                  <h5 class="category-title">实习资源</h5>
                  <span class="category-count">{{ resourcesData.internship.length }}个</span>
                  <el-icon class="toggle-icon" :class="{ 'is-expanded': !isCategoryCollapsed.internship }">
                    <ArrowDown />
                  </el-icon>
                </div>
                <div class="resource-cards" v-show="!isCategoryCollapsed.internship">
                                  <el-card v-for="resource in getDisplayResources('internship')" :key="resource.id" 
                         class="resource-card internship-card" shadow="hover">
                    <div class="resource-content">
                      <div class="resource-badge internship">实习</div>
                      <h6 class="resource-title">{{ resource.title }}</h6>
                      <p class="resource-desc">{{ resource.description }}</p>
                      <div class="resource-tags">
                        <el-tag v-for="tag in resource.tags" :key="tag" size="small" type="danger">
                          {{ tag }}
                        </el-tag>
                      </div>
                      <div class="resource-footer">
                        <div class="match-info">
                          <span class="match-rate">匹配度 {{ resource.matchRate }}%</span>
                          <el-progress :percentage="resource.matchRate" :stroke-width="4" :show-text="false" />
                        </div>
                        <el-button type="success" size="small" @click="addResourceToCalendar(resource)">
                          <el-icon><Plus /></el-icon>
                          添加到日历
                        </el-button>
                      </div>
                    </div>
                  </el-card>
                </div>
              </div>
            </div>
            
              </div>
        </div>
      </el-card>

      <!-- 相似六力学生就业案例 -->
      <el-card class="section-card" shadow="hover">
        <template #header>
          <div class="card-header">
            <el-icon :size="20" color="#409eff"><User /></el-icon>
            <span>相似六力学生就业案例</span>
          </div>
        </template>
        
        <div class="employment-cases-section">
          <div class="cases-header">
            <div class="header-info">
          <div class="matching-description">
                <el-icon :size="16" color="#67c23a"><CircleCheck /></el-icon>
                <span>基于您的六力分析，为您推荐相似背景的学长学姐就业案例</span>
              </div>
              <div class="match-stats">
                <span class="stat-item">
                  <span class="stat-number">{{ employmentCases.length }}</span>
                  <span class="stat-label">个匹配案例</span>
                </span>
                <span class="stat-item">
                  <span class="stat-number">{{ averageScore }}</span>
                  <span class="stat-label">平均分</span>
                </span>
              </div>
            </div>
            <div class="header-actions">
              <el-button type="primary" size="small" text @click="refreshCases">
                <el-icon><Refresh /></el-icon>
                刷新案例
              </el-button>
            </div>
          </div>
          
          <div class="cases-container">
            <div class="cases-grid">
              <el-card v-for="(case_item, index) in currentPageCases" :key="index" 
                       class="case-card" shadow="hover" @click="showCaseDetail(case_item)">
                <div class="case-content">
                  <div class="case-header">
                    <div class="case-avatar">
                      <div class="avatar-circle">
                        <el-icon :size="20" color="#409eff"><User /></el-icon>
                      </div>
                      <div class="case-info">
                        <h6 class="case-title">{{ case_item.gender }}</h6>
                        <span class="case-subtitle">{{ case_item.graduationYear }}届毕业生</span>
                      </div>
                    </div>
                    <div class="score-badge">
                      <span class="score-number">{{ case_item.overallScore }}</span>
                      <span class="score-label">综合分</span>
                    </div>
                  </div>
                  
                  <div class="case-details">
                    <div class="detail-item">
                      <span class="detail-label">就业单位:</span>
                      <span class="detail-value company">{{ case_item.employment }}</span>
                    </div>
                    <div class="detail-item">
                      <span class="detail-label">职位:</span>
                      <span class="detail-value position">{{ case_item.position }}</span>
                    </div>
                  </div>
                  
                  <div class="six-powers-match">
                    <div class="powers-title">六力匹配度</div>
                    <div class="powers-grid">
                      <div v-for="(power, powerIndex) in case_item.powers" :key="powerIndex" 
                           class="power-item" :class="getPowerClass(power.score)">
                        <span class="power-name">{{ power.name }}</span>
                        <div class="power-score">
                          <el-progress 
                            :percentage="power.score" 
                            :color="getPowerColor(power.score)"
                            :stroke-width="6"
                            :show-text="false"
                          />
                          <span class="score-text">{{ power.score }}分</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div class="case-actions">
                    <el-button type="success" size="small" text class="detail-btn" @click.stop="showCaseDetail(case_item)">
                      <el-icon><View /></el-icon>
                      查看详情
                  </el-button>
                  </div>
                </div>
              </el-card>
            </div>
            
            <!-- 翻页按钮 -->
            <div class="cases-pagination" v-if="totalPages > 1">
              <div class="pagination-info">
                <span class="page-text">{{ currentPage + 1 }} / {{ totalPages }}</span>
              </div>
              <div class="pagination-buttons">
                <button 
                  class="pagination-btn prev-btn" 
                  :class="{ disabled: currentPage === 0 }"
                  @click="goToPreviousPage"
                  :disabled="currentPage === 0"
                >
                  <el-icon><ArrowLeft /></el-icon>
                </button>
                <button 
                  class="pagination-btn next-btn" 
                  :class="{ disabled: currentPage === totalPages - 1 }"
                  @click="goToNextPage"
                  :disabled="currentPage === totalPages - 1"
                >
                  <el-icon><ArrowRight /></el-icon>
                </button>
              </div>
            </div>
          </div>
          

        </div>
      </el-card>
      </div>
    
    <!-- 事件详情对话框 -->
    <el-dialog
      v-model="eventDetailVisible"
      title="事件详情"
      width="500px"
      :close-on-click-modal="false"
    >
      <div v-if="currentEvent" class="event-detail-form">
        <el-form :model="eventForm" label-width="80px">
          <el-form-item label="标题">
            <el-input v-model="eventForm.title" placeholder="请输入事件标题" />
          </el-form-item>
          
          <el-form-item label="类型">
            <el-select v-model="eventForm.type" placeholder="请选择事件类型">
              <el-option label="学术" value="academic" />
              <el-option label="会议" value="conference" />
              <el-option label="实习" value="internship" />
              <el-option label="截止日期" value="deadline" />
              <el-option label="团队会议" value="meeting" />
              <el-option label="代码审查" value="review" />
              <el-option label="文档更新" value="documentation" />
              <el-option label="测试" value="testing" />
            </el-select>
          </el-form-item>
          
          <el-form-item label="优先级">
            <el-select v-model="eventForm.priority" placeholder="请选择优先级">
              <el-option label="低" value="low" />
              <el-option label="中" value="medium" />
              <el-option label="高" value="high" />
              <el-option label="紧急" value="critical" />
            </el-select>
          </el-form-item>
          
          <el-form-item label="描述">
            <el-input
              v-model="eventForm.description"
              type="textarea"
              :rows="3"
              placeholder="请输入事件描述"
            />
          </el-form-item>
          
          <el-form-item label="完成状态">
            <el-radio-group v-model="eventForm.completed">
              <el-radio :label="false">未完成</el-radio>
              <el-radio :label="true">已完成</el-radio>
            </el-radio-group>
          </el-form-item>
        </el-form>
  </div>
      
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="eventDetailVisible = false">取消</el-button>
          <el-button type="danger" @click="deleteEvent">删除</el-button>
          <el-button type="primary" @click="saveEvent">保存</el-button>
        </span>
      </template>
    </el-dialog>
    
    <!-- 某天所有事件对话框 -->
    <el-dialog
      v-model="dayEventsVisible"
      title="当日事件"
      width="600px"
    >
      <div v-if="currentDayEvents" class="day-events-list">
        <div v-for="event in currentDayEvents" :key="event.dateStr" 
             class="day-event-item"
             :class="getEventStatusClass(event)"
             @click="showEventDetail(event)">
          <div class="event-info">
            <div class="event-title">{{ event.title }}</div>
            <div class="event-meta">
              <span class="event-type">{{ getEventTypeLabel(event.type) }}</span>
              <span class="event-priority">{{ getPriorityLabel(event.priority) }}</span>
              <span class="event-status" :class="event.completed ? 'completed' : 'pending'">
                {{ event.completed ? '已完成' : '未完成' }}
              </span>
            </div>
          </div>
          <el-icon class="edit-icon"><Edit /></el-icon>
        </div>
      </div>
      
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="dayEventsVisible = false">关闭</el-button>
          <el-button type="primary" @click="addNewEvent">添加新事件</el-button>
        </span>
      </template>
    </el-dialog>
    
    <!-- 资源事件详情对话框 -->
    <el-dialog
      v-model="resourceEventDetailVisible"
      title="添加资源到日历"
      width="600px"
      :close-on-click-modal="false"
    >
      <div v-if="currentResource" class="resource-event-detail-form">
        <el-form :model="resourceEventForm" label-width="80px">
          <el-form-item label="标题">
            <el-input v-model="resourceEventForm.title" placeholder="请输入事件标题" />
          </el-form-item>
          
          <el-form-item label="时间">
            <el-date-picker
              v-model="resourceEventForm.dates"
              type="dates"
              placeholder="选择日期"
              format="YYYY-MM-DD"
              value-format="YYYY-MM-DD"
              :disabled-date="disabledDate"
              style="width: 100%"
            />
          </el-form-item>
          
          <el-form-item label="类型">
            <el-select v-model="resourceEventForm.type" placeholder="请选择事件类型">
              <el-option label="学术" value="academic" />
              <el-option label="会议" value="conference" />
              <el-option label="实习" value="internship" />
              <el-option label="截止日期" value="deadline" />
              <el-option label="团队会议" value="meeting" />
              <el-option label="代码审查" value="review" />
              <el-option label="文档更新" value="documentation" />
              <el-option label="测试" value="testing" />
              <el-option label="竞赛" value="competition" />
              <el-option label="课程" value="course" />
            </el-select>
          </el-form-item>
          
          <el-form-item label="优先级">
            <el-select v-model="resourceEventForm.priority" placeholder="请选择优先级">
              <el-option label="低" value="low" />
              <el-option label="中" value="medium" />
              <el-option label="高" value="high" />
              <el-option label="紧急" value="critical" />
            </el-select>
          </el-form-item>
          
          <el-form-item label="描述">
            <el-input
              v-model="resourceEventForm.description"
              type="textarea"
              :rows="3"
              placeholder="请输入事件描述"
            />
          </el-form-item>
        </el-form>
      </div>
      
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="resourceEventDetailVisible = false">取消</el-button>
          <el-button type="primary" @click="saveResourceEvent">保存</el-button>
        </span>
      </template>
    </el-dialog>
    
    <!-- 就业案例详情对话框 -->
    <el-dialog
      v-model="caseDetailVisible"
      title="学生六力详细信息"
      width="800px"
      :close-on-click-modal="false"
    >
      <div v-if="currentCase" class="case-detail-content">
        <!-- 学生基本信息 -->
        <div class="case-basic-info">
          <div class="student-avatar">
            <div class="avatar-circle">
              <el-icon :size="24" color="#409eff"><User /></el-icon>
            </div>
            <div class="student-info">
              <h3 class="student-name">{{ currentCase.gender }}</h3>
              <p class="student-subtitle">{{ currentCase.graduationYear }}届毕业生 · {{ currentCase.employment }}</p>
              <div class="overall-score-display">
                <span class="score-number">{{ currentCase.overallScore }}</span>
                <span class="score-label">综合评分</span>
              </div>
            </div>
          </div>
        </div>
        
        <!-- 六力详细诊断面板 -->
        <div class="six-powers-detail">
          <h4 class="detail-title">六力详细诊断</h4>
          <div class="powers-diagnosis-grid">
            <div v-for="power in currentCase.powers" :key="power.name" class="power-diagnosis-card">
              <div class="power-header">
                <h5 class="power-title">■{{ power.name }}</h5>
                <div class="power-score-display">
                  <span class="score-value">{{ power.score }}分</span>
                  <div class="score-bar">
                    <div class="score-progress" :style="{ width: power.score + '%', backgroundColor: getPowerColor(power.score) }"></div>
                  </div>
                </div>
              </div>
              
              <div class="power-metrics">
                <div v-for="metric in getPowerMetricsForTemplate(power.name)" :key="metric.name" class="metric-item">
                  <span class="metric-name">{{ metric.name }}</span>
                  <span class="metric-value">{{ metric.value }}</span>
                </div>
                <!-- 调试信息 -->
                <div v-if="getPowerMetricsForTemplate(power.name).length === 0" class="debug-info">
                  <span style="color: red;">调试: {{ power.name }} 没有详细指标数据</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        <!-- 就业信息 -->
        <div class="employment-info">
          <h4 class="detail-title">就业信息</h4>
          <div class="employment-details">
            <div class="detail-row">
              <span class="detail-label">就业单位:</span>
              <span class="detail-value">{{ currentCase.employment }}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">职位:</span>
              <span class="detail-value">{{ currentCase.position }}</span>
            </div>
          </div>
        </div>
      </div>
      
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="caseDetailVisible = false">关闭</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, nextTick } from 'vue'
import { ArrowDown, DataAnalysis, Calendar, User, CircleCheck, ArrowRight, Warning, ArrowLeft, Refresh, Trophy, Reading, Briefcase, More, Plus, Edit, ChatDotRound, View } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import { 
  getSixPowersData, 
  getCalendarEvents, 
  getResourcesData, 
  getEmploymentCases, 
  getCaseDetail,
  refreshDevelopmentData,
  saveCalendarEvent,
  updateCalendarEvent,
  deleteCalendarEvent
} from '@/api/development'

// 数据加载状态
const loading = ref(false)

// 日历相关数据
const currentDate = ref(new Date())
const selectedDate = ref(new Date())

// 页面数据
const sixPowersData = ref({
  overallScore: null,
  overallLevel: '',
  overallLevelClass: '',
  description: '',
  advantagePowers: [],
  improvementPowers: []
})

const calendarEvents = ref({})
const resourcesData = ref({
  competition: [],
  course: [],
  internship: []
})
const employmentCases = ref([])

// 计算当前月份的信息
const currentMonth = computed(() => currentDate.value.getMonth())
const currentYear = computed(() => currentDate.value.getFullYear())

// 计算月份标题
const monthTitle = computed(() => {
  return `${currentYear.value}年${currentMonth.value + 1}月`
})

// 计算月份统计信息
const monthStats = computed(() => {
  const events = getMonthEvents()
  const completed = events.filter(e => e.completed).length
  const overdue = events.filter(e => !e.completed && e.date < new Date()).length
  const today = events.filter(e => isToday(e.date)).length
  const future = events.filter(e => !e.completed && e.date > new Date()).length
  
  return `本月任务: ${completed}已完成 ${overdue}未完成 ${today}今日 ${future}待完成`
})

// 本月已完成事项数量
const completedCount = computed(() => {
  const events = getMonthEvents()
  return events.filter(e => e.completed).length
})

// 本月未完成事项数量
const overdueCount = computed(() => {
  const events = getMonthEvents()
  return events.filter(e => !e.completed && e.date < new Date()).length
})

// 本月待完成事项数量
const futureCount = computed(() => {
  const events = getMonthEvents()
  return events.filter(e => !e.completed && e.date > new Date()).length
})

// 获取指定月份的所有日期
const getMonthDays = computed(() => {
  const year = currentYear.value
  const month = currentMonth.value
  const firstDay = new Date(year, month, 1)
  const lastDay = new Date(year, month + 1, 0)
  const daysInMonth = lastDay.getDate()
  const firstDayOfWeek = firstDay.getDay()
  
  const days = []
  
  // 添加上个月的日期（填充第一行）
  for (let i = 0; i < firstDayOfWeek; i++) {
    const prevMonth = new Date(year, month, -firstDayOfWeek + i + 1)
    const eventsForDate = getEventsForDate(prevMonth)
    days.push({
      date: prevMonth,
      day: prevMonth.getDate(),
      isCurrentMonth: false,
      isToday: isToday(prevMonth),
      hasEvent: eventsForDate.length > 0,
      events: eventsForDate
    })
  }
  
  // 添加当前月份的日期
  for (let i = 1; i <= daysInMonth; i++) {
    const date = new Date(year, month, i)
    const eventsForDate = getEventsForDate(date)
    days.push({
      date: date,
      day: i,
      isCurrentMonth: true,
      isToday: isToday(date),
      hasEvent: eventsForDate.length > 0,
      isCompleted: eventsForDate.some(e => e.completed),
      events: eventsForDate
    })
  }
  
  // 添加下个月的日期（填充最后一行，确保总共6行）
  const totalDays = days.length
  const remainingDays = Math.ceil(totalDays / 7) * 7 - totalDays
  
  for (let i = 1; i <= remainingDays; i++) {
    const nextMonth = new Date(year, month + 1, i)
    const eventsForDate = getEventsForDate(nextMonth)
    days.push({
      date: nextMonth,
      day: nextMonth.getDate(),
      isCurrentMonth: false,
      isToday: isToday(nextMonth),
      hasEvent: eventsForDate.length > 0,
      events: eventsForDate
    })
  }
  
  return days
})

// 判断是否为今天
const isToday = (date) => {
  const today = new Date()
  return date.getDate() === today.getDate() &&
         date.getMonth() === today.getMonth() &&
         date.getFullYear() === today.getFullYear()
}

// 日历事件数据将从API获取

// 获取指定日期的事件
const getEventForDate = (date) => {
  // 使用本地时间创建日期字符串，避免时区问题
  const year = date.getFullYear()
  const month = (date.getMonth() + 1).toString().padStart(2, '0')
  const day = date.getDate().toString().padStart(2, '0')
  const dateStr = `${year}-${month}-${day}`
  
  const event = calendarEvents.value[dateStr]
  return event ? event.title : null
}

// 获取指定日期的完整事件信息
const getEventDetails = (date) => { 
  // 使用本地时间创建日期字符串，避免时区问题
  const year = date.getFullYear()
  const month = (date.getMonth() + 1).toString().padStart(2, '0')
  const day = date.getDate().toString().padStart(2, '0')
  const dateStr = `${year}-${month}-${day}`
  
  return calendarEvents.value[dateStr] || null
}

// 获取当前月份的所有事件
const getMonthEvents = () => {
  const events = []
  const year = currentYear.value
  const month = currentMonth.value
  
  // 遍历所有事件，找出当前月份的事件
  for (const key in calendarEvents.value) {
    // 解析事件键，提取日期部分
    const datePart = key.split('-').slice(0, 3).join('-')
    // 使用本地时间解析日期，避免时区问题
    const [yearStr, monthStr, dayStr] = datePart.split('-')
    const eventDate = new Date(parseInt(yearStr), parseInt(monthStr) - 1, parseInt(dayStr))
    
    // 检查是否是当前月份的事件
    if (eventDate.getFullYear() === year && eventDate.getMonth() === month) {
      const event = { 
        ...calendarEvents.value[key], 
        date: eventDate,
        dateStr: key,
        day: eventDate.getDate()
      }
      events.push(event)
    }
  }
  
  // 按日期排序
  events.sort((a, b) => a.date - b.date)
  
  return events
}

// 添加新事件
const addEvent = (date, eventData) => {
  // 使用本地时间创建日期字符串，避免时区问题
  const year = date.getFullYear()
  const month = (date.getMonth() + 1).toString().padStart(2, '0')
  const day = date.getDate().toString().padStart(2, '0')
  const dateStr = `${year}-${month}-${day}`
  
  calendarEvents.value[dateStr] = {
    title: eventData.title,
    type: eventData.type || 'general',
    priority: eventData.priority || 'medium',
    description: eventData.description || ''
  }
}

// 删除事件
const removeEvent = (date) => {
  // 使用本地时间创建日期字符串，避免时区问题
  const year = date.getFullYear()
  const month = (date.getMonth() + 1).toString().padStart(2, '0')
  const day = date.getDate().toString().padStart(2, '0')
  const dateStr = `${year}-${month}-${day}`
  
  if (calendarEvents.value[dateStr]) {
    delete calendarEvents.value[dateStr]
  }
}

// 获取指定日期的所有事件
const getEventsForDate = (date) => {
  // 使用本地时间创建日期字符串，避免时区问题
  const year = date.getFullYear()
  const month = (date.getMonth() + 1).toString().padStart(2, '0')
  const day = date.getDate().toString().padStart(2, '0')
  const dateStr = `${year}-${month}-${day}`
  
  const events = []
  for (const key in calendarEvents.value) {
    if (key.startsWith(dateStr)) {
      const event = { ...calendarEvents.value[key], dateStr: key }
      events.push(event)
    }
  }
  
  // 调试信息：如果是7月16日，输出事件数据
  if (dateStr === '2025-07-16') {
    console.log('7月16日事件数据:', events)
  }
  
  return events
}

// 月份导航
const goToPreviousMonth = () => {
  currentDate.value = new Date(currentYear.value, currentMonth.value - 1, 1)
}

const goToNextMonth = () => {
  currentDate.value = new Date(currentYear.value, currentMonth.value + 1, 1)
}

const goToPreviousYear = () => {
  currentDate.value = new Date(currentYear.value - 1, currentMonth.value, 1)
}

const goToNextYear = () => {
  currentDate.value = new Date(currentYear.value + 1, currentMonth.value, 1)
}

// 选择日期
const selectDate = (day) => {
  selectedDate.value = day.date
  console.log('Selected date:', selectedDate.value)
}

// 刷新推荐
const refreshRecommendations = async () => {
  try {
    await loadResourcesData()
    ElMessage.success('资源推荐已刷新')
  } catch (error) {
    ElMessage.error('刷新资源推荐失败')
  }
}

// 跳转到今天
const goToToday = () => {
  currentDate.value = new Date()
}

// 获取事件类型对应的图标类名
const getEventTypeClass = (date) => {
  const eventDetails = getEventDetails(date);
  if (!eventDetails) return '';

  switch (eventDetails.type) {
    case 'academic':
      return 'academic';
    case 'deadline':
      return 'deadline';
    case 'conference':
      return 'conference';
    case 'internship':
      return 'internship';
    default:
      return '';
  }
};

// 获取事件状态对应的类名
const getEventStatusClass = (event) => {
  // 如果事件有dateStr，说明是日历事件
  if (event.dateStr) {
    const eventDate = new Date(event.dateStr.split('-').slice(0, 3).join('-'))
    if (event.completed) return 'completed';
    if (eventDate < new Date()) return 'overdue';
    if (isToday(eventDate)) return 'today-task';
    if (eventDate > new Date()) return 'future';
  }
  // 如果事件有date属性，说明是其他类型的事件
  else if (event.date) {
    const eventDate = new Date(event.date)
    if (event.completed) return 'completed';
    if (eventDate < new Date()) return 'overdue';
    if (isToday(eventDate)) return 'today-task';
    if (eventDate > new Date()) return 'future';
  }
  
  // 调试信息：如果是7月16日的事件，输出状态信息
  if (event.dateStr && event.dateStr.startsWith('2025-07-16')) {
    const eventDate = new Date(event.dateStr.split('-').slice(0, 3).join('-'))
    console.log(`事件 ${event.title} 的状态:`, {
      completed: event.completed,
      eventDate: eventDate,
      isToday: isToday(eventDate),
      isPast: eventDate < new Date(),
      isFuture: eventDate > new Date()
    })
  }
  
  return '';
};

// 就业案例数据将从API获取

// 六力数据将从API获取

// 刷新数据函数已移到文件末尾

// 格式化日期
const formatDate = (date) => {
  const d = new Date(date);
  let month = '' + (d.getMonth() + 1);
  let day = '' + d.getDate();
  const year = d.getFullYear();

  if (month.length < 2)
      month = '0' + month;
  if (day.length < 2)
      day = '0' + day;

  return [year, month, day].join('-');
}

// 获取已完成事件
const completedEvents = computed(() => {
  const events = getMonthEvents();
  return events.filter(e => e.completed);
});

// 获取未完成事件
const overdueEvents = computed(() => {
  const events = getMonthEvents();
  return events.filter(e => !e.completed && e.date < new Date());
});

// 获取待完成事件
const futureEvents = computed(() => {
  const events = getMonthEvents();
  return events.filter(e => !e.completed && e.date > new Date());
});

// 本月事项总结展开/折叠状态
const isSummaryExpanded = ref(false)

// 切换本月事项总结的展开/折叠状态
const toggleSummary = () => {
  isSummaryExpanded.value = !isSummaryExpanded.value
}

// 事件详情对话框相关
const eventDetailVisible = ref(false)
const currentEvent = ref(null)
const eventForm = ref({
  title: '',
  type: '',
  priority: '',
  description: '',
  completed: false
})

const showEventDetail = (event) => {
  currentEvent.value = event
  eventForm.value = { ...event }
  eventDetailVisible.value = true
}

const saveEvent = async () => {
  if (!currentEvent.value) return
  
  try {
    loading.value = true
    
    const eventData = {
      ...eventForm.value,
      date: currentEvent.value.dateStr ? currentEvent.value.dateStr.split('-').slice(0, 3).join('-') : new Date().toISOString().split('T')[0]
    }
    
    let response
    if (currentEvent.value.id) {
      // 更新现有事件
      response = await updateCalendarEvent(currentEvent.value.id, eventData)
      if (response.data.code === 200) {
        // 更新本地数据
        if (currentEvent.value.dateStr) {
    calendarEvents.value[currentEvent.value.dateStr] = {
            ...response.data.data,
            dateStr: currentEvent.value.dateStr
          }
        }
        ElMessage.success('事件更新成功')
      }
    } else {
      // 创建新事件
      response = await saveCalendarEvent(eventData)
      if (response.data.code === 200) {
        // 更新本地数据
        if (currentEvent.value.dateStr) {
          calendarEvents.value[currentEvent.value.dateStr] = {
            ...response.data.data,
            dateStr: currentEvent.value.dateStr
          }
        }
        ElMessage.success('事件创建成功')
      }
    }
    
    // 如果总览框是打开的，更新其中的事件列表
    if (dayEventsVisible.value && currentDayEvents.value) {
      const eventIndex = currentDayEvents.value.findIndex(e => e.dateStr === currentEvent.value.dateStr)
      if (eventIndex !== -1) {
        currentDayEvents.value[eventIndex] = { 
          ...response.data.data, 
          dateStr: currentEvent.value.dateStr 
        }
      }
    }
    
  } catch (error) {
    console.error('保存事件失败:', error)
    ElMessage.error('保存事件失败')
  } finally {
    loading.value = false
  }
  
  eventDetailVisible.value = false
}

const deleteEvent = async () => {
  if (!currentEvent.value || !currentEvent.value.id) {
    // 如果是新建事件（没有ID），直接删除本地数据
  if (currentEvent.value && currentEvent.value.dateStr) {
    delete calendarEvents.value[currentEvent.value.dateStr]
    
    // 如果总览框是打开的，从其中移除该事件
    if (dayEventsVisible.value && currentDayEvents.value) {
      const eventIndex = currentDayEvents.value.findIndex(e => e.dateStr === currentEvent.value.dateStr)
      if (eventIndex !== -1) {
        currentDayEvents.value.splice(eventIndex, 1)
      }
    }
    
      ElMessage.success('事件删除成功')
    }
    eventDetailVisible.value = false
    return
  }
  
  try {
    loading.value = true
    
    const response = await deleteCalendarEvent(currentEvent.value.id)
    if (response.data.code === 200) {
      // 删除本地数据
      if (currentEvent.value.dateStr) {
        delete calendarEvents.value[currentEvent.value.dateStr]
      }
      
      // 如果总览框是打开的，从其中移除该事件
      if (dayEventsVisible.value && currentDayEvents.value) {
        const eventIndex = currentDayEvents.value.findIndex(e => e.dateStr === currentEvent.value.dateStr)
        if (eventIndex !== -1) {
          currentDayEvents.value.splice(eventIndex, 1)
        }
      }
      
      ElMessage.success('事件删除成功')
  }
    
  } catch (error) {
    console.error('删除事件失败:', error)
    ElMessage.error('删除事件失败')
  } finally {
    loading.value = false
  }
  
  eventDetailVisible.value = false
}

// 某天所有事件对话框相关
const dayEventsVisible = ref(false)
const currentDayEvents = ref([])

const showDayEvents = (day) => {
  // 直接从calendarEvents中获取该日期的所有事件
  // 使用本地时间创建日期字符串，避免时区问题
  const year = day.date.getFullYear()
  const month = (day.date.getMonth() + 1).toString().padStart(2, '0')
  const dayOfMonth = day.date.getDate().toString().padStart(2, '0')
  const dateStr = `${year}-${month}-${dayOfMonth}`
  const events = []
  
  for (const key in calendarEvents.value) {
    if (key.startsWith(dateStr)) {
      const event = { ...calendarEvents.value[key], dateStr: key }
      events.push(event)
    }
  }
  
  // 按时间戳排序，确保新添加的事件在最后
  events.sort((a, b) => {
    const aTimestamp = parseInt(a.dateStr.split('-')[3] || '0')
    const bTimestamp = parseInt(b.dateStr.split('-')[3] || '0')
    return aTimestamp - bTimestamp
  })
  
  currentDayEvents.value = events
  dayEventsVisible.value = true
}

// 添加新事件
const addNewEvent = () => {
  // 获取当前显示的事件列表中的第一个事件的日期
  if (currentDayEvents.value && currentDayEvents.value.length > 0) {
    const firstEvent = currentDayEvents.value[0]
    const dateStr = firstEvent.dateStr.split('-').slice(0, 3).join('-')
    const newEventKey = `${dateStr}-${Date.now()}`
    const newEvent = {
      id: null, // 新事件没有ID
      title: '新事件',
      type: 'general',
      priority: 'medium',
      description: '',
      completed: false,
      dateStr: newEventKey
    }
    
    // 暂时添加到本地数据中（保存时会调用API）
    calendarEvents.value[newEventKey] = newEvent
    
    // 更新当前显示的事件列表
    currentDayEvents.value.push(newEvent)
    
    // 显示新事件的详情对话框
    showEventDetail(newEvent)
  }
}

// 为特定日期添加新事件
const addNewEventForDate = (day) => {
  // 使用本地时间创建日期字符串，避免时区问题
  const year = day.date.getFullYear()
  const month = (day.date.getMonth() + 1).toString().padStart(2, '0')
  const dayOfMonth = day.date.getDate().toString().padStart(2, '0')
  const dateStr = `${year}-${month}-${dayOfMonth}`
  const newEventKey = `${dateStr}-${Date.now()}`
  const newEvent = {
    id: null, // 新事件没有ID
    title: '新事件',
    type: 'general',
    priority: 'medium',
    description: '',
    completed: false,
    dateStr: newEventKey
  }
  
  // 暂时添加到本地数据中（保存时会调用API）
  calendarEvents.value[newEventKey] = newEvent
  
  // 显示新事件的详情对话框
  showEventDetail(newEvent)
}

// 获取事件类型标签
const getEventTypeLabel = (type) => {
  switch (type) {
    case 'academic':
      return '学术'
    case 'conference':
      return '会议'
    case 'internship':
      return '实习'
    case 'deadline':
      return '截止日期'
    case 'meeting':
      return '团队会议'
    case 'review':
      return '代码审查'
    case 'documentation':
      return '文档更新'
    case 'testing':
      return '测试'
    case 'competition':
      return '竞赛'
    case 'course':
      return '课程'
    default:
      return type
  }
}

// 获取事件优先级标签
const getPriorityLabel = (priority) => {
  switch (priority) {
    case 'low':
      return '低'
    case 'medium':
      return '中'
    case 'high':
      return '高'
    case 'critical':
      return '紧急'
    default:
      return priority
  }
}

// 资源数据将从API获取

// 获取资源总数
const getTotalResourcesCount = () => {
  return resourcesData.value.competition.length + resourcesData.value.course.length + resourcesData.value.internship.length
}

// 获取显示的资源
const getDisplayResources = (category) => {
  return resourcesData.value[category]
}

// 资源类别折叠状态
const isCategoryCollapsed = ref({
  competition: true,
  course: true,
  internship: true
})

// 切换资源类别折叠状态
const toggleCategory = (category) => {
  isCategoryCollapsed.value[category] = !isCategoryCollapsed.value[category]
}

// 本月事项总结展开/折叠状态
const isSummarySectionCollapsed = ref({
  overdue: true,
  completed: true,
  future: true
})

// 切换本月事项总结的展开/折叠状态
const toggleSummarySection = (section) => {
  isSummarySectionCollapsed.value[section] = !isSummarySectionCollapsed.value[section]
}

const addResourceToCalendar = (resource) => {
  currentResource.value = resource
  resourceEventForm.value = {
    title: resource.title,
    dates: [],
    type: getResourceType(resource.type),
    priority: 'medium',
    description: resource.description
  }
  resourceEventDetailVisible.value = true
}

// 获取资源类型对应的日历事件类型
const getResourceType = (resourceType) => {
  switch (resourceType) {
    case 'competition':
      return 'competition'
    case 'course':
      return 'course'
    case 'internship':
      return 'internship'
    default:
      return 'general'
  }
}

// 资源事件详情对话框相关
const resourceEventDetailVisible = ref(false)
const currentResource = ref(null)
const resourceEventForm = ref({
  title: '',
  dates: [],
  type: '',
  priority: '',
  description: ''
})

const saveResourceEvent = async () => {
  if (!resourceEventForm.value.dates || resourceEventForm.value.dates.length === 0) {
    ElMessage.warning('请选择至少一个日期')
    return
  }
  
  try {
    loading.value = true
  
  // 为每个选择的日期创建事件
    const promises = resourceEventForm.value.dates.map(async (date, index) => {
    const eventData = {
      title: resourceEventForm.value.title,
      type: resourceEventForm.value.type,
      priority: resourceEventForm.value.priority,
      description: resourceEventForm.value.description,
        completed: false,
        date: date
    }
    
      const response = await saveCalendarEvent(eventData)
      if (response.data.code === 200) {
        // 添加到本地数据中
        const eventKey = `${date}-${Date.now()}-${index}`
        calendarEvents.value[eventKey] = {
          ...response.data.data,
          dateStr: eventKey
        }
        return response.data.data
      }
      throw new Error('保存事件失败')
    })
    
    await Promise.all(promises)
  
  ElMessage.success(`已成功添加 ${resourceEventForm.value.dates.length} 个事件到日历`)
    
  } catch (error) {
    console.error('保存资源事件失败:', error)
    ElMessage.error('保存资源事件失败')
  } finally {
    loading.value = false
  }
  
  resourceEventDetailVisible.value = false
  
  // 重置表单
  resourceEventForm.value = {
    title: '',
    dates: [],
    type: '',
    priority: '',
    description: ''
  }
  currentResource.value = null
}

const disabledDate = (date) => {
  // 禁用过去的日期
  return date < new Date(new Date().setHours(0, 0, 0, 0))
}

// 就业案例翻页相关
const currentPage = ref(0)
const casesPerPage = 3

// 计算总页数
const totalPages = computed(() => {
  return Math.ceil(employmentCases.value.length / casesPerPage)
})

// 获取当前页显示的案例
const currentPageCases = computed(() => {
  const start = currentPage.value * casesPerPage
  const end = start + casesPerPage
  return employmentCases.value.slice(start, end)
})

// 翻页方法
const goToPreviousPage = () => {
  if (currentPage.value > 0) {
    currentPage.value--
  }
}

const goToNextPage = () => {
  if (currentPage.value < totalPages.value - 1) {
    currentPage.value++
  }
}

// 就业案例相关函数
const averageScore = computed(() => {
  const total = employmentCases.value.reduce((sum, case_item) => sum + case_item.overallScore, 0)
  return Math.round(total / employmentCases.value.length)
})

// 就业案例详情对话框相关
const caseDetailVisible = ref(false)
const currentCase = ref(null)

// 刷新案例
const refreshCases = async () => {
  try {
    await loadEmploymentCases()
    ElMessage.success('就业案例已刷新')
  } catch (error) {
    ElMessage.error('刷新就业案例失败')
  }
}

// 显示案例详情
const showCaseDetail = async (case_item) => {
  console.log('开始显示案例详情:', case_item)
  
  // 先清空数据，避免显示旧数据
  currentPowerMetrics.value = {}
  
  // 先显示对话框，但数据还在加载中
  currentCase.value = case_item
  caseDetailVisible.value = true
  
  console.log('案例详情对话框已显示，开始加载完整数据...')
  
  // 从后端获取完整的案例详情数据（模拟后端数据库查询）
  try {
    console.log(`开始获取案例${case_item.id}的完整详情数据...`)
    
    // 使用getCaseDetail API获取完整的案例详情
    const caseId = case_item.id || 1 // 默认使用案例ID 1
    const response = await getCaseDetail(caseId)
    
    if (response.data && response.data.code === 200) {
      const caseDetail = response.data.data
      console.log('获取到的完整案例详情:', caseDetail)
      
      // 设置当前案例信息
      currentCaseInfo.value = {
        studentId: caseDetail.studentId,
        studentName: caseDetail.studentName,
        company: caseDetail.employment,
        position: caseDetail.position,
        overallScore: caseDetail.overallScore
      }
      
      // 设置六力详细数据
      currentPowerMetrics.value = { ...caseDetail.powerDetails }
      
      console.log('案例详情加载完成:', {
        caseInfo: currentCaseInfo.value,
        powerMetrics: currentPowerMetrics.value
      })
    } else {
      console.warn('API返回数据格式不正确:', response.data)
    }
  } catch (error) {
    console.error('获取案例详情失败:', error)
  }
  
  // 使用nextTick确保响应式更新
  await nextTick()
  console.log('数据更新完成，当前案例数据:', currentCaseInfo.value)
}

// 申请私聊
const requestChat = (case_item) => {
  console.log('申请私聊:', case_item)
}

// 查看更多案例
const viewAllCases = () => {
  console.log('查看更多案例')
}

// 获取六力颜色
const getPowerColor = (score) => {
  if (score >= 80) return '#67c23a' // 绿色
  if (score >= 70) return '#409eff' // 蓝色
  if (score >= 60) return '#e6a23c' // 橙色
  return '#f56c6c' // 红色
}

// 获取六力等级类名
const getPowerClass = (score) => {
  if (score >= 80) return 'excellent'
  if (score >= 70) return 'good'
  if (score >= 60) return 'average'
  return 'poor'
}

// 当前查看的案例信息
const currentCaseInfo = ref(null)

// 当前案例的六力详细指标数据
const currentPowerMetrics = ref({})





// 获取指定六力的详细指标数据（用于模板）
const getPowerMetricsForTemplate = (powerName) => {
  // 从当前案例的六力详细数据中获取
  const metrics = currentPowerMetrics.value[powerName] || []
  
  // 如果没有数据，显示加载状态
  if (metrics.length === 0) {
    return [
      { name: '数据加载中...', value: '请稍候' },
      { name: '数据加载中...', value: '请稍候' },
      { name: '数据加载中...', value: '请稍候' },
      { name: '数据加载中...', value: '请稍候' },
      { name: '数据加载中...', value: '请稍候' }
    ]
  }
  
  return metrics
}

// API调用函数
const loadSixPowersData = async () => {
  try {
    loading.value = true
    const response = await getSixPowersData()
    if (response.data.code === 200) {
      sixPowersData.value = response.data.data
    }
  } catch (error) {
    console.error('加载六力数据失败:', error)
    ElMessage.error('加载六力数据失败')
  } finally {
    loading.value = false
  }
}

const loadCalendarEvents = async () => {
  try {
    loading.value = true
    const response = await getCalendarEvents()
    if (response.data.code === 200) {
      calendarEvents.value = response.data.data
    }
  } catch (error) {
    console.error('加载日历事件失败:', error)
    ElMessage.error('加载日历事件失败')
  } finally {
    loading.value = false
  }
}

const loadResourcesData = async () => {
  try {
    loading.value = true
    const response = await getResourcesData()
    if (response.data.code === 200) {
      resourcesData.value = response.data.data
    }
  } catch (error) {
    console.error('加载资源数据失败:', error)
    ElMessage.error('加载资源数据失败')
  } finally {
    loading.value = false
  }
}

const loadEmploymentCases = async () => {
  try {
    loading.value = true
    const response = await getEmploymentCases()
    if (response.data.code === 200) {
      employmentCases.value = response.data.data
    }
  } catch (error) {
    console.error('加载就业案例失败:', error)
    ElMessage.error('加载就业案例失败')
  } finally {
    loading.value = false
  }
}

// 刷新所有数据
const handleRefresh = async () => {
  try {
    loading.value = true
    const response = await refreshDevelopmentData()
    if (response.data.code === 200) {
      const data = response.data.data
      sixPowersData.value = data.sixPowersData
      calendarEvents.value = data.calendarEvents
      resourcesData.value = data.resourcesData
      employmentCases.value = data.employmentCases
      ElMessage.success('数据刷新成功')
    }
  } catch (error) {
    console.error('刷新数据失败:', error)
    ElMessage.error('刷新数据失败')
  } finally {
    loading.value = false
  }
}

// 页面加载时获取数据
onMounted(async () => {
  await Promise.all([
    loadSixPowersData(),
    loadCalendarEvents(),
    loadResourcesData(),
    loadEmploymentCases()
  ])
})
</script>

<style lang="scss" scoped>
.resource-planning-container {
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

.main-content {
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
      align-items: center;
    gap: 8px;
    font-size: 18px;
    font-weight: 600;
    color: #303133;
  }
}

/* 六力分析报告样式 */
.six-powers-section {
  .overall-rating {
    display: flex;
    align-items: center;
    gap: 24px;
    margin-bottom: 32px;
    padding: 24px;
    background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
    border-radius: 12px;
    border: 1px solid #e8e8e8;
    
    .rating-circle {
      width: 120px;
      height: 120px;
      border-radius: 50%;
      background: linear-gradient(135deg, #409eff 0%, #67c23a 100%);
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      box-shadow: 0 8px 24px rgba(64, 158, 255, 0.3);
      position: relative;
      
      &::before {
        content: '';
        position: absolute;
        top: 4px;
        left: 4px;
        right: 4px;
        bottom: 4px;
        border-radius: 50%;
        background: white;
      }
      
      .rating-number {
        font-size: 42px;
        font-weight: 800;
        color: #409eff;
        position: relative;
        z-index: 1;
      }
      
      .rating-label {
        font-size: 12px;
        color: #606266;
        position: relative;
        z-index: 1;
        margin-top: 2px;
      }
    }
    
    .rating-info {
      flex: 1;
      
      .rating-level {
      font-size: 16px;
        color: #303133;
        margin-bottom: 8px;
        font-weight: 600;
        
        .level-badge {
          padding: 4px 12px;
          border-radius: 20px;
          font-weight: 600;
          font-size: 12px;
          margin-left: 8px;
          
          &.excellent {
            background-color: #d1ecf1;
            color: #0c5460;
            border: 1px solid #bee5eb;
          }
          
          &.good {
            background-color: #e1f3d8;
            color: #67c23a;
            border: 1px solid #c2e7b0;
          }
          
          &.average {
            background-color: #fff3cd;
            color: #856404;
            border: 1px solid #ffeaa7;
          }
          
          &.poor {
            background-color: #fde2e2;
            color: #f56c6c;
            border: 1px solid #fbc4c4;
          }
          
          &.loading {
            background-color: #f5f7fa;
            color: #909399;
            border: 1px solid #e4e7ed;
          }
        }
      }
      
      .rating-desc {
        font-size: 14px;
        color: #606266;
        line-height: 1.6;
        max-width: 400px;
      }
      }
    }
    
  .powers-grid {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 24px;
    
    @media (max-width: 768px) {
      grid-template-columns: 1fr;
    }
    }
    
  .power-category {
    background: #f8f9fa;
    border-radius: 12px;
    padding: 24px;
    border: 1px solid #e8e8e8;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
    position: relative;
    overflow: hidden;
    
    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: -100%;
      width: 100%;
      height: 100%;
      background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent);
      transition: left 0.5s ease;
    }
    
    &:hover {
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
      transform: translateY(-4px);
      
      &::before {
        left: 100%;
      }
    }
    
    &.advantage {
      border-left: 4px solid #67c23a;
      
      &:hover {
        box-shadow: 0 8px 24px rgba(103, 194, 58, 0.2);
      }
      
      .power-item {
        background: linear-gradient(135deg, #ffffff 0%, #ffffff 60%, rgba(34, 139, 34, 0.1) 100%);
        border-color: rgba(34, 139, 34, 0.3);
      }
      
      .power-item:hover {
        background: linear-gradient(135deg, #ffffff 0%, #ffffff 60%, rgba(34, 139, 34, 0.2) 100%);
        border-color: #228b22;
      }
    }
    
    &.improvement {
      border-left: 4px solid #e6a23c;
      
      &:hover {
        box-shadow: 0 8px 24px rgba(230, 162, 60, 0.2);
      }
      
      .power-item {
        background: linear-gradient(135deg, #ffffff 0%, #ffffff 60%, rgba(255, 140, 0, 0.1) 100%);
        border-color: rgba(255, 140, 0, 0.3);
      }
      
      .power-item:hover {
        background: linear-gradient(135deg, #ffffff 0%, #ffffff 60%, rgba(255, 140, 0, 0.2) 100%);
        border-color: #ff8c00;
      }
    }
    
    .category-header {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 20px;
      padding-bottom: 12px;
      border-bottom: 1px solid #e8e8e8;
      transition: all 0.3s ease;
    
    .category-title {
        margin: 0;
        font-size: 18px;
        font-weight: 700;
      color: #303133;
        transition: color 0.3s ease;
      }
      
      .category-count {
        font-size: 12px;
        color: #909399;
        background: #e9ecef;
        padding: 2px 8px;
        border-radius: 12px;
        font-weight: 500;
        transition: all 0.3s ease;
      }
    }
    
    &:hover .category-header {
      .category-title {
        color: #409eff;
      }
      
      .category-count {
        background: #409eff;
        color: white;
      }
    }
    
    .power-items {
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .power-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 16px;
      background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
      border-radius: 8px;
      border: 1px solid #e9ecef;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      position: relative;
    
      &:hover {
        box-shadow: 0 6px 16px rgba(0, 0, 0, 0.12);
        transform: translateY(-2px);
      }
    
      &::after {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        border-radius: 8px;
        background: linear-gradient(135deg, rgba(64, 158, 255, 0.05) 0%, transparent 100%);
        opacity: 0;
        transition: opacity 0.3s ease;
      }
    
      &:hover::after {
        opacity: 1;
      }
    
      .power-info {
        flex: 1;
        display: flex;
        flex-direction: column;
        gap: 8px;
      
      .power-name {
          font-weight: 600;
        color: #303133;
          font-size: 14px;
        }
        
        .power-progress {
          display: flex;
          align-items: center;
          gap: 12px;
          
          .el-progress {
            flex: 1;
            max-width: 120px;
      }
      
      .power-score {
            font-weight: 700;
        font-size: 16px;
            color: #303133;
            min-width: 40px;
            text-align: right;
          }
        }
      }
    
      .el-button {
        flex-shrink: 0;
        margin-left: 12px;
        transition: all 0.3s ease;
        position: relative;
        z-index: 1;
        
        &:hover {
          transform: translateX(2px);
          box-shadow: 0 2px 8px rgba(64, 158, 255, 0.3);
        }
      }
    }
  }
}

/* 日历与资源推荐样式 */
.calendar-resources-section {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 24px;
  
  @media (max-width: 992px) {
    grid-template-columns: 1fr;
  }
  
  .calendar-section {
    .section-title {
      margin: 0 0 16px 0;
      font-size: 16px;
          font-weight: 600;
          color: #303133;
        }
        
    .calendar-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
      padding: 16px 20px;
      background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
      border-radius: 12px;
      border: 1px solid #e8e8e8;
      box-shadow: 0 2px 12px rgba(0, 0, 0, 0.05);
      position: relative;
      overflow: hidden;
      
      &::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 2px;
        background: linear-gradient(90deg, #409eff 0%, #67c23a 50%, #e6a23c 100%);
      }
      
      .month-info {
        display: flex;
        align-items: baseline;
        gap: 12px;
        
        .section-title {
          margin: 0;
          font-size: 18px;
          font-weight: 700;
          color: #303133;
          background: linear-gradient(135deg, #409eff 0%, #67c23a 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        
        .month-stats {
          font-size: 13px;
          color: #909399;
          background: rgba(64, 158, 255, 0.1);
          padding: 4px 8px;
          border-radius: 12px;
          border: 1px solid rgba(64, 158, 255, 0.2);
          font-weight: 500;
        }
      }
      
      .calendar-actions {
        display: flex;
        gap: 8px;
        
        .navigation-group {
          display: flex;
          align-items: center;
          background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
          border-radius: 20px;
          padding: 4px;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
          border: 1px solid #e8e8e8;
          
          .nav-btn {
            border: none;
            background: transparent;
            border-radius: 16px;
            padding: 6px 8px;
            margin: 0 2px;
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            position: relative;
            overflow: hidden;
            
            &::before {
              content: '';
              position: absolute;
              top: 0;
              left: -100%;
              width: 100%;
              height: 100%;
              background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent);
              transition: left 0.5s ease;
            }
            
            &:hover {
              background: linear-gradient(135deg, #409eff 0%, #67c23a 100%);
              color: white;
              transform: translateY(-2px);
              box-shadow: 0 4px 12px rgba(64, 158, 255, 0.3);
              
              &::before {
                left: 100%;
              }
            }
            
            &:active {
              transform: translateY(0);
              box-shadow: 0 2px 6px rgba(64, 158, 255, 0.2);
            }
            
            &.year-btn {
              font-size: 10px;
              padding: 6px 6px;
              
              .el-icon {
                font-size: 10px;
                margin: 0 -1px;
              }
            }
            
            &.month-btn {
              font-size: 12px;
              padding: 6px 8px;
              
              .el-icon {
                font-size: 12px;
              }
            }
            
            &.today-btn {
              background: linear-gradient(135deg, #67c23a 0%, #85ce61 100%);
              color: white;
              font-size: 12px;
              padding: 6px 10px;
              box-shadow: 0 2px 6px rgba(103, 194, 58, 0.3);
              
              &:hover {
                background: linear-gradient(135deg, #85ce61 0%, #95d475 100%);
                box-shadow: 0 4px 12px rgba(103, 194, 58, 0.4);
              }
              
              .el-icon {
                font-size: 12px;
              }
            }
          }
        }
      }
    }
    
    .calendar-weekdays {
      display: grid;
      grid-template-columns: repeat(7, 1fr);
      gap: 4px;
      margin-bottom: 12px;
      text-align: center;
      padding: 8px 4px;
      background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
      border-radius: 8px;
      border: 1px solid #e8e8e8;
      
      .weekday {
        font-size: 12px;
        color: #606266;
        font-weight: 600;
        padding: 4px 0;
        border-radius: 4px;
        transition: all 0.3s ease;
        
        &:first-child,
        &:last-child {
          color: #f56c6c;
          font-weight: 700;
        }
      }
    }
        
    .calendar-grid {
      display: grid;
      grid-template-columns: repeat(7, 1fr);
      gap: 4px;
      margin-bottom: 16px;
      
      .calendar-day {
        aspect-ratio: 1;
          display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: flex-start;
        border: 1px solid #e9ecef;
        border-radius: 4px;
        font-size: 12px;
        position: relative;
        transition: all 0.3s ease;
        cursor: pointer;
        padding-top: 4px;
        min-height: 60px;
        background: transparent;
        
        &:hover {
          background: #f5f7fa;
          border-color: #409eff;
          transform: translateY(-1px);
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
          
          &.has-event {
            background: transparent;
            border-color: #e9ecef;
          }
        }
        
        /* 非当前月份的日期 */
        &:not(.current-month) {
          color: #c0c4cc;
          background: #fafafa;
          
          .day-number {
            opacity: 0.6;
          }
        }
        
        .add-event-btn {
          position: absolute;
          top: 8px;
          right: 4px;
          background: linear-gradient(135deg, rgba(103, 194, 58, 0.1) 0%, rgba(103, 194, 58, 0.05) 100%);
          border-radius: 50%;
          width: 14px;
          height: 14px;
          border: 1px solid rgba(103, 194, 58, 0.3);
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
          opacity: 0.7;
          z-index: 10;
          
          &::before {
            content: '';
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent);
            transition: left 0.5s ease;
          }
          
          &:hover {
            background: linear-gradient(135deg, rgba(103, 194, 58, 0.2) 0%, rgba(103, 194, 58, 0.1) 100%);
            border-color: rgba(103, 194, 58, 0.5);
            transform: scale(1.2);
            box-shadow: 0 2px 8px rgba(103, 194, 58, 0.3);
            opacity: 1;
            
            &::before {
              left: 100%;
            }
            
            .add-icon {
              color: #67c23a;
              font-weight: 700;
            }
          }
          
          &:active {
            transform: scale(1.1);
            box-shadow: 0 1px 4px rgba(103, 194, 58, 0.2);
          }
          
          &.has-events {
            background: linear-gradient(135deg, rgba(64, 158, 255, 0.1) 0%, rgba(64, 158, 255, 0.05) 100%);
            border-color: rgba(64, 158, 255, 0.3);
            
            .add-icon {
              color: #409eff;
            }
            
            &:hover {
              background: linear-gradient(135deg, rgba(64, 158, 255, 0.2) 0%, rgba(64, 158, 255, 0.1) 100%);
              border-color: rgba(64, 158, 255, 0.5);
              box-shadow: 0 2px 8px rgba(64, 158, 255, 0.3);
              
              .add-icon {
                color: #409eff;
              }
            }
          }
          
          .add-icon {
            font-size: 10px;
            color: #67c23a;
            font-weight: 600;
            line-height: 1;
            transition: all 0.3s ease;
            position: relative;
            z-index: 1;
          }
        }
        
        .events-container {
          position: absolute;
          bottom: 2px;
          left: 2px;
          right: 2px;
          top: 24px;
          display: flex;
          flex-direction: column;
          gap: 1px;
          z-index: 1;
          
          .event-display {
            background: rgba(255, 255, 255, 0.95);
            border-radius: 2px;
            padding: 1px 3px;
            border: 1px solid rgba(0, 0, 0, 0.1);
            cursor: pointer;
            transition: all 0.3s ease;
            
            &:hover {
              transform: scale(1.05);
              box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
            }
          
            .event-text {
              font-size: 7px;
              font-weight: 600;
              color: #303133;
              line-height: 1.1;
              text-align: center;
              white-space: nowrap;
              overflow: hidden;
              text-overflow: ellipsis;
            }
            
            &.completed {
              background: rgba(144, 147, 153, 0.1) !important;
              border-color: rgba(144, 147, 153, 0.3) !important;
              .event-text {
                color: #909399 !important;
              }
            }
            
            &.overdue {
              background: rgba(230, 162, 60, 0.1) !important;
              border-color: rgba(230, 162, 60, 0.3) !important;
              .event-text {
                color: #e6a23c !important;
              }
            }
            
            &.today-task {
              background: rgba(245, 108, 108, 0.1) !important;
              border-color: rgba(245, 108, 108, 0.3) !important;
              .event-text {
                color: #f56c6c !important;
              }
            }
            
            &.future {
              background: rgba(103, 194, 58, 0.1) !important;
              border-color: rgba(103, 194, 58, 0.3) !important;
              .event-text {
                color: #67c23a !important;
              }
            }
          }
          
          .more-events {
            background: rgba(64, 158, 255, 0.1);
            border-radius: 2px;
            padding: 1px 3px;
            border: 1px solid rgba(64, 158, 255, 0.3);
            cursor: pointer;
            transition: all 0.3s ease;
            
            &:hover {
              background: rgba(64, 158, 255, 0.2);
              transform: scale(1.05);
            }
            
            .more-text {
              font-size: 7px;
              font-weight: 600;
            color: #409eff;
              line-height: 1.1;
            text-align: center;
            }
          }
        }
        
        &.past {
          color: #c0c4cc;
          font-weight: 400;
        }
        
        &.other-month {
          color: #c0c4cc;
          background: #fafafa;
          .day-number {
            opacity: 0.6;
          }
        }
        
        .day-number {
          font-weight: 500;
          position: absolute;
          top: 4px;
          left: 6px;
          z-index: 1;
        }
      }
    }
    
    .calendar-legend {
      display: flex;
      justify-content: center;
      gap: 16px;
      margin-top: 16px;
      padding-top: 16px;
      border-top: 1px solid #e8e8e8;
      
      .legend-item {
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: 12px;
        color: #606266;
        
        .legend-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          
          &.completed {
            background: #909399;
          }
          
          &.overdue {
            background: #e6a23c;
          }
          
          &.today-task {
            background: #f56c6c;
          }
          
          &.future {
            background: #67c23a;
          }
        }
      }
    }
    
    /* 本月事项总结 */
    .month-summary {
      margin-top: 24px;
      padding: 16px;
      background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
      border-radius: 12px;
      border: 1px solid #e8e8e8;
      box-shadow: 0 2px 12px rgba(0, 0, 0, 0.05);
      
      .summary-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
        cursor: pointer;
        padding-bottom: 12px;
        border-bottom: 1px solid #e8e8e8;
      margin-bottom: 16px;
        transition: all 0.3s ease;
        
        &:hover {
          background: rgba(64, 158, 255, 0.05);
          border-radius: 8px;
          padding: 8px 12px;
          margin: -8px -12px 8px -12px;
          
          .summary-title {
            color: #409eff;
          }
          
          .toggle-icon {
            color: #409eff;
          }
        }

        .summary-title {
          font-size: 16px;
          font-weight: 600;
          color: #303133;
        margin: 0;
        }

        .toggle-icon {
          transition: transform 0.3s ease;
          color: #909399;

          &.is-expanded {
            transform: rotate(180deg);
          }
        }
      }
      
      .summary-sections {
        display: flex;
        flex-direction: column;
        gap: 16px;
        transition: all 0.3s ease;
      }

      .summary-section {
        background: white;
        border-radius: 8px;
        border: 1px solid #e8e8e8;
        padding: 16px;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
        
        &.completed {
          border-left: 4px solid #909399;
          
          .section-header {
            .el-icon {
              color: #909399;
            }
          }
        }
        
        &.overdue {
          border-left: 4px solid #e6a23c;
          
          .section-header {
            .el-icon {
              color: #e6a23c;
            }
          }
        }
        
        &.future {
          border-left: 4px solid #67c23a;
          
          .section-header {
            .el-icon {
              color: #67c23a;
            }
          }
        }

        .section-header {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 12px;
          padding-bottom: 8px;
          border-bottom: 1px solid #e8e8e8;
          cursor: pointer;
          transition: all 0.3s ease;
          
          &:hover {
            background: rgba(64, 158, 255, 0.05);
            border-radius: 6px;
            padding: 6px 8px;
            margin: -6px -8px 6px -8px;
          }

          .el-icon {
        font-size: 16px;
          }

          .section-title {
            font-size: 14px;
        font-weight: 600;
        color: #303133;
            flex: 1;
          }
          
          .toggle-icon {
            transition: transform 0.3s ease;
            color: #909399;
            font-size: 12px;

            &.is-expanded {
              transform: rotate(180deg);
            }
          }
        }

        .section-content {
          .empty-state {
            text-align: center;
            color: #909399;
            font-size: 14px;
            padding: 20px 0;
          }

          .event-list {
            display: flex;
            flex-direction: column;
            gap: 8px;
          }

          .event-item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 8px 0;
            border-bottom: 1px dashed #e8e8e8;

            &:last-child {
              border-bottom: none;
            }

            .event-info {
              display: flex;
              flex-direction: row;
              justify-content: space-between;
              align-items: center;
              gap: 12px;
              flex: 1;

              .event-title {
                font-size: 13px;
                font-weight: 500;
                color: #303133;
                white-space: nowrap;
                overflow: hidden;
                text-overflow: ellipsis;
                flex: 1;
              }

              .event-date {
                font-size: 11px;
                color: #909399;
                flex-shrink: 0;
                min-width: 60px;
                text-align: right;
              }
            }
          }
        }
      }
    }
  }
    
  .resources-section {
    .resources-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 20px;
      padding: 16px 20px;
      background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
      border-radius: 12px;
      border: 1px solid #e8e8e8;
      box-shadow: 0 2px 12px rgba(0, 0, 0, 0.05);
      
      .header-info {
        display: flex;
        align-items: baseline;
        gap: 12px;
        
        .section-title {
          margin: 0;
          font-size: 18px;
          font-weight: 700;
          color: #303133;
          background: linear-gradient(135deg, #409eff 0%, #67c23a 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
      }
      
      .resources-count {
        color: #409eff;
          font-weight: 600;
          background: rgba(64, 158, 255, 0.1);
          padding: 4px 8px;
          border-radius: 12px;
          border: 1px solid rgba(64, 158, 255, 0.2);
        }
      }
    }
    
    .resources-categories {
      display: flex;
      flex-direction: column;
      gap: 24px;
      margin-bottom: 20px;
      
      .resource-category {
        .category-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 16px;
          padding: 16px 20px;
          background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
          border-radius: 12px;
          border: 1px solid #e8e8e8;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
          cursor: pointer;
          transition: all 0.3s ease;
          min-height: 60px;
          
          &:hover {
            background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
            transform: translateY(-1px);
          }
          
        .category-title {
            margin: 0;
            font-size: 18px;
            font-weight: 600;
            color: #303133;
            flex: 1;
          }
          
          .category-count {
            font-size: 13px;
            color: #909399;
            background: #e9ecef;
            padding: 4px 10px;
            border-radius: 12px;
          font-weight: 500;
            min-width: 50px;
            text-align: center;
          }
          
          .toggle-icon {
            transition: transform 0.3s ease;
            color: #909399;
            font-size: 16px;

            &.is-expanded {
              transform: rotate(180deg);
            }
          }
        }
        
        .resource-cards {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 12px;
        }
        
        .resource-card {
          border-radius: 8px;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          border: 1px solid #e8e8e8;
          overflow: hidden;
          
          &:hover {
            box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
            transform: translateY(-2px);
            border-color: #409eff;
          }
          
          .resource-content {
            padding: 1px;
            
            .resource-badge {
              display: inline-block;
              padding: 2px 5px;
              border-radius: 6px;
              font-size: 9px;
              font-weight: 600;
              margin-bottom: 6px;
              text-transform: uppercase;
              letter-spacing: 0.5px;
              
              &.competition {
                background: rgba(230, 162, 60, 0.1);
                color: #e6a23c;
                border: 1px solid rgba(230, 162, 60, 0.2);
              }
              
              &.course {
                background: rgba(64, 158, 255, 0.1);
                color: #409eff;
                border: 1px solid rgba(64, 158, 255, 0.2);
              }
              
              &.internship {
                background: rgba(103, 194, 58, 0.1);
                color: #67c23a;
                border: 1px solid rgba(103, 194, 58, 0.2);
              }
            }
            
            .resource-title {
              margin: 0 0 4px 0;
              font-size: 13px;
              font-weight: 600;
              color: #303133;
              line-height: 1.2;
            }
            
            .resource-desc {
              margin: 0 0 6px 0;
              font-size: 11px;
              color: #606266;
              line-height: 1.3;
            }
            
            .resource-tags {
              display: flex;
              flex-wrap: wrap;
              gap: 3px;
              margin-bottom: 8px;
          }
          
            .resource-footer {
            display: flex;
            justify-content: space-between;
              align-items: center;
              
              .match-info {
                display: flex;
                flex-direction: column;
                gap: 3px;
                flex: 1;
              
              .match-rate {
                color: #67c23a;
                  font-weight: 600;
                font-size: 11px;
                }
                
                .el-progress {
                  width: 50px;
                }
              }
            }
          }
        }
      }
                }
              }
            }
            
/* 就业案例样式 */
.employment-cases-section {
  .cases-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 24px;
    padding: 20px;
    background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
    border-radius: 12px;
    border: 1px solid #e8e8e8;
    box-shadow: 0 2px 12px rgba(0, 0, 0, 0.05);
    
    .header-info {
      flex: 1;
      
  .matching-description {
        display: flex;
        align-items: center;
        gap: 8px;
        margin-bottom: 12px;
    font-size: 14px;
        color: #606266;
        
        .el-icon {
          color: #67c23a;
        }
      }
      
      .match-stats {
        display: flex;
        gap: 24px;
        
        .stat-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          
          .stat-number {
            font-size: 24px;
            font-weight: 700;
            color: #409eff;
            background: linear-gradient(135deg, #409eff 0%, #67c23a 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
          }
          
          .stat-label {
            font-size: 12px;
            color: #909399;
            font-weight: 500;
          }
        }
      }
    }
    
    .header-actions {
      flex-shrink: 0;
    }
  }
  
  .cases-container {
    position: relative;
    
    .cases-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 20px;
      margin-bottom: 24px;
      
      @media (max-width: 1200px) {
        grid-template-columns: repeat(2, 1fr);
      }
      
            @media (max-width: 768px) {
        grid-template-columns: 1fr;
      }
    }
    
    .cases-pagination {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 20px;
      margin-top: 20px;
      padding: 16px;
      background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
      border-radius: 12px;
      border: 1px solid #e8e8e8;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
      
      .pagination-info {
        .page-text {
          font-size: 14px;
          color: #606266;
          font-weight: 500;
        }
      }
      
      .pagination-buttons {
        display: flex;
        gap: 12px;
        
        .pagination-btn {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: none;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          overflow: hidden;
          
          &::before {
            content: '';
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent);
            transition: left 0.5s ease;
          }
          
          &:hover:not(.disabled) {
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(64, 158, 255, 0.3);
            
            &::before {
              left: 100%;
            }
          }
          
          &:active:not(.disabled) {
            transform: translateY(0);
            box-shadow: 0 2px 6px rgba(64, 158, 255, 0.2);
          }
          
          &.prev-btn {
            background: #e8f4fc;
            color: #409eff;
            border: 1px solid #b3d8ff;
            
            &:hover:not(.disabled) {
              background: #409eff;
              color: white;
              border-color: #409eff;
            }
            
            &.disabled {
              background: #f5f7fa;
              color: #c0c4cc;
              border-color: #e4e7ed;
              cursor: not-allowed;
            }
          }
          
          &.next-btn {
            background: #409eff;
            color: white;
            border: 1px solid #409eff;
            
            &:hover:not(.disabled) {
              background: #66b1ff;
              border-color: #66b1ff;
            }
            
            &.disabled {
              background: #f5f7fa;
              color: #c0c4cc;
              border-color: #e4e7ed;
              cursor: not-allowed;
            }
          }
          
          .el-icon {
            font-size: 16px;
            font-weight: 600;
          }
        }
      }
    }
  }
  
  .case-card {
    border-radius: 12px;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    border: 1px solid #e8e8e8;
    overflow: hidden;
    cursor: pointer;
    
    &:hover {
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
      transform: translateY(-4px);
      border-color: #409eff;
    }
    
    .case-content {
      padding: 20px;
      
      .case-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        margin-bottom: 16px;
        
        .case-avatar {
          display: flex;
          align-items: center;
          gap: 12px;
          
          .avatar-circle {
            width: 48px;
            height: 48px;
            border-radius: 50%;
            background: linear-gradient(135deg, #409eff 0%, #67c23a 100%);
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 4px 12px rgba(64, 158, 255, 0.3);
            
            .el-icon {
              color: white;
              font-size: 20px;
            }
          }
          
          .case-info {
            display: flex;
            flex-direction: column;
            gap: 4px;
            
            .case-title {
              margin: 0;
              font-size: 16px;
              font-weight: 600;
              color: #303133;
            }
            
            .case-subtitle {
              font-size: 12px;
              color: #909399;
              font-weight: 500;
            }
          }
        }
        
        .score-badge {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 2px;
          padding: 8px 12px;
          background: linear-gradient(135deg, #67c23a 0%, #85ce61 100%);
          border-radius: 20px;
          color: white;
          box-shadow: 0 2px 8px rgba(103, 194, 58, 0.3);
          
          .score-number {
            font-size: 18px;
            font-weight: 700;
            line-height: 1;
          }
          
          .score-label {
            font-size: 10px;
            font-weight: 500;
            opacity: 0.9;
          }
        }
      }
      
      .case-details {
        margin-bottom: 16px;
        
        .detail-item {
          display: flex;
          align-items: center;
          margin-bottom: 8px;
          
          &:last-child {
            margin-bottom: 0;
          }
          
          .detail-label {
            color: #606266;
            font-size: 13px;
            min-width: 70px;
            font-weight: 500;
          }
          
          .detail-value {
            color: #303133;
            font-size: 13px;
            flex: 1;
            font-weight: 500;
            
            &.company {
              color: #409eff;
              font-weight: 600;
            }
            
            &.position {
              color: #67c23a;
              font-weight: 600;
            }
          }
        }
      }
      
      .six-powers-match {
        margin-bottom: 16px;
        
        .powers-title {
          font-size: 14px;
          font-weight: 600;
          color: #303133;
          margin-bottom: 12px;
          padding-bottom: 8px;
          border-bottom: 1px solid #e8e8e8;
        }
        
        .powers-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
          
          .power-item {
            display: flex;
            flex-direction: column;
            gap: 6px;
            
            .power-name {
              font-size: 12px;
              color: #606266;
              font-weight: 500;
            }
            
            .power-score {
              display: flex;
              align-items: center;
              gap: 8px;
              
              .el-progress {
                flex: 1;
              }
              
              .score-text {
                font-size: 12px;
                font-weight: 600;
                min-width: 30px;
                text-align: right;
                
                &.excellent {
                  color: #67c23a;
                }
                
                &.good {
                  color: #409eff;
                }
                
                &.average {
                  color: #e6a23c;
                }
                
                &.poor {
                  color: #f56c6c;
                }
              }
            }
          }
        }
      }
      
      .case-actions {
        display: flex;
        justify-content: flex-end;
        
        .detail-btn {
          border-radius: 8px;
          font-weight: 500;
        }
      }
    }
  }
  

}

.view-all-btn {
  width: 100%;
  margin-top: 20px;
  height: 44px;
  border-radius: 8px;
  font-weight: 600;
  transition: all 0.3s ease;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 16px rgba(64, 158, 255, 0.3);
  }
}

/* 事件详情对话框样式 */
.event-detail-form {
  .el-form-item {
    margin-bottom: 20px;
  }
}

/* 当日事件列表样式 */
.day-events-list {
  max-height: 400px;
  overflow-y: auto;
  
  .day-event-item {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px;
    margin-bottom: 8px;
    border-radius: 8px;
    border: 1px solid #e8e8e8;
    background: #f8f9fa;
    cursor: pointer;
    transition: all 0.3s ease;
    
    &:hover {
      background: #e8f4fc;
      border-color: #409eff;
      transform: translateY(-1px);
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
    }
    
    &.completed {
      border-left: 4px solid #909399;
      background: rgba(144, 147, 153, 0.05);
    }
    
    &.overdue {
      border-left: 4px solid #e6a23c;
      background: rgba(230, 162, 60, 0.05);
    }
    
    &.today-task {
      border-left: 4px solid #f56c6c;
      background: rgba(245, 108, 108, 0.05);
    }
    
    &.future {
      border-left: 4px solid #67c23a;
      background: rgba(103, 194, 58, 0.05);
    }
    
    .event-info {
      flex: 1;
      
      .event-title {
        font-size: 14px;
        font-weight: 600;
        color: #303133;
        margin-bottom: 4px;
      }
      
      .event-meta {
        display: flex;
        gap: 12px;
        font-size: 12px;
        
        .event-type {
          color: #409eff;
          background: rgba(64, 158, 255, 0.1);
          padding: 2px 6px;
          border-radius: 4px;
        }
        
        .event-priority {
          color: #e6a23c;
          background: rgba(230, 162, 60, 0.1);
          padding: 2px 6px;
          border-radius: 4px;
        }
        
        .event-status {
          padding: 2px 6px;
          border-radius: 4px;
          font-weight: 500;
          
          &.completed {
            color: #67c23a;
            background: rgba(103, 194, 58, 0.1);
          }
          
          &.pending {
            color: #f56c6c;
            background: rgba(245, 108, 108, 0.1);
          }
        }
      }
    }
    
    .edit-icon {
      color: #909399;
      font-size: 16px;
      transition: color 0.3s ease;
    }
    
    &:hover .edit-icon {
      color: #409eff;
    }
  }
}

/* 资源事件详情对话框样式 */
.resource-event-detail-form {
  .el-form-item {
    margin-bottom: 20px;
  }
}

/* 就业案例详情对话框样式 */
.case-detail-content {
  .case-basic-info {
    margin-bottom: 24px;
    padding: 20px;
    background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
    border-radius: 12px;
    border: 1px solid #e8e8e8;
    
    .student-avatar {
      display: flex;
      align-items: center;
      gap: 16px;
      
      .avatar-circle {
        width: 64px;
        height: 64px;
        border-radius: 50%;
        background: linear-gradient(135deg, #409eff 0%, #67c23a 100%);
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 4px 12px rgba(64, 158, 255, 0.3);
        
        .el-icon {
          color: white;
          font-size: 24px;
        }
      }
      
      .student-info {
        flex: 1;
        
        .student-name {
          margin: 0 0 8px 0;
          font-size: 20px;
          font-weight: 600;
          color: #303133;
        }
        
        .student-subtitle {
          margin: 0 0 12px 0;
          font-size: 14px;
          color: #606266;
          line-height: 1.4;
        }
        
        .overall-score-display {
          display: flex;
          align-items: center;
          gap: 8px;
          
          .score-number {
            font-size: 24px;
            font-weight: 700;
            color: #67c23a;
          }
          
          .score-label {
            font-size: 14px;
            color: #909399;
            font-weight: 500;
          }
        }
      }
    }
  }
  
  .six-powers-detail {
    margin-bottom: 24px;
    
    .detail-title {
      margin: 0 0 16px 0;
      font-size: 16px;
      font-weight: 600;
      color: #303133;
      padding-bottom: 8px;
      border-bottom: 2px solid #409eff;
    }
    
    .powers-diagnosis-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 16px;
      
      @media (max-width: 768px) {
        grid-template-columns: 1fr;
      }
      
      .power-diagnosis-card {
        background: white;
        border-radius: 8px;
        padding: 16px;
        border: 1px solid #e9ecef;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
        transition: box-shadow 0.3s ease;
        
        &:hover {
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
        }
        
        .power-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 12px;
          padding-bottom: 8px;
          border-bottom: 1px solid #e8e8e8;
          
          .power-title {
            margin: 0;
            font-size: 16px;
            font-weight: 600;
            color: #303133;
          }
          
          .power-score-display {
            display: flex;
            align-items: center;
            gap: 8px;
            
            .score-value {
              font-size: 14px;
              font-weight: 600;
              color: #409eff;
              min-width: 50px;
              text-align: right;
            }
            
            .score-bar {
              width: 60px;
              height: 8px;
              background: #f0f0f0;
              border-radius: 4px;
              overflow: hidden;
              
              .score-progress {
                height: 100%;
                border-radius: 4px;
                transition: width 0.3s ease;
              }
            }
          }
        }
        
        .power-metrics {
          .metric-item {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 8px;
            padding: 4px 0;
            
            &:last-child {
              margin-bottom: 0;
            }
            
            .metric-name {
              font-size: 13px;
              color: #606266;
              flex-shrink: 0;
              margin-right: 12px;
            }
            
            .metric-value {
              font-size: 13px;
              color: #303133;
              font-weight: 500;
              text-align: right;
            }
          }
        }
      }
    }
  }
  
  .employment-info {
    .detail-title {
      margin: 0 0 16px 0;
      font-size: 16px;
      font-weight: 600;
      color: #303133;
      padding-bottom: 8px;
      border-bottom: 2px solid #409eff;
    }
    
    .employment-details {
      background: white;
      border-radius: 8px;
      padding: 16px;
      border: 1px solid #e9ecef;
      
      .detail-row {
        display: flex;
        align-items: center;
        margin-bottom: 12px;
        
        &:last-child {
          margin-bottom: 0;
        }
        
        .detail-label {
          font-size: 14px;
          color: #606266;
          font-weight: 500;
          min-width: 80px;
          margin-right: 12px;
        }
        
        .detail-value {
          font-size: 14px;
          color: #303133;
          font-weight: 500;
          flex: 1;
        }
      }
    }
  }
}
</style>
