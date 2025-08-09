# 日历数据生成逻辑说明

## 概述

新的日历数据生成逻辑会生成四个月的事件数据，包括上一个月、本月、下一个月和下下月，提供更真实和全面的日历体验。

## 数据生成规则

### 时间范围
- **上一个月**：当前月份的前一个月
- **本月**：当前月份
- **下一个月**：当前月份的后一个月
- **下下月**：当前月份的后两个月

### 事件数量
- 每个月生成 **5-15个事件**
- 每天最多 **3个事件**
- 事件分布更加均匀和真实

### 完成状态智能设置
根据事件的时间分布，智能设置完成状态：

1. **上个月事件**
   - 完成概率：80%
   - 逻辑：过去的事件大部分应该已完成

2. **本月事件**
   - 完成概率：30%
   - 逻辑：当前月份的事件部分已完成，部分进行中

3. **未来月份事件**
   - 完成概率：0%
   - 逻辑：未来的事件都未开始

### 事件类型
支持多种事件类型，包括：
- `academic` - 学术相关
- `conference` - 会议
- `internship` - 实习
- `deadline` - 截止日期
- `meeting` - 团队会议
- `review` - 代码审查
- `documentation` - 文档更新
- `testing` - 测试

### 事件标题
新增了更多真实的事件标题：
- 项目评审、技术分享会
- 代码提交、文档编写
- 测试执行、需求分析
- 设计评审、代码合并
- 部署上线、性能测试
- 安全扫描、用户验收
- 项目总结、经验分享
- 技术培训等

## 数据结构

每个事件包含以下字段：
```javascript
{
  title: "事件标题",
  type: "事件类型",
  priority: "优先级", // low, medium, high, critical
  description: "事件描述",
  completed: true/false // 完成状态
}
```

## 使用示例

### 生成数据
```javascript
import { generateDevelopmentData } from './src/mock/development.js'

const data = generateDevelopmentData()
const calendarEvents = data.calendarEvents
```

### 获取特定月份的事件
```javascript
// 获取当前月份的事件
const currentMonth = new Date().getMonth()
const currentYear = new Date().getFullYear()

const currentMonthEvents = Object.entries(calendarEvents).filter(([dateKey]) => {
  const [year, month] = dateKey.split('-').slice(0, 2)
  return parseInt(year) === currentYear && parseInt(month) - 1 === currentMonth
})
```

### 统计完成情况
```javascript
const completedEvents = Object.values(calendarEvents).filter(event => event.completed)
const pendingEvents = Object.values(calendarEvents).filter(event => !event.completed)

console.log(`已完成: ${completedEvents.length}`)
console.log(`未完成: ${pendingEvents.length}`)
```

## 优势

1. **时间连续性**：覆盖四个月的时间范围，提供连续的日历体验
2. **智能状态**：根据时间自动设置合理的完成状态
3. **数据丰富**：更多的事件类型和标题，更真实的数据
4. **分布均匀**：事件在时间上分布更加均匀
5. **可扩展性**：易于添加新的事件类型和规则

## 测试

可以使用提供的测试文件验证数据生成：
```bash
node test-calendar.js
```

测试会显示：
- 事件总数
- 按月份分布
- 完成状态统计
- 示例事件

## 注意事项

1. 数据是随机生成的，每次刷新会有所不同
2. 事件数量在合理范围内波动
3. 完成状态符合时间逻辑
4. 支持多事件同一天的情况 