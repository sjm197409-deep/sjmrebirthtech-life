export interface NavItem {
  label: string;
  href: string;
  external?: boolean;
}

export const GUIDE_CATEGORIES = [
  '域名与建站',
  'AI 与效率',
  '数字生活',
  '系统与运维',
] as const;

export type GuideCategory = (typeof GUIDE_CATEGORIES)[number];

export const CATEGORY_META: Record<
  GuideCategory,
  { desc: string; badge: string }
> = {
  域名与建站: {
    desc: 'Cloudflare DNS、免费静态托管、Astro/Hugo 博客与企业域名邮箱实操',
    badge: 'Domain & Web',
  },
  'AI 与效率': {
    desc: 'AI Coding 工作流、日常自动化脚本与高性价比提效工具组合',
    badge: 'AI & Workflow',
  },
  数字生活: {
    desc: '账号安全（2FA/Passkey）、跨境数字工具、软件配置与避坑指南',
    badge: 'Digital Life',
  },
  系统与运维: {
    desc: 'Windows/Linux 实用命令、轻量服务部署与环境排查笔记',
    badge: 'SysOps',
  },
};

export const SITE = {
  name: 'SJM 科技生活',
  englishName: 'SJM Tech Life',
  fullName: 'SJM 科技生活 | SJM Tech Life',
  tagline: '专注「解决实际问题」的实操图文教程专栏',
  description:
    'SJM 科技生活（life.sjmrebirthtech.com）分享可落地的科技生活技巧、域名建站实操、AI 工具工作流与数字生活避坑指南。',
  url: 'https://life.sjmrebirthtech.com',
  mainSiteUrl: 'https://sjmrebirthtech.com',
  mainSiteName: 'SJM 焕新科技官网',
  email: 'jm.shao@sjmrebirthtech.com',
  githubUrl: 'https://github.com/sjm197409-deep',
  channelUrl: 'https://www.youtube.com/@SJMTechLife',
  channelHandle: '@SJMTechLife',
  channelLabel: 'YouTube 频道',
  locale: 'zh-CN',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: '全部教程', href: '/' },
  { label: '关于专栏', href: '/about' },
  { label: 'YouTube ↗', href: SITE.channelUrl, external: true },
  { label: 'SJM 焕新科技 ↗', href: SITE.mainSiteUrl, external: true },
];
