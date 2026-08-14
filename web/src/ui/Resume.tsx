import { motion } from 'framer-motion'
import { ZooopLogo } from './ZooopLogo'
import { SOCIAL_ICONS } from './SocialIcons'
import { FOCUS_POINTS } from '../data/focusPoints'

// 社交链接（可选）：想展示时，在履历条目里用 groups 的 links 字段，
// 图标目前支持 douyin / bilibili / xiaohongshu，见 ui/SocialIcons.tsx

// 履历数据（双语）。英文为译稿，可按需润色。
interface ResumeGroup {
  heading?: string
  logo?: string
  logoImg?: string
  sub?: string
  link?: string
  items?: string[]
  links?: { id: string; label: string; href: string }[]
}
interface ResumeEntry {
  period: string
  place: string
  role?: string
  logo?: { src: string; alt: string }
  points?: string[]
  groups?: ResumeGroup[]
}
const RESUME: Record<'en' | 'zh', { title: string; entries: ResumeEntry[] }> = {
  en: {
    title: 'Résumé',
    entries: [
      {
        period: '2023 – 2027',
        place: 'Applied Technology College of Soochow University',
        role: 'B.E. in Software Engineering · Full-time',
        points: [
          'Top 5% GPA for three consecutive years across 12 core courses (C, Data Structures, DBMS, Python…)',
          'University second-class scholarship · Provincial 1st Prize at “Internet+” Innovation & Entrepreneurship Contest (5% award rate)',
          'National 3rd Prize at “Waïwen Award” English Translation Contest (top 5%)',
          'Certifications: CET-4 · System Integration Project Engineer (Soft Exam, intermediate) · Mandarin Level 2-A · Driver’s license',
          '3 programming projects incl. a Python data-analysis system (+40% processing efficiency); co-authored 3 software copyrights',
          'Head of the university admission & career center · class academic committee member',
        ],
      },
      {
        period: 'Jun 2024 – Jul 2024',
        place: 'Ningbo Haocheng Technology Co., Ltd.',
        role: 'Technician, Sales Dept. · Hangzhou',
        points: [
          'Independently built and maintained the company’s phone-sales website: product showcase, ordering, and admin modules',
          'Supported sales with technical answers; analyzed user behavior via site data to propose optimizations and lift conversion',
        ],
      },
      {
        period: 'Mar 2024 – Apr 2024',
        place: 'Personal Blog',
        role: 'Solo development · Suzhou',
        points: [
          'Designed and built a clean, full-featured personal blog: tech notes, life journal, and personal branding',
          'Full-stack: HTML5 / CSS3 / vanilla JavaScript frontend with AOS + Prism for smooth animation and code highlighting',
          'Self-written JS modules to mock backend logic: form timestamp handling, real-time Gravatar avatars, etc.',
          'Responsive & interactive: Flexbox + media queries; dynamic nav, masonry archive, modal search, collapsible comments',
        ],
      },
      {
        period: 'Nov 2025 – Dec 2025',
        place: 'Food Delivery Platform',
        role: 'Backend development · Suzhou',
        points: [
          'Co-developed an enterprise food-delivery backend: ordering, merchant admin, data reports, and dashboard modules',
          'Stack: Spring Boot + MyBatis, MVC architecture with DDD thinking for a high-cohesion, low-coupling monolith',
          'Independently designed and implemented core services — OrderService, ReportService, WorkSpaceService — covering the full order lifecycle, multi-dimensional reports, and a real-time business dashboard',
          'Standardized DTO request / VO response contracts and clean service-layer interfaces (DishService, SetmealService, CategoryService) for safe, consistent data exchange',
        ],
      },
      {
        period: 'Skills',
        place: 'Core Skills',
        role: 'Full-stack development',
        points: [
          'Frontend: HTML / CSS / JavaScript (ES5+ES6), Vue 2/3 (framework internals & common pitfalls), ElementUI',
          'Tooling: Vue, Uniapp, Electron project experience; browser compatibility & multi-device adaptation',
          'Backend: Node.js (APIs & scripting), JSP / Servlet / ORM, Netty (TCP/UDP frameworks)',
          'Data: database design & development, strong SQL; web standards & Ajax',
        ],
      },
    ],
  },
  zh: {
    title: 'Résumé',
    entries: [
      {
        period: '2023 – 2027',
        place: '苏州大学应用技术学院',
        role: '软件工程 · 本科 · 全日制',
        points: [
          '连续三年专业成绩排名前 5%，系统掌握 C 语言、数据结构、数据库原理及 Python 等 12 门核心课程',
          '校级二等奖学金；“互联网+”大学生创新创业大赛带领 5 人团队开发智能管理系统，获省级一等奖（获奖率 5%）',
          '“外文奖”全国大学生英语翻译竞赛全国三等奖（前 5%）',
          '4 项资质认证：大学英语四级（CET-4）、软考中级系统集成项目管理工程师、普通话二级甲等、机动车驾驶证',
          '完成 3 个编程实践项目（含基于 Python 的数据分析系统，数据处理效率提升 40%）；与企业合作撰写软著 3 篇',
          '担任大学生招生就业中心部长及班级学习委员',
        ],
      },
      {
        period: '2024.06 – 2024.07',
        place: '宁波皓成科技有限公司',
        role: '业务部 · 技术员 · 杭州',
        points: [
          '独立完成公司手机业务销售网站的前后端开发与日常维护：商品展示、用户下单、后台管理等模块',
          '协助业务部门销售支持与技术解答；通过网站数据分析用户行为，提出功能优化建议，提升用户转化率',
        ],
      },
      {
        period: '2024.03 – 2024.04',
        place: '个人 Blog',
        role: '独立开发 · 苏州',
        points: [
          '独立设计并开发风格简洁、功能完整的个人博客系统：技术学习心得、生活记录分享与个人品牌展示',
          '全栈开发与架构设计：HTML5 / CSS3 / 原生 JavaScript 前端，引入 AOS、Prism 实现平滑动画与代码高亮',
          '自研 JS 模块模拟后端逻辑：表单时间戳处理、Gravatar 头像实时生成等',
          '响应式与交互设计：Flexbox + 媒体查询多终端自适应；动态导航栏、瀑布流文章归档、模态框搜索、评论区折叠',
        ],
      },
      {
        period: '2025.11 – 2025.12',
        place: '外卖平台系统',
        role: '后端开发 · 苏州',
        points: [
          '参与开发企业级外卖平台后端系统：用户端下单、商家后台管理、数据统计与工作台等核心业务模块',
          '技术栈：Spring Boot + MyBatis，遵循 MVC 架构与 DDD 思想，实现高内聚、低耦合的单体应用',
          '独立完成订单管理、数据统计、工作台概览等核心服务接口（OrderService / ReportService / WorkSpaceService）的设计与实现，支持订单全生命周期管理与实时数据看板',
          '统一 DTO 传参、VO 封装，设计清晰的服务层接口（DishService / SetmealService / CategoryService），保障前后端数据交互的规范与安全',
        ],
      },
      {
        period: '技能栈',
        place: '专业技能',
        role: '前后端开发',
        points: [
          '前端：HTML / CSS / JavaScript（ES5+ES6），Vue 2/3（熟悉框架原理与常见问题），ElementUI',
          '工程化：Vue、Uniapp、Electron 项目开发经验，浏览器兼容性与多终端适配',
          '后端：Node.js（接口开发 / 脚本工具）、JSP / Servlet / ORM、Netty（TCP / UDP 框架）',
          '数据：数据库设计与开发，熟练掌握 SQL；熟悉 Web 标准与 Ajax',
        ],
      },
    ],
  },
}

// 履历条目依次对应 glb 里的聚焦锚点（相机停靠点），顺序须与 entries 一致。
// 名单是唯一真源，见 data/focusPoints.ts（Scene.tsx 也从那里取）。
const POINT_ORDER = FOCUS_POINTS

const EASE = [0.22, 1, 0.36, 1]
const containerV = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.04 } },
}
const itemV = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: EASE } },
}

function Group({ group }: { group: ResumeGroup }) {
  const heading =
    group.logo === 'zooop' ? (
      <a
        className="zooop-logo-link"
        href={group.link}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="ZOOOP"
      >
        <ZooopLogo className="zooop-logo" animated />
      </a>
    ) : group.link ? (
      <a className="about-link" href={group.link} target="_blank" rel="noopener noreferrer">
        {group.heading}
      </a>
    ) : (
      <span>{group.heading}</span>
    )

  return (
    <motion.div className="tl-group" variants={itemV}>
      <div className="tl-group-head">
        {group.logoImg && (
          <span className="tl-group-logo">
            <img src={group.logoImg} alt={group.heading || ''} loading="lazy" />
          </span>
        )}
        {heading}
        {group.sub && <span className="tl-group-sub">{group.sub}</span>}
      </div>
      {group.items && (
        <ul className="tl-points">
          {group.items.map((it, i) => (
            <li key={i}>{it}</li>
          ))}
        </ul>
      )}
      {group.links && (
        <div className="tl-logos">
          {group.links.map((l) => {
            const Icon = SOCIAL_ICONS[l.id as keyof typeof SOCIAL_ICONS]
            return (
              <a
                key={l.id}
                className="tl-logo"
                href={l.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={l.label}
                title={l.label}
              >
                <Icon />
              </a>
            )
          })}
        </div>
      )}
    </motion.div>
  )
}

function Entry({ entry, index }: { entry: ResumeEntry; index: number }) {
  return (
    <motion.div
      className="tl-entry"
      data-point={POINT_ORDER[index]}
      variants={containerV}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-12% 0px -12% 0px' }}
    >
      <motion.span className="tl-dot" variants={itemV} aria-hidden="true" />
      {/* tl-body 包住文字内容（点保持在外做时间轴标记）：移动端可给它加卡片衬底，
          且它紧贴内容高度，不含 tl-entry 用于排布的大 padding。
          用普通 div（非 motion）：framer 变体经 React context 穿透它，叶子元素仍是
          tl-entry 的直接 stagger 子级，入场动画与包裹前完全一致。 */}
      <div className="tl-body">
        <motion.div className="tl-period" variants={itemV}>
          {entry.period}
        </motion.div>
        <motion.div className="tl-head" variants={itemV}>
          {entry.logo && (
            <span className="tl-logo-chip">
              <img src={entry.logo.src} alt={entry.logo.alt} loading="lazy" />
            </span>
          )}
          <h3 className="tl-place">{entry.place}</h3>
        </motion.div>
        {entry.role && (
          <motion.div className="tl-role" variants={itemV}>
            {entry.role}
          </motion.div>
        )}
        {entry.points && (
          <motion.ul className="tl-points" variants={itemV}>
            {entry.points.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </motion.ul>
        )}
        {entry.groups && entry.groups.map((g, i) => <Group key={i} group={g} />)}
      </div>
    </motion.div>
  )
}

export default function Resume({ lang }: { lang: 'en' | 'zh' }) {
  const data = RESUME[lang]
  return (
    <section className="resume" lang={lang}>
      <motion.h2
        className="resume-title"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-10% 0px' }}
        transition={{ duration: 0.7, ease: EASE }}
      >
        {data.title}
      </motion.h2>
      <div className="timeline">
        {data.entries.map((e, i) => (
          <Entry key={i} entry={e} index={i} />
        ))}
      </div>
    </section>
  )
}
