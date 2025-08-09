<template>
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
          <div class="summary-header">
            <h5 class="summary-title">本月事项总结</h5>
          </div>
          <div class="summary-sections">
            <!-- 未完成事项 -->
            <div class="summary-section overdue">
              <div class="section-header">
                <el-icon><Warning /></el-icon>
                <span class="section-title">未完成事项 ({{ overdueCount }})</span>
              </div>
              <div class="section-content">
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
              <div class="section-header">
                <el-icon><CircleCheck /></el-icon>
                <span class="section-title">已完成事项 ({{ completedCount }})</span>
              </div>
              <div class="section-content">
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
              <div class="section-header">
                <el-icon><Calendar /></el-icon>
                <span class="section-title">待完成事项 ({{ futureCount }})</span>
              </div>
              <div class="section-content">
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
      <el-card class="resources-card" shadow="hover">
        <template #header>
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
        </template>
        
        <div class="resources-content">
          <div class="resources-grid">
            <el-card v-for="resource in getCurrentPageResources()" :key="resource.id" 
                     class="resource-card" 
                     :class="`${resource.type}-card`"
                     shadow="hover">
              <div class="resource-content">
                <div class="resource-badge" :class="resource.type">{{ getResourceTypeLabel(resource.type) }}</div>
                <h6 class="resource-title">{{ resource.title }}</h6>
                <p class="resource-desc">{{ resource.description }}</p>
                <div class="resource-tags">
                  <el-tag v-for="tag in resource.tags" :key="tag" size="small" :type="getTagType(resource.type)">
                    {{ tag }}
                  </el-tag>
                </div>
                <div class="resource-footer">
                  <el-button text size="small" @click="viewResourceDetail(resource)" class="detail-btn">
                    <el-icon><View /></el-icon>
                    查看详情
                  </el-button>
                  <el-button type="success" size="small" @click="addResourceToCalendar(resource)">
                    <el-icon><Plus /></el-icon>
                    添加到日历
                  </el-button>
                </div>
              </div>
            </el-card>
          </div>
          
          <!-- 分页控件 -->
          <div class="resources-pagination" v-if="getAllResources().length > 0">
            <div class="pagination-controls">
              <el-button 
                size="small" 
                :disabled="currentPage === 1"
                @click="goToPreviousPage"
                title="上一页"
              >
                <el-icon><ArrowLeft /></el-icon>
                上一页
              </el-button>
              <div class="page-numbers">
                <el-button 
                  v-for="page in getVisiblePageNumbers()" 
                  :key="page"
                  size="small"
                  :class="{ 'is-active': page === currentPage }"
                  @click="goToPage(page)"
                  :disabled="page === '...'"
                >
                  {{ page }}
                </el-button>
              </div>
              <el-button 
                size="small" 
                :disabled="currentPage === totalPages"
                @click="goToNextPage"
                title="下一页"
              >
                下一页
                <el-icon><ArrowRight /></el-icon>
              </el-button>
            </div>
            <div class="pagination-info">
              <span>第 {{ currentPage }} 页，共 {{ totalPages }} 页</span>
            </div>
          </div>
        </div>
      </el-card>
    </div>
  </el-card>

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
</template> 

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { ArrowDown, Calendar, CircleCheck, ArrowRight, Warning, ArrowLeft, Refresh, Plus, Edit, View } from '@element-plus/icons-vue'
import { ElMessage } from 'element-plus'
import { 
  getCalendarEvents, 
  getResourcesData, 
  saveCalendarEvent,
  updateCalendarEvent,
  deleteCalendarEvent
} from '@/api/development'

// 定义props
const props = defineProps({
  loading: {
    type: Boolean,
    default: false
  },
  refreshTrigger: {
    type: Number,
    default: 0
  }
})

// 定义emits
const emit = defineEmits(['event-saved', 'event-deleted', 'resource-added'])

// 日历相关数据
const currentDate = ref(new Date())
const selectedDate = ref(new Date())

// 页面数据
const calendarEvents = ref({})
const resourcesData = ref({
  competition: [],
  course: [],
  internship: []
})

// 分页相关数据
const currentPage = ref(1)
const pageSize = 4 // 每页显示4个资源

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
  
  return events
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

// 跳转到今天
const goToToday = () => {
  currentDate.value = new Date()
}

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
  
  return '';
}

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
        emit('event-saved', response.data.data)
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
        emit('event-saved', response.data.data)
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
      emit('event-deleted', currentEvent.value)
    }
    eventDetailVisible.value = false
    return
  }
  
  try {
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
      emit('event-deleted', currentEvent.value)
    }
    
  } catch (error) {
    console.error('删除事件失败:', error)
    ElMessage.error('删除事件失败')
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

// 获取资源总数
const getTotalResourcesCount = () => {
  return resourcesData.value.competition.length + resourcesData.value.course.length + resourcesData.value.internship.length
}

// 获取所有资源
const getAllResources = () => {
  const allResources = []
  
  // 合并所有类别的资源
  Object.keys(resourcesData.value).forEach(category => {
    resourcesData.value[category].forEach(resource => {
      allResources.push({
        ...resource,
        type: category // 添加类型标识
      })
    })
  })
  
  // 按匹配度排序
  return allResources.sort((a, b) => b.matchRate - a.matchRate)
}

// 获取资源类型标签
const getResourceTypeLabel = (type) => {
  switch (type) {
    case 'competition':
      return '竞赛'
    case 'course':
      return '课程'
    case 'internship':
      return '实习'
    default:
      return type
  }
}

// 获取标签类型
const getTagType = (type) => {
  switch (type) {
    case 'competition':
      return 'warning'
    case 'course':
      return 'primary'
    case 'internship':
      return 'danger'
    default:
      return 'info'
  }
}

// 分页相关计算属性
const totalPages = computed(() => {
  const total = getAllResources().length
  return Math.ceil(total / pageSize)
})

// 获取当前页的资源
const getCurrentPageResources = () => {
  const allResources = getAllResources()
  const startIndex = (currentPage.value - 1) * pageSize
  const endIndex = startIndex + pageSize
  return allResources.slice(startIndex, endIndex)
}

// 获取可见的页码
const getVisiblePageNumbers = () => {
  const pages = []
  const total = totalPages.value
  const current = currentPage.value
  
  if (total <= 7) {
    // 如果总页数少于等于7页，显示所有页码
    for (let i = 1; i <= total; i++) {
      pages.push(i)
    }
  } else {
    // 如果总页数大于7页，显示部分页码
    if (current <= 4) {
      // 当前页在前4页
      for (let i = 1; i <= 5; i++) {
        pages.push(i)
      }
      pages.push('...')
      pages.push(total)
    } else if (current >= total - 3) {
      // 当前页在后4页
      pages.push(1)
      pages.push('...')
      for (let i = total - 4; i <= total; i++) {
        pages.push(i)
      }
    } else {
      // 当前页在中间
      pages.push(1)
      pages.push('...')
      for (let i = current - 1; i <= current + 1; i++) {
        pages.push(i)
      }
      pages.push('...')
      pages.push(total)
    }
  }
  
  return pages
}

// 分页导航方法
const goToPage = (page) => {
  if (page !== '...' && page >= 1 && page <= totalPages.value) {
    currentPage.value = page
  }
}

const goToPreviousPage = () => {
  if (currentPage.value > 1) {
    currentPage.value--
  }
}

const goToNextPage = () => {
  if (currentPage.value < totalPages.value) {
    currentPage.value++
  }
}

// 刷新推荐
const refreshRecommendations = async () => {
  try {
    await loadResourcesData()
    currentPage.value = 1 // 重置到第一页
    ElMessage.success('资源推荐已刷新')
  } catch (error) {
    ElMessage.error('刷新资源推荐失败')
  }
}

const viewResourceDetail = (resource) => {
  // 从资源数据中获取详情URL
  if (resource.detailUrl) {
    window.open(resource.detailUrl, '_blank')
  } else {
    ElMessage.warning('该资源暂无详情页面')
  }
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
    emit('resource-added', resourceEventForm.value.dates.length)
    
  } catch (error) {
    console.error('保存资源事件失败:', error)
    ElMessage.error('保存资源事件失败')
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

// 加载状态
const loading = ref(false)

// 加载日历事件数据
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

// 加载资源数据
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

// 组件挂载时加载数据
onMounted(() => {
  loadCalendarEvents()
  loadResourcesData()
  
  // 添加一些测试事件数据
  const today = new Date()
  const tomorrow = new Date(today.getTime() + 24 * 60 * 60 * 1000)
  const yesterday = new Date(today.getTime() - 24 * 60 * 60 * 1000)
  
  // 格式化日期
  const formatDateForKey = (date) => {
    const year = date.getFullYear()
    const month = (date.getMonth() + 1).toString().padStart(2, '0')
    const day = date.getDate().toString().padStart(2, '0')
    return `${year}-${month}-${day}`
  }
  
  // 添加测试事件
  calendarEvents.value = {
    [`${formatDateForKey(yesterday)}-1`]: {
      id: 1,
      title: '昨天的未完成事项',
      type: 'deadline',
      priority: 'high',
      description: '这是一个测试的未完成事项',
      completed: false,
      date: yesterday
    },
    [`${formatDateForKey(today)}-1`]: {
      id: 2,
      title: '今天的已完成事项',
      type: 'meeting',
      priority: 'medium',
      description: '这是一个测试的已完成事项',
      completed: true,
      date: today
    },
    [`${formatDateForKey(tomorrow)}-1`]: {
      id: 3,
      title: '明天的待完成事项',
      type: 'academic',
      priority: 'low',
      description: '这是一个测试的待完成事项',
      completed: false,
      date: tomorrow
    }
  }
})

// 监听refreshTrigger变化，触发数据重新加载
watch(() => props.refreshTrigger, (newVal, oldVal) => {
  if (newVal > oldVal) {
    loadCalendarEvents()
    loadResourcesData()
  }
})
</script> 

<style lang="scss" scoped>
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
      width: calc(200% + 24px);
      margin-left: -6px;
      margin-right: -18px;
      
      .summary-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding-bottom: 12px;
        border-bottom: 1px solid #e8e8e8;
        margin-bottom: 16px;

        .summary-title {
          font-size: 16px;
          font-weight: 600;
          color: #303133;
          margin: 0;
        }


      }
      
      .summary-sections {
        display: flex;
        flex-direction: row;
        gap: 16px;
        transition: all 0.3s ease;
      }

      .summary-section {
        background: white;
        border-radius: 8px;
        border: 1px solid #e8e8e8;
        padding: 16px;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
        flex: 1;
        height: 400px;
        display: flex;
        flex-direction: column;
        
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

          .el-icon {
            font-size: 16px;
          }

          .section-title {
            font-size: 14px;
            font-weight: 600;
            color: #303133;
            flex: 1;
          }
          

        }

        .section-content {
          display: block;
          flex: 1;
          overflow-y: auto;
          max-height: calc(100% - 50px);
          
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
          
          /* 自定义滚动条样式 */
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
            
            &:hover {
              background: #a8a8a8;
            }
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
    
  .resources-card {
    height: 635px;
    display: flex;
    flex-direction: column;
    
    .resources-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0;
      background: transparent;
      border: none;
      box-shadow: none;
      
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
    
    .resources-content {
      padding: 0;
      display: flex;
      flex-direction: column;
      height: 100%;
      min-height: 0;
    }
    
    .resources-grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 12px;
      margin-bottom: 0;
      justify-content: start;
      flex: 1;
      min-height: 450px;
      
      .resource-card {
        border-radius: 8px;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        border: 1px solid #e8e8e8;
        overflow: hidden;
        height: 200px; /* 固定卡片高度 */
        display: flex;
        flex-direction: column;
        
        &:hover {
          box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
          transform: translateY(-2px);
          border-color: #409eff;
        }
        
        &.competition-card {
          border-left: 4px solid #e6a23c;
        }
        
        &.course-card {
          border-left: 4px solid #409eff;
        }
        
        &.internship-card {
          border-left: 4px solid #67c23a;
        }
        
        .resource-content {
          padding: 12px;
          height: 100%;
          display: flex;
          flex-direction: column;
          
          .resource-badge {
            display: inline-block;
            padding: 3px 6px;
            border-radius: 6px;
            font-size: 10px;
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
            margin: 0 0 6px 0;
            font-size: 14px;
            font-weight: 600;
            color: #303133;
            line-height: 1.3;
            flex-shrink: 0;
          }
          
          .resource-desc {
            margin: 0 0 8px 0;
            font-size: 12px;
            color: #606266;
            line-height: 1.4;
            display: -webkit-box;
            -webkit-line-clamp: 2;
            line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
            flex-shrink: 0;
            min-height: 34px; /* 固定最小高度：2行 × 1.4行高 × 12px字体 ≈ 34px */
          }
          
          .resource-tags {
            display: flex;
            flex-wrap: wrap;
            gap: 3px;
            margin-bottom: 8px;
            flex-shrink: 0;
          }
        
          .resource-footer {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-top: auto; /* 推到底部 */
            padding-top: 4px;
            gap: 8px;
            
            .detail-btn {
              background: linear-gradient(135deg, #409eff 0%, #67c23a 100%);
              -webkit-background-clip: text;
              -webkit-text-fill-color: transparent;
              background-clip: text;
              font-weight: 600;
              transition: all 0.3s ease;
              
              &:hover {
                transform: translateY(-1px);
                filter: brightness(1.1);
              }
              
              .el-icon {
                margin-right: 4px;
              }
            }
          }
        }
      }
    }
    
    .resources-pagination {
      margin-top: 8px;
      padding: 12px 16px;
      background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
      border-radius: 12px;
      border: 1px solid #e8e8e8;
      box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
      position: relative;
      overflow: hidden;
      
      &::before {
        content: '';
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        height: 3px;
        background: linear-gradient(90deg, #409eff 0%, #67c23a 50%, #e6a23c 100%);
      }
      
      .pagination-info {
        display: flex;
        justify-content: center;
        align-items: center;
        margin-top: 12px;
        font-size: 12px;
        color: #909399;
        
        span {
          font-weight: 400;
        }
      }
      
      .pagination-controls {
        display: flex;
        justify-content: center;
        align-items: center;
        gap: 16px;
        
        .page-numbers {
          display: flex;
          gap: 4px;
          
          .el-button {
            min-width: 32px;
            height: 32px;
            padding: 0;
            border-radius: 6px;
            font-weight: 500;
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            
            &:not(:disabled):hover {
              transform: translateY(-2px);
              box-shadow: 0 4px 12px rgba(64, 158, 255, 0.3);
            }
            
            &:disabled {
              color: #c0c4cc;
              cursor: not-allowed;
              opacity: 0.6;
            }
            
            &.is-active {
              background: linear-gradient(135deg, #409eff 0%, #67c23a 100%);
              border-color: transparent;
              color: white;
              box-shadow: 0 2px 8px rgba(64, 158, 255, 0.3);
            }
          }
        }
        
        .el-button {
          border-radius: 6px;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          font-weight: 500;
          padding: 6px 12px;
          
          &:hover:not(:disabled) {
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(64, 158, 255, 0.3);
            background: linear-gradient(135deg, #409eff 0%, #67c23a 100%);
            border-color: transparent;
            color: white;
          }
          
          &:disabled {
            opacity: 0.5;
            cursor: not-allowed;
            background: #f5f7fa;
            border-color: #e4e7ed;
            color: #c0c4cc;
          }
        }
      }
    }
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
</style> 