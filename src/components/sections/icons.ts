/**
 * Icons for list-based content. Dictionaries hold text only; icons are matched by position
 * so that every language shares the same visuals.
 */
import {
  Activity,
  Boxes,
  Bot,
  Briefcase,
  CirclePlay,
  CodeXml,
  Compass,
  Cpu,
  FileSearch,
  FileText,
  Gauge,
  GitCompare,
  GitPullRequest,
  Layers,
  Lock,
  MonitorSmartphone,
  PenTool,
  Play,
  Plug,
  RefreshCw,
  ScanSearch,
  Server,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Workflow,
  type LucideIcon,
} from 'lucide-react';

export const workflowIcons: LucideIcon[] = [ScanSearch, FileText, CodeXml, Sparkles, CirclePlay, Activity];
export const trustIcons: LucideIcon[] = [Briefcase, Cpu, ShieldCheck, RefreshCw];
export const solutionIcons: LucideIcon[] = [Gauge, FileSearch, CodeXml, Sparkles, CirclePlay, GitPullRequest];
export const processIcons: LucideIcon[] = [Compass, ScanSearch, GitCompare, PenTool, Bot, Play, TrendingUp];
export const dimensionIcons: LucideIcon[] = [Layers, Server, Plug, Cpu, MonitorSmartphone, Boxes, Lock, Workflow];

/** Returns the icon at `index`, falling back to the first one if a language has more items. */
export function iconAt(icons: LucideIcon[], index: number): LucideIcon {
  return icons[index] ?? icons[0];
}
