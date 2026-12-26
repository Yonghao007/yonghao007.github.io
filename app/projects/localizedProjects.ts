import type { Locale } from "../locale";
import { projects, type Project } from "./projectData";

// Keep shared technology names in projectData unless they need translation.
type ProjectCopy = Pick<Project, "title" | "desc" | "overview" | "details"> &
  Partial<Pick<Project, "tag" | "highlights">>;

const chinese: Record<string, ProjectCopy> = {
  "ai-topic-daily-brief-system": {
    title: "Briefly · AI 新闻简报",
    desc: "选几个想关注的话题，每天看一份简报。哪条新闻想多了解一点，就从摘要点进原文。",
    overview: "我给自己做了 Briefly，方便跟进感兴趣的话题。想看的时候可以手动生成一份简报，也可以设成每天固定时间生成。就算后来删掉了某个话题，之前的简报和原文链接也还在。",
    details: [
      "用 Next.js 做页面，用 FastAPI 写接口，可以编辑话题、暂停关注，也可以翻看历史简报。",
      "先按时间和关键词筛选新闻，去掉重复内容。保存简报前，再检查每条引用能不能对应到这次选出的文章。",
      "把任务和简报存到 PostgreSQL。后台程序按用户设置的时区定时生成简报，遇到临时故障会自动重试。",
      "本地演示用的是模拟新闻，摘要按预设规则生成。RSS 和语言模型接口用模拟响应做了测试。",
    ],
  },
  "concurrent-database-engine": {
    title: "数据库系统实现",
    tag: "存储 · 索引 · 事务 · 恢复",
    desc: "用 C++ 做了一个面向磁盘的数据库，写了存储、索引、事务和恢复模块。",
    overview: "这个项目让我从数据库里面看一遍：数据怎么写到磁盘，查找时用什么索引，几个事务同时访问或者程序中途崩溃时该怎么处理。",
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
    desc: "根据设计稿做了一个 WordPress 宣传网站，手机和电脑上都能看。",
    overview: "我先按照设计稿把页面搭出来，再看手机、平板和电脑上哪里需要调整。交互和版式细节用 CSS 和 JavaScript 处理。",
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
    desc: "用文本嵌入和随机森林，尝试找出 Reddit 帖子里与抑郁症状有关的表达。",
    overview: "这个项目里，我把 Reddit 的文字转换成模型能用的输入，再看随机森林能分出哪些与抑郁症状有关的表达。",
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
    desc: "一个可以浏览和收藏餐厅菜单的网页。",
    overview: "我用 React 做页面，用 Express.js 写接口，餐厅和菜单数据存在 MongoDB。做这个项目时，我把页面跳转、接口和数据库接到了一起。",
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
    desc: "和团队一起做了一个 AI 任务管理工具。我主要做文档摘要、工具集成和测试。",
    overview: "我们想让系统能根据已有文档回答问题、生成任务报告。我先参与了调研，后来负责实现文档摘要，也和队友一起把检索、模型和其他服务接起来，再测试它们能不能正常配合。",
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
    desc: "试着用条件生成对抗网络把图片变成轮廓线稿。",
    overview: "我让模型学习原图和线稿之间的对应关系，再试着用后处理让生成的线稿看起来更一致。",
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
    desc: "用动态规划算出最优结果，然后找出具体该怎么选。",
    overview: "这道题要求交替选择木材。我用 Python 写了动态规划，还加了回溯，把每一步怎么选也还原出来。",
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
    desc: "用树莓派和传感器看看植物要不要浇水、光照和温度合不合适。",
    overview: "我把湿度、光照和温度传感器接到树莓派上，用 Python 读取数据，再根据读数判断植物周围的环境。",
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
    desc: "把 Clue 推理桌游做成了 Java 桌面游戏，可以和电脑对手玩。",
    overview: "这个项目除了做界面和电脑对手，我还用 JUnit 测了游戏规则。改动游戏逻辑后，可以先跑一遍测试，看看有没有破坏原来的行为。",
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
