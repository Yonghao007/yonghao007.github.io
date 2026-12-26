import { copy, type Locale } from "../locale";

export function notesFor(locale: Locale) {
  const t = (en: string, zh: string) => copy(locale, en, zh);
  return [
    {
      key: "brief",
      slug: "ai-topic-daily-brief-system",
      title: t("Briefly", "每日简报"),
      tech: "Next.js · FastAPI · PostgreSQL",
      subject: t("Full-stack development", "全栈开发"),
      line: t(
        "A daily news digest that takes you back to the original stories.",
        "把每天想看的新闻整理成一份简报，点开摘要就能回到原文。",
      ),
      question: t("Why search for the same topics every day?", "为什么每天都要重复搜索同样的话题？"),
      answer: t(
        "Keeping up with the topics I care about often means visiting multiple websites, repeating the same searches, and sorting through articles. I built Briefly to simplify that routine. Users choose the topics they follow, and the system gathers recent information and organizes it into a concise daily brief.",
        "每天想了解自己关注的领域，往往需要打开多个网站，重复搜索相同的关键词，再从大量信息中筛选值得阅读的内容。我开发「每日简报」，就是想把这个过程简化。用户只需要设置自己关注的主题，系统就会集中整理近期的相关信息，生成一份简洁的每日简报。",
      ),
      tradeoff: t(
        "If I want to revisit a story about a rocket launch, I can open the original article from that day’s brief. The link stays in my archive even after I stop following spaceflight.",
        "比如，想再读一篇关于火箭发射的报道，我可以直接从当天的简报点进原文。即使后来取消了对航天话题的关注，那份简报和原文链接也还在。",
      ),
      alt: t("A stack of blue news pages in orbit", "星轨中的蓝色简报页面"),
    },
    {
      key: "db",
      slug: "concurrent-database-engine",
      title: t("Database Engine", "数据库引擎"),
      tech: "C++ · B+ Tree · WAL",
      subject: t("Database systems", "数据库系统"),
      line: t(
        "A disk-based database with B+ tree indexes, transactions and crash recovery.",
        "用 C++ 实现存储和 B+ 树索引，处理并发事务与故障恢复。",
      ),
      question: t("What survives a database crash?", "数据库突然断电，重启后怎么恢复？"),
      answer: t(
        "A transaction can commit before the modified page reaches disk. I write the changes to a log first. After a restart, the engine can use the checkpoint and log to replay missing updates and roll back unfinished work.",
        "有时候事务已经提交了，改过的数据页还没写回磁盘。这时候断电了怎么办？我先把修改写进日志。重启后，数据库结合检查点和日志，补上已提交的修改，回滚没完成的事务。",
      ),
      tradeoff: t(
        "A durable log adds work at commit time. In return, the engine can defer writing entire data pages and still recover committed changes.",
        "提交事务时要多等一次日志落盘。这样就不必每次都把整个数据页一起写回去，断电后也能找回已经提交的修改。",
      ),
      alt: t("Three violet database disks in orbit", "星轨中的三层紫色数据库磁盘"),
    },
    {
      key: "ai",
      slug: "ai-driven-task-management-system",
      title: t("AI Research", "AI 研究助手"),
      tech: "Python · LangChain · Pinecone",
      subject: t("AI applications", "AI 应用"),
      line: t(
        "A team-built assistant that combines document and web research.",
        "和团队一起做了个研究助手，把文档和网上的资料汇总成一份报告。",
      ),
      question: t("When is an annual report not enough?", "一份年报答不完的问题，怎么查？"),
      answer: t(
        "An annual report tells us what a company disclosed at the time. It can’t tell us what changed last week. We split the question between a document search and a web search, then combined the findings. I worked on summarization, integrations and testing.",
        "年报里能查到公司当时披露了什么，但查不到上周行业里发生了什么。我们把问题拆开，一部分回到文档里找，一部分查网上的近况，最后把结果写进同一份报告。我主要负责文档摘要、工具集成和测试。",
      ),
      tradeoff: t(
        "Splitting up the research gives each question a more relevant source. It also creates a new place for errors, so I tested the individual components and how they work together.",
        "分开查，能给每个问题找到更合适的资料。多接一个工具，数据在传递时就多了一个可能出错的地方，所以我既测单个组件，也测它们接在一起的效果。",
      ),
      alt: t(
        "A network of documents surrounding a central search node",
        "文档环绕着中央的检索节点",
      ),
    },
  ];
}

export type Note = ReturnType<typeof notesFor>[number];
