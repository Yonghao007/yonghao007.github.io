import type { Locale } from "../locale";
import { projects, type Project } from "./projectData";

type ProjectCopy = Pick<Project, "title" | "tag" | "desc" | "overview" | "details" | "highlights">;

const chinese: Record<string, ProjectCopy> = {
  "ai-topic-daily-brief-system": {
    title: "AI 主题新闻简报系统",
    tag: "Next.js · FastAPI · PostgreSQL",
    desc: "按兴趣主题生成新闻简报的全栈项目，目前已实现后台主题管理。",
    overview: "用户可以设置自己关心的主题。当前版本以 Next.js 和 FastAPI 搭建前后端，通过 PostgreSQL 保存主题；新闻检索、AI 简报生成与定时任务属于后续计划。",
    details: [
      "使用 FastAPI 实现主题的创建、列表、详情和删除接口。",
      "使用 SQLAlchemy 和 Alembic 管理 PostgreSQL 数据模型与迁移，检查重复主题名称。",
      "搭建 Next.js 首页以检查后端连接状态。下一步是加入新闻检索、按需生成简报及原文链接。",
    ],
    highlights: ["Next.js", "React", "FastAPI", "PostgreSQL", "SQLAlchemy", "Alembic", "REST API"],
  },
  "concurrent-database-engine": {
    title: "数据库系统实现",
    tag: "存储 · 索引 · 事务 · 恢复",
    desc: "实现面向磁盘的数据库组件，包括页式存储、索引、查询、事务和崩溃恢复。",
    overview: "从数据库内部机制出发，实践持久化存储、索引、查询处理、并发控制和故障恢复。",
    details: [
      "实现页式存储、B+ 树及可扩展哈希索引，支持查找、插入、分裂和扫描。",
      "实现 SQL 查询处理、Grace 哈希连接，并加入布隆过滤器。",
      "使用互斥锁、读写锁和细粒度加锁处理并发与事务，并考虑避免死锁。",
      "实现预写日志、回滚、检查点和崩溃恢复。",
    ],
    highlights: ["页式存储", "B+ 树", "可扩展哈希", "SQL", "Grace 哈希连接", "布隆过滤器", "并发控制", "预写日志"],
  },
  "marketing-website-development": {
    title: "响应式营销网站",
    tag: "WordPress · CSS · JavaScript",
    desc: "将提供的 UI 设计还原为支持手机、平板和桌面的 WordPress 宣传网站。",
    overview: "把设计稿落地为可交付的 WordPress 宣传网站，重点处理响应式布局、跨浏览器兼容和品牌视觉一致性。",
    details: [
      "根据 UI 设计稿实现响应式 WordPress 宣传页面。",
      "针对手机、平板和桌面优化布局，调整不同尺寸和浏览器下的表现。",
      "使用自定义 CSS 和 JavaScript 实现交互效果并完善版式。",
    ],
    highlights: ["WordPress", "CSS", "JavaScript", "响应式设计", "跨浏览器兼容"],
  },
  "depression-symptom-detection-reddit": {
    title: "Reddit 文本中的抑郁症状识别",
    tag: "自然语言处理 · 机器学习",
    desc: "使用文本嵌入和随机森林复现症状识别流程并评估模型表现。",
    overview: "探索不同文本表示如何帮助从 Reddit 用户内容中识别与抑郁症状相关的表达。",
    details: [
      "以文本嵌入为特征，复现症状识别流程。",
      "评估随机森林分类器，分析所提取文本表示的效果。",
      "处理非结构化用户文本，并将其转换为机器学习模型的输入。",
    ],
    highlights: ["自然语言处理", "文本嵌入", "随机森林", "模型评估"],
  },
  "menu-collection-web-app": {
    title: "餐厅菜单收藏应用",
    tag: "React · Express.js · MongoDB",
    desc: "使用 React Router、Express.js JSON API 和 MongoDB 构建全栈餐厅菜单应用。",
    overview: "在响应式网页上浏览、发现并整理餐厅菜单。React 前端通过 Express.js 服务访问 MongoDB 中的餐厅和菜单数据。",
    details: [
      "用 React 和 React Router 实现多个餐厅页面与菜单视图之间的导航。",
      "开发 Express.js REST 风格的 JSON 接口，将前端操作和菜单数据连接起来。",
      "设计 MongoDB 的餐厅和菜单数据结构，支持分类管理和查询。",
      "排查前后端集成问题，使用 CSS 统一页面表现。",
    ],
    highlights: ["React", "React Router", "Express.js", "MongoDB", "REST API", "CSS"],
  },
  "ai-driven-task-management-system": {
    title: "AI 驱动的任务管理系统",
    tag: "Python · LangChain · Pinecone · GPT-3.5",
    desc: "参与开发 Python AI 系统，支持客户问答、任务报告、文档摘要和基于上下文的检索。",
    overview: "团队项目将自主智能体与文档检索结合起来，辅助自动化任务管理。我参与了前期调研、服务集成、文档摘要实现和可靠性测试。",
    details: [
      "调研自主智能体、检索流程和任务自动化需求，协助定义系统功能。",
      "将 LangChain、Pinecone、MongoDB、Google API、BabyAGI 和 GPT-3.5 集成到同一工作流。",
      "基于存储在 Pinecone 中的向量实现文档摘要，为检索和回答提供上下文。",
      "执行单元与组件测试，排查集成问题并改进系统行为。",
    ],
    highlights: ["Python", "LangChain", "Pinecone", "MongoDB", "Google API", "BabyAGI", "GPT-3.5", "单元测试"],
  },
  "contour-sketch": {
    title: "轮廓线稿生成",
    tag: "计算机视觉 · cGAN",
    desc: "研究条件生成对抗网络生成轮廓线的方法，并用后处理改善视觉一致性。",
    overview: "探索如何用条件生成对抗网络，将输入图像转换成结构更一致的轮廓线稿。",
    details: [
      "将轮廓线生成建模为图像到图像的转换问题。",
      "使用条件 GAN 学习原始图像与轮廓线稿的对应关系。",
      "设计后处理步骤，改善生成结果的视觉一致性。",
    ],
    highlights: ["计算机视觉", "cGAN", "图像生成", "后处理"],
  },
  "dynamic-programming-timber-problem": {
    title: "木材选择问题的动态规划解法",
    tag: "Python · 算法",
    desc: "用带路径回溯的动态规划算法，在交替选择约束下求解木材选择问题。",
    overview: "将木材选择建模为带交替选择约束的优化问题，再通过回溯还原最优选择序列。",
    details: [
      "根据重叠子问题与最优子结构定义状态。",
      "使用 Python 实现动态规划，计算可达到的最优结果。",
      "加入回溯，返回达到最优值的具体选择，而不只返回数值。",
    ],
    highlights: ["Python", "动态规划", "优化", "路径回溯"],
  },
  "weather-station-for-home-use": {
    title: "家用气象监测站",
    tag: "Python · 树莓派 · 传感器",
    desc: "使用树莓派读取湿度、光照和温度传感器，以评估植物生长环境。",
    overview: "将环境传感器接入树莓派上的 Python 应用，监测植物的浇水需求、光照和温度是否合适。",
    details: [
      "集成湿度、光敏电阻和温度传感器，采集实时环境输入。",
      "编写 Python 逻辑，根据读数判断是否需要浇水、光照和温度是否适宜。",
      "测试传感器读数与系统行为，改善软硬件交互的可靠性。",
    ],
    highlights: ["Python", "树莓派", "湿度传感器", "光敏电阻", "温度传感器", "硬件集成"],
  },
  "clue-game": {
    title: "Clue 推理桌游",
    tag: "Java · AWT/Swing · JUnit",
    desc: "用 Java 实现 Clue 桌游，包含 AWT/Swing 界面、贪心策略对手和 JUnit 测试。",
    overview: "将 Clue 桌游实现为交互式桌面应用，以 SOLID 原则和 UML 指导面向对象设计。",
    details: [
      "按照 SOLID 原则组织代码，并用 UML 描述应用架构。",
      "用 Java AWT/Swing 构建界面，显示游戏状态并接收操作。",
      "实现使用贪心策略的电脑对手，支持与人类玩家对局。",
      "使用 JUnit 和测试驱动开发验证游戏逻辑，支持迭代开发。",
    ],
    highlights: ["Java", "AWT/Swing", "SOLID", "UML", "贪心算法", "JUnit", "测试驱动开发"],
  },
};

export function projectsFor(locale: Locale): Project[] {
  return locale === "en" ? projects : projects.map((project) => {
    const translation = chinese[project.slug];
    if (!translation) throw new Error(`Missing Chinese project copy: ${project.slug}`);
    return { ...project, ...translation };
  });
}
