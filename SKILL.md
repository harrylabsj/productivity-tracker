---
name: productivity-tracker
description: |
  Personal productivity tracking and analysis skill. Records work and life activities via voice/text input, 
  tracks time, categorizes tasks, and generates daily logs with insights and suggestions for improvement.
  Use when user wants to track time, log activities, analyze productivity patterns, or get daily work/life summaries.
triggers:
  - 开始
  - 完成
  - 记录
  - 我今天做了什么
  -  productivity
  - 时间追踪
  - 工作日志
  - 效率分析
---

# Productivity Tracker

Track, categorize, and analyze your work and life activities to improve efficiency and maintain balance.

## Input Methods

### Voice/Text Input
- **Start Activity**: "开始 [活动名称]" / "start [activity]"
- **Complete Activity**: "完成 [活动名称]" / "complete [activity]"
- **Quick Log**: "记录 [活动] 花了 [时长]" / "log [activity] took [duration]"

### Natural Language Examples
```
"开始写代码"
"开始开会"
"完成邮件处理"
"记录健身 45分钟"
"今天做了什么"
"分析我本周的效率"
```

## Core Features

### 1. Activity Recording
- Real-time activity tracking with start/end timestamps
- Automatic duration calculation
- Support for interruptions and resumption
- Voice and text input support

### 2. Smart Categorization
Auto-categorize activities into:
- **Work**: coding, meetings, emails, planning
- **Learning**: reading, courses, research
- **Health**: exercise, meditation, sleep
- **Life**: cooking, cleaning, family time
- **Rest**: entertainment, social media, breaks

### 3. Time Analysis
- Daily/weekly/monthly time distribution
- Focus time vs. fragmented time analysis
- Peak productivity hours identification
- Work-life balance metrics

### 4. Daily Report Generation
```markdown
# 2026-03-19 工作日志

## 今日概览
- 总活动数: 12
- 专注时长: 6.5小时
- 休息时长: 2小时
- 工作/生活比: 65%/35%

## 时间分布
| 类别 | 时长 | 占比 |
|------|------|------|
| 深度工作 | 4h | 40% |
| 会议沟通 | 1.5h | 15% |
| 学习提升 | 1h | 10% |
| 生活事务 | 2h | 20% |
| 休息放松 | 1.5h | 15% |

## 关键活动
- ✅ 完成项目文档 (2h, 深度工作)
- ✅ 团队周会 (1h, 会议沟通)
- ✅ 阅读技术文章 (45min, 学习提升)

## 效率洞察
🎯 今日亮点: 上午9-11点专注度最高，完成核心任务
⚠️ 改进空间: 下午3-4点有频繁中断，建议预留整块时间
📊 趋势: 本周深度工作时间比上周增加15%

## 明日建议
1. 继续保持上午深度工作时段
2. 将邮件处理集中在下午4点后
3. 预留30分钟用于明日计划
```

## Data Storage

### Local Storage
- **Activities**: `~/.openclaw/skills/productivity-tracker/data/activities.json`
- **Daily Logs**: `~/.openclaw/skills/productivity-tracker/data/logs/YYYY-MM-DD.md`
- **Analytics**: `~/.openclaw/skills/productivity-tracker/data/analytics/`

### Export Options
- Daily/weekly Markdown reports
- CSV for spreadsheet analysis
- JSON for API integration

## Workflow

### Phase 1: Capture
1. User says "开始 [activity]"
2. Record timestamp and activity name
3. Auto-categorize based on keywords
4. Confirm category with user if uncertain

### Phase 2: Track
1. Monitor active activity
2. Allow "暂停" (pause) and "继续" (resume)
3. Handle interruptions gracefully
4. Record end timestamp on completion

### Phase 3: Analyze
1. Calculate duration and metrics
2. Update category totals
3. Compare with historical patterns
4. Generate insights

### Phase 4: Report
1. Generate daily summary at user-defined time
2. Weekly review with trends
3. Monthly analysis with recommendations
4. Export to Obsidian/other tools

## Commands

| Command | Description |
|---------|-------------|
| `/track start [activity]` | Start tracking an activity |
| `/track stop` | Stop current activity |
| `/track status` | Show current activity and today's summary |
| `/track log [activity] [duration]` | Quick log a completed activity |
| `/track report daily` | Generate today's report |
| `/track report weekly` | Generate weekly analysis |
| `/track category [name]` | Show time spent in category |
| `/track insights` | Get productivity suggestions |

## Configuration

```json
{
  "dailyReportTime": "21:00",
  "categories": {
    "work": { "color": "#4CAF50", "keywords": ["code", "meeting", "email"] },
    "learning": { "color": "#2196F3", "keywords": ["read", "study", "course"] },
    "health": { "color": "#FF9800", "keywords": ["exercise", "meditation", "sleep"] },
    "life": { "color": "#9C27B0", "keywords": ["cook", "clean", "family"] },
    "rest": { "color": "#607D8B", "keywords": ["rest", "entertainment", "break"] }
  },
  "focusThresholdMinutes": 25,
  "breakReminderIntervalMinutes": 90
}
```

## Privacy & Security
- All data stored locally
- No cloud sync by default
- Optional encryption for sensitive logs
- User owns all data

## Integration
- Export to Obsidian daily notes
- Sync with calendar events
- Connect with health apps (optional)
- API for custom workflows

## Technical Info
| Property | Value |
|----------|-------|
| **Name** | Productivity Tracker |
| **Slug** | `productivity-tracker` |
| **Version** | 1.0.0 |
| **Category** | Productivity / Lifestyle |
| **Tags** | time-tracking, productivity, analytics, daily-log |
