import PageShell from "../components/pageshell";
import { copy, type Locale } from "../locale";
import { email, phone, linkedin, Icon } from "../components/brand";

export default function Resume({ locale }: { locale: Locale }) {
  const t = (en: string, zh: string) => copy(locale, en, zh);
  return (
    <PageShell locale={locale} path="/resume" title={t("Résumé", "简历")}>
      <article className="resume">
        <a
          className="pill bright resume-pdf"
          href={t("/resumes/Yonghao-Li-Resume.pdf", "/resumes/Yonghao-Li-Resume-ZH.pdf")}
          target="_blank"
          rel="noopener noreferrer"
          type="application/pdf"
          aria-label={t("Print or save PDF (opens in a new tab)", "打印或另存为 PDF（在新标签页打开）")}
        >
          <Icon name="resume" />
          {t("Print or save PDF", "打印或另存为 PDF")}
        </a>
        <h2>{t("Yonghao Li", "李用昊")}</h2>
        <p>
          {t(
            "Permanent Resident · Available for full-time employment immediately · Open to relocation",
            "软件开发工程师 · 后端 / 全栈 / AI 应用开发",
          )}
        </p>
        <div className={locale === "en" ? "cv-contacts cv-contacts--en" : "cv-contacts"}>
          <a href={"mailto:" + email}>{email}</a>
          {locale === "zh" ? (
            <a href="tel:+8615060073011">电话 / 微信 15060073011</a>
          ) : (
            <a href="tel:+17202712922">{phone}</a>
          )}
          <a href="https://yonghao007.github.io/">yonghao007.github.io</a>
          {locale === "en" && (
            <a href={linkedin}>
              <span className="cv-link-url">linkedin.com/in/yonghaoli007</span>
              <span className="cv-link-label">LinkedIn</span>
            </a>
          )}
        </div>
        {locale === "zh" ? <ChineseResume /> : <EnglishResume />}
      </article>
    </PageShell>
  );
}

function EnglishResume() {
  return (
    <>
      <h3>Education</h3>
      <h4>Brown University <span>May 2026</span></h4>
      <p>Master of Science in Computer Science | GPA: 4.00 · Providence, RI</p>
      <p>Relevant Coursework: Database Management Systems, Machine Learning, Data Science, Reintegrating AI</p>
      <h4>Colorado School of Mines <span>May 2024</span></h4>
      <p>Bachelor of Science in Computer Science | GPA: 3.88 · Golden, CO</p>
      <p>Honors/Awards: Dean’s List, Mines PTK Scholarship</p>
      <p>Relevant Coursework: Embedded Systems, Introduction to Linux OS, Software Engineering, Algorithms, Operating Systems</p>
      <h3>Work Experience</h3>
      <h4>Fuzhou Amigo Software Co., Ltd. <span>Fuzhou, China</span></h4>
      <p>Software Developer – Intern · Jun – Aug 2024</p>
      <ul style={{ paddingInlineStart: "1.25em" }}>
        <li>Developed interactive VR applications in Unity using C# and PICO Unity Integration SDK for PICO Neo3 devices.</li>
        <li>Implemented real-time user interactions with head tracking and controller input to support immersive 3D experiences.</li>
        <li>Integrated VR hardware features into application workflows, improving interaction responsiveness and user experience.</li>
        <li>Iterated features through user-focused testing, debugging, and refinement to improve usability and interaction fluidity.</li>
        <li>Packaged, tested, and deployed VR applications onto PICO Neo3 devices for final demonstration and delivery.</li>
      </ul>
      <h3>Projects</h3>
      <h4>AI Topic Daily Brief System <span>Summer 2026</span></h4>
      <ul style={{ paddingInlineStart: "1.25em" }}>
        <li>Developing a full-stack AI application for managing topics and generating daily briefs from recent information.</li>
        <li>Designed a modular architecture using Next.js/React, FastAPI, MongoDB, and external AI/data services.</li>
        <li>Building RESTful APIs and data workflows for topic management, data storage, and content retrieval.</li>
        <li>Integrating LLM APIs and scheduled workflows to generate structured briefs with task tracking and error handling.</li>
      </ul>
      <h4>Database Systems Implementation (Brown University) <span>Fall 2025</span></h4>
      <ul style={{ paddingInlineStart: "1.25em" }}>
        <li>Implemented core components of a disk-oriented database system, including page-based storage, indexing, joins, concurrency control, and recovery.</li>
        <li>Built extendible hash table and B+Tree indexing logic to support efficient lookup, insertion, splitting, and scan operations.</li>
        <li>Developed query processing components including SQL queries, grace hash join logic, and Bloom filter support.</li>
        <li>Implemented concurrency and transaction features using mutexes, RWLocks, fine-grained locking, and deadlock avoidance concepts.</li>
        <li>Added write-ahead logging, rollback, checkpointing, and recovery logic to improve database crash tolerance.</li>
      </ul>
      <h4>Marketing Website Development (Midea) <span>Summer 2025</span></h4>
      <ul style={{ paddingInlineStart: "1.25em" }}>
        <li>Built a responsive promotional website in WordPress by translating provided UI designs into a production-ready implementation.</li>
        <li>Created mobile, tablet, and desktop layouts to ensure consistent user experience and cross-browser compatibility.</li>
        <li>Implemented custom CSS and JavaScript for interactive effects, layout refinement, and brand-aligned presentation.</li>
      </ul>
      <h4>Menu Collection Web App (Colorado School of Mines) <span>Spring 2024</span></h4>
      <ul style={{ paddingInlineStart: "1.25em" }}>
        <li>Developed a responsive full-stack web application that allowed users to browse, explore, and curate restaurant menu information.</li>
        <li>Built dynamic frontend navigation with React and React Router to support multiple restaurant pages and menu views.</li>
        <li>Implemented Express.js backend services with REST-style JSON API endpoints to connect frontend interactions with stored menu data.</li>
        <li>Designed MongoDB data storage for restaurant and menu records, enabling organized data management and efficient retrieval.</li>
        <li>Debugged frontend-backend integration issues and refined UI consistency using modern CSS practices.</li>
      </ul>
      <h4>AI-Driven Task Management System (Analytical Data Systems) <span>Summer 2023</span></h4>
      <ul style={{ paddingInlineStart: "1.25em" }}>
        <li>Contributed to a Python-based AI task management system that automated client query answering, task report generation, document summarization, and information retrieval.</li>
        <li>Conducted early-stage research on autonomous agents, retrieval workflows, and task automation requirements to define system capabilities.</li>
        <li>Integrated LangChain, Pinecone, MongoDB, Google API, BabyAGI, and GPT-3.5 into a unified workflow for task execution and context-aware response generation.</li>
        <li>Implemented document summarization with Pinecone-stored embeddings to improve retrieval quality and support more accurate responses.</li>
        <li>Performed unit and component testing to validate system behavior, debug integration issues, and improve reliability across the project lifecycle.</li>
      </ul>
      <h3>Skills</h3>
      <p><strong>Languages:</strong> Python, Java, C/C++, C#, JavaScript, Bash</p>
      <p><strong>Web Development:</strong> React.js, HTML5, CSS3, Express.js, REST APIs, FastAPI</p>
      <p><strong>Databases &amp; Cloud:</strong> MongoDB, PostgreSQL, MySQL, Redis, AWS, Azure, Vercel</p>
      <p><strong>Tools &amp; Technologies:</strong> Git, GitHub, Linux, Visual Studio Code, Unity, LangChain, Pinecone</p>
      <p><strong>Development Practices:</strong> Object-Oriented Programming, Data Structures and Algorithms, Unit Testing, Debugging, UML, Agile, Test-Driven Development</p>
    </>
  );
}

function ChineseResume() {
  return (
    <>
      <h3>教育背景</h3>
      <h4>布朗大学 (Brown University) ｜2027 美国 QS 排名: 16 <span>2026 年 6 月毕业</span></h4>
      <p>计算机科学硕士 | GPA: 4.00 · 美国·罗德岛州</p>
      <p>相关课程: 数据库管理系统、机器学习、数据科学、人工智能相关课程</p>
      <h4>科罗拉多矿业大学 (Colorado School of Mines) <span>2024 年 5 月毕业</span></h4>
      <p>计算机科学本科 | GPA: 3.88 | 荣誉奖项: Dean’s List, Mines PTK Scholarship · 美国·科罗拉多州</p>
      <p>相关课程: 数据结构与算法、操作系统、软件工程、嵌入式系统、Linux 操作系统</p>
      <h3>工作经历</h3>
      <h4>福州木头软件有限公司 <span>中国·福建福州</span></h4>
      <p>软件开发 – 实习 · 2024.06 – 2024.08</p>
      <ul style={{ paddingInlineStart: "1.25em" }}>
        <li>基于 Unity 和 C# 开发面向 PICO Neo3 设备的交互式 VR 应用，使用 PICO Unity Integration SDK 完成软硬件功能集成，实现可在 VR 设备上运行的三维交互功能。</li>
        <li>实现头部追踪、手柄输入及实时交互功能，将设备输入与三维场景操作相结合，支持用户在沉浸式环境中进行交互。</li>
        <li>参与 VR 应用的功能迭代与调试，排查设备交互、输入响应及场景操作中的问题，改进应用的交互流畅性与使用体验。</li>
        <li>完成应用打包、PICO Neo3 真机部署及功能验证。</li>
      </ul>
      <h3>项目经历</h3>
      <h4>AI 智能资讯简报系统 <span>2026.08 – 至今</span></h4>
      <ul style={{ paddingInlineStart: "1.25em" }}>
        <li>独立设计并搭建智能资讯简报系统，围绕用户关注主题的管理需求，完成从前端输入、后端请求处理到 PostgreSQL 数据库存储的基本流程。</li>
        <li>使用 Next.js、React 和 FastAPI 开发前后端功能，并将后端划分为 API、Service 和 Repository 层，分离接口处理、业务逻辑与数据访问，降低模块间的耦合。</li>
        <li>在现有主题管理功能基础上，规划资讯检索、LLM 内容生成及定时任务模块，为后续实现自动化简报生成预留扩展空间。</li>
      </ul>
      <h4>数据库管理系统核心组件实现 (布朗大学) <span>2025.09 – 2025.12</span></h4>
      <ul style={{ paddingInlineStart: "1.25em" }}>
        <li>完成磁盘式数据库核心组件的开发，实现基于数据页的存储、索引管理、查询处理、并发控制及故障恢复等功能。</li>
        <li>实现可扩展哈希表和 B+ 树索引，支持数据查找、插入及索引扫描，并开发 Grace Hash Join 和 Bloom Filter 等查询组件，完成相关数据访问与查询处理功能。</li>
        <li>使用互斥锁、读写锁及细粒度锁处理多线程访问中的资源竞争问题，并实现预写日志（WAL）、事务回滚及故障恢复机制，支持事务并发执行和异常后的数据恢复。</li>
      </ul>
      <h4>美的品牌营销网站开发 (美的) <span>2025.06 – 2025.07</span></h4>
      <ul style={{ paddingInlineStart: "1.25em" }}>
        <li>根据美的提供的 UI 设计稿，使用 WordPress 完成品牌营销网站开发，将页面设计转化为具备内容展示和交互功能的实际网站。</li>
        <li>使用 CSS 和 JavaScript 实现自定义布局及页面交互效果，根据设计要求调整页面结构、视觉样式和操作细节。</li>
        <li>完成桌面端、平板及移动端的响应式适配，排查不同设备和浏览器下的显示问题，经过功能测试与页面完善后完成最终交付。</li>
      </ul>
      <h4>基于大语言模型的智能任务管理系统 (Analytical Data Systems) <span>2023.06 – 2023.07</span></h4>
      <ul style={{ paddingInlineStart: "1.25em" }}>
        <li>参与开发基于 Python 的智能任务管理系统，实现客户问答、文档摘要、信息检索及任务报告生成等功能，并完成项目最终交付。</li>
        <li>调研 AI Agent 与任务自动化技术，集成 LangChain、GPT-3.5、BabyAGI、MongoDB 及 Google API，构建支持信息检索和自动化任务执行的工作流。</li>
        <li>使用 Pinecone 管理文档向量并实现检索与摘要功能，通过单元测试和组件测试排查系统集成问题，验证各功能模块的正确性。</li>
      </ul>
      <h3>专业技能</h3>
      <p><strong>编程语言：</strong>Python、Java、C/C++/C#、JavaScript/TypeScript、Bash</p>
      <p><strong>前端开发：</strong>React、HTML5、CSS3</p>
      <p><strong>后端开发：</strong>FastAPI、Express.js、RESTful API</p>
      <p><strong>数据库：</strong>PostgreSQL、MySQL、MongoDB、Redis</p>
      <p><strong>AI 开发：</strong>LLM API、LangChain、Pinecone、RAG</p>
      <p><strong>云计算：</strong>AWS、Microsoft Azure</p>
      <p><strong>开发工具：</strong>Git、GitHub、Linux、VS Code、Unity</p>
      <p><strong>软件工程：</strong>单元测试、调试、敏捷开发、测试驱动开发</p>
    </>
  );
}
