/**
 * Productivity Tracker - Core Module
 * Tracks activities, analyzes time usage, and generates insights
 */

import * as fs from 'fs';
import * as path from 'path';

const DATA_DIR = path.join(__dirname, '..', 'data');
const ACTIVITIES_FILE = path.join(DATA_DIR, 'activities.json');
const LOGS_DIR = path.join(DATA_DIR, 'logs');

const CATEGORIES: Record<string, { color: string; keywords: string[]; name: string }> = {
  work: { color: '#4CAF50', keywords: ['code', 'coding', 'programming', 'meeting', 'email', 'planning', 'review', 'design', 'debug', 'deploy'], name: '深度工作' },
  learning: { color: '#2196F3', keywords: ['read', 'reading', 'study', 'course', 'learn', 'research', 'article', 'book'], name: '学习提升' },
  health: { color: '#FF9800', keywords: ['exercise', 'workout', 'gym', 'run', 'meditation', 'sleep', 'walk', 'yoga'], name: '健康管理' },
  life: { color: '#9C27B0', keywords: ['cook', 'cooking', 'clean', 'shopping', 'family', 'child', 'home', 'meal'], name: '生活事务' },
  rest: { color: '#607D8B', keywords: ['rest', 'break', 'entertainment', 'movie', 'game', 'social', 'relax'], name: '休息放松' }
};

interface Activity {
  id: string;
  name: string;
  category: string;
  startTime: string;
  endTime?: string;
  duration?: number;
  status: 'active' | 'completed' | 'paused';
}

function ensureDataDir(): void {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(LOGS_DIR)) fs.mkdirSync(LOGS_DIR, { recursive: true });
}

function loadActivities(): Activity[] {
  ensureDataDir();
  if (!fs.existsSync(ACTIVITIES_FILE)) return [];
  try {
    return JSON.parse(fs.readFileSync(ACTIVIVITIES_FILE, 'utf-8'));
  } catch { return []; }
}

function saveActivities(activities: Activity[]): void {
  ensureDataDir();
  fs.writeFileSync(ACTIVITIES_FILE, JSON.stringify(activities, null, 2));
}

function categorize(name: string): string {
  const lower = name.toLowerCase();
  for (const [cat, cfg] of Object.entries(CATEGORIES)) {
    if (cfg.keywords.some(k => lower.includes(k))) return cat;
  }
  return 'life';
}

function genId(): string {
  return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

function now(): string {
  return new Date().toISOString();
}

function calcDuration(start: string, end: string): number {
  return Math.round((new Date(end).getTime() - new Date(start).getTime()) / 60000);
}

export function startActivity(name: string): Activity {
  const acts = loadActivities();
  const activeIdx = acts.findIndex(a => a.status === 'active');
  if (activeIdx >= 0) {
    acts[activeIdx].status = 'completed';
    acts[activeIdx].endTime = now();
    acts[activeIdx].duration = calcDuration(acts[activeIdx].startTime, acts[activeIdx].endTime!);
  }
  const act: Activity = { id: genId(), name, category: categorize(name), startTime: now(), status: 'active' };
  acts.push(act);
  saveActivities(acts);
  return act;
}

export function completeActivity(): Activity | null {
  const acts = loadActivities();
  const idx = acts.findIndex(a => a.status === 'active');
  if (idx < 0) return null;
  const act = acts[idx];
  act.status = 'completed';
  act.endTime = now();
  act.duration = calcDuration(act.startTime, act.endTime);
  saveActivities(acts);
  return act;
}

export function getCurrentActivity(): Activity | null {
  return loadActivities().find(a => a.status === 'active') || null;
}

export function logActivity(name: string, minutes: number): Activity {
  const acts = loadActivities();
  const end = new Date();
  const start = new Date(end.getTime() - minutes * 60000);
  const act: Activity = {
    id: genId(), name, category: categorize(name),
    startTime: start.toISOString(), endTime: end.toISOString(),
    duration: minutes, status: 'completed'
  };
  acts.push(act);
  saveActivities(acts);
  return act;
}

export function getTodayActivities(): Activity[] {
  const today = new Date().toDateString();
  return loadActivities().filter(a => new Date(a.startTime).toDateString() === today);
}

export function formatDuration(mins: number): string {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return h > 0 ? `${h}h ${m}m` : `${m}m`;
}

export function generateReport(date?: string): string {
  const targetDate = date || new Date().toISOString().split('T')[0];
  const acts = loadActivities().filter(a => a.startTime.startsWith(targetDate));
  
  const breakdown: Record<string, number> = {};
  let focus = 0, rest = 0;
  
  for (const a of acts) {
    if (!a.duration) continue;
    breakdown[a.category] = (breakdown[a.category] || 0) + a.duration;
    if (['work', 'learning'].includes(a.category)) focus += a.duration;
    else rest += a.duration;
  }
  
  const total = focus + rest;
  const focusRatio = total > 0 ? Math.round((focus / total) * 100) : 0;
  
  let r = `# ${targetDate} 工作日志\n\n`;
  r += `## 今日概览\n- 总活动数: ${acts.length}\n`;
  r += `- 专注时长: ${formatDuration(focus)}\n`;
  r += `- 休息时长: ${formatDuration(rest)}\n`;
  r += `- 工作/生活比: ${focusRatio}%/${100 - focusRatio}%\n\n`;
  
  r += `## 时间分布\n| 类别 | 时长 | 占比 |\n|------|------|------|\n`;
  for (const [cat, dur] of Object.entries(breakdown)) {
    const pct = total > 0 ? Math.round((dur / total) * 100) : 0;
    r += `| ${CATEGORIES[cat]?.name || cat} | ${formatDuration(dur)} | ${pct}% |\n`;
  }
  
  r += `\n## 关键活动\n`;
  for (const a of acts.filter(a => (a.duration || 0) >= 30).sort((a, b) => (b.duration || 0) - (a.duration || 0))) {
    const emoji = a.category === 'work' ? '✅' : a.category === 'learning' ? '📚' : a.category === 'health' ? '💪' : '•';
    r += `${emoji} ${a.name} (${formatDuration(a.duration || 0)})\n`;
  }
  
  fs.writeFileSync(path.join(LOGS_DIR, `${targetDate}.md`), r);
  return r;
}

export function getInsights(): string {
  const today = getTodayActivities();
  if (today.length === 0) return '今日暂无活动记录，开始记录你的第一个活动吧！';
  
  const focus = today.filter(a => ['work', 'learning'].includes(a.category)).reduce((sum, a) => sum + (a.duration || 0), 0);
  const total = today.reduce((sum, a) => sum + (a.duration || 0), 0);
  
  let insights = '📊 今日洞察\n\n';
  insights += `• 已完成 ${today.length} 个活动\n`;
  insights += `• 专注时间: ${formatDuration(focus)}\n`;
  
  if (focus > 240) insights += '\n🎯 今日专注度很高，继续保持！\n';
  else if (focus < 120) insights += '\n💡 建议增加专注工作时间，减少碎片化活动\n';
  
  const longActs = today.filter(a => (a.duration || 0) >= 60);
  if (longActs.length > 0) {
    insights += `\n⏱️ 长时间活动 (${longActs.length}个):\n`;
    for (const a of longActs.slice(0, 3)) {
      insights += `  • ${a.name}: ${formatDuration(a.duration || 0)}\n`;
    }
  }
  
  return insights;
}
