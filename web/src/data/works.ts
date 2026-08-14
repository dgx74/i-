// 作品集数据（双语）。5 大板块 → 点击展开作品详情。
// 纯数据驱动：增删板块 / 作品只改本文件，Works.jsx 仅负责渲染。
//
// 板块字段：
//   id        唯一标识（用于 framer layoutId 共享元素动画）
//   no        编号 '01'…'05'
//   title     板块标题
//   tagline   索引行右侧一句话
//   items[]   扁平作品列表：{ name, meta?, tags?, link? }
//             点击 item 弹出全屏详情，可补充可选媒体/文案字段：
//             { image?, video?, year?, desc? }（缺省时媒体用占位、简介回退 meta/标签）
//   groups[]  分组作品（与 items 二选一）：{ heading, items: string[] }
//   awards[]  奖项 chip（可选）
//   footer    底部技术/备注一行（可选）

export interface WorkListItem {
  name: string
  meta?: string
  tags?: string[]
  link?: string
  slug?: string
}

export interface WorkGroup {
  heading: string
  items: string[]
}

export interface WorkSection {
  id: string
  no: string
  title: string
  tagline: string
  items?: WorkListItem[]
  groups?: WorkGroup[]
  awards?: string[]
  footer?: string
}

export interface WorksLang {
  title: string
  closeLabel: string
  openLabel: string
  hint: string
  awardsLabel: string
  visitLabel: string
  detailPlaceholder: string
  phImageLabel: string
  phButtonLabel: string
  countLabel: (n: number) => string
  sections: WorkSection[]
}

export const WORKS: Record<'zh' | 'en', WorksLang> = {
  zh: {
    title: 'Works',
    closeLabel: '返回',
    openLabel: '展开作品',
    hint: '继续下滑',
    awardsLabel: '获奖',
    visitLabel: '访问作品',
    detailPlaceholder: '详情待补充：写一个 src/content/works/<slug>.md 即可展示完整介绍。',
    phImageLabel: '图片 / 视频',
    phButtonLabel: '跳转按钮',
    countLabel: (n) => `${n} 件作品`,
    sections: [
      {
        id: 'projects',
        no: '01',
        title: '项目经历',
        tagline: '独立开发 · 团队项目',
        items: [
          { name: '个人 Blog', meta: '2024 · 独立开发', slug: 'personal-blog' },
          { name: '外卖平台系统', meta: '2025 · 后端开发', slug: 'delivery-platform' },
        ],
      },
      {
        id: 'skills',
        no: '02',
        title: '专业技能',
        tagline: '前后端开发',
        groups: [
          {
            heading: '前端',
            items: [
              'HTML / CSS / JavaScript（ES5+ES6）',
              'Vue 2 / Vue 3 · ElementUI',
              'Uniapp · Electron',
              '灵活布局 · 浏览器兼容 · 多终端适配',
            ],
          },
          {
            heading: '后端',
            items: ['Node.js（接口开发 / 脚本工具）', 'JSP / Servlet / ORM', 'Netty（TCP / UDP 框架）', 'Spring Boot + MyBatis'],
          },
          {
            heading: '数据库',
            items: ['数据库设计与开发', 'SQL'],
          },
        ],
      },
      {
        id: 'honors',
        no: '03',
        title: '荣誉与证书',
        tagline: '竞赛 · 奖学金 · 资质',
        items: [
          { name: '“互联网+”大学生创新创业大赛 · 省级一等奖', meta: '获奖率 5%' },
          { name: '“外文奖”全国大学生英语翻译竞赛 · 全国三等奖', meta: '前 5%' },
          { name: '校级二等奖学金', meta: '全校前 10%' },
          { name: '软考中级 · 系统集成项目管理工程师' },
          { name: '大学英语四级（CET-4） · 普通话二级甲等' },
        ],
      },
    ],
  },
  en: {
    title: 'Works',
    closeLabel: 'Back',
    openLabel: 'Explore',
    hint: 'Keep scrolling',
    awardsLabel: 'Awards',
    visitLabel: 'Visit site',
    detailPlaceholder: 'Details coming soon: drop a src/content/works/<slug>.md to render the full page.',
    phImageLabel: 'Image / Video',
    phButtonLabel: 'Link button',
    countLabel: (n) => `${n} works`,
    sections: [
      {
        id: 'projects',
        no: '01',
        title: 'Projects',
        tagline: 'Solo · Team',
        items: [
          { name: 'Personal Blog', meta: '2024 · Solo development', slug: 'personal-blog' },
          { name: 'Food Delivery Platform', meta: '2025 · Backend', slug: 'delivery-platform' },
        ],
      },
      {
        id: 'skills',
        no: '02',
        title: 'Skills',
        tagline: 'Full-stack development',
        groups: [
          {
            heading: 'Frontend',
            items: [
              'HTML / CSS / JavaScript (ES5+ES6)',
              'Vue 2 / Vue 3 · ElementUI',
              'Uniapp · Electron',
              'Flexible layouts · browser compatibility · multi-device adaptation',
            ],
          },
          {
            heading: 'Backend',
            items: ['Node.js (APIs & scripting)', 'JSP / Servlet / ORM', 'Netty (TCP/UDP frameworks)', 'Spring Boot + MyBatis'],
          },
          {
            heading: 'Database',
            items: ['Database design & development', 'SQL'],
          },
        ],
      },
      {
        id: 'honors',
        no: '03',
        title: 'Honors & Certificates',
        tagline: 'Contests · Scholarships',
        items: [
          { name: '“Internet+” Innovation & Entrepreneurship Contest · Provincial 1st Prize', meta: '5% award rate' },
          { name: '“Waïwen Award” National English Translation Contest · National 3rd Prize', meta: 'Top 5%' },
          { name: 'University Second-Class Scholarship', meta: 'Top 10%' },
          { name: 'System Integration Project Engineer (Intermediate, Soft Exam)' },
          { name: 'CET-4 · Mandarin Level 2-A' },
        ],
      },
    ],
  },
}

// 板块配图（横向画廊每张卡片左侧的整高封面）。放到 public/works/covers/ 下。
// 缺图时左栏用大编号渐变占位，放入图片后自动点亮。
// 想配封面：把图片放到 public/works/covers/，按板块 id 命名，再在此登记，例如：
//   projects: `${import.meta.env.BASE_URL}works/covers/projects.jpg`,
export const SECTION_COVERS: Record<string, string> = {}

// 统计一个板块的作品数（items 或 groups 求和），用于索引行 hover 显示
export function sectionCount(section: WorkSection): number {
  if (section.items) return section.items.length
  if (section.groups) return section.groups.reduce((n, g) => n + g.items.length, 0)
  return 0
}
