import Link from "next/link";
import PageShell from "../components/pageshell";
import { copy, localPath, type Locale } from "../locale";

export default function AboutPage({ locale }: { locale: Locale }) {
  const t = (en: string, zh: string) => copy(locale, en, zh);
  const interests = [
    t("AI applications and document retrieval", "AI 应用与文档检索"),
    t("Software testing and debugging", "软件测试与调试"),
    t("Full-stack web development", "全栈 Web 开发"),
    t("Natural language processing", "自然语言处理"),
    t("VR and interactive applications", "VR 与交互应用"),
    t("Database storage and concurrency", "数据库存储与并发"),
  ];
  return (
    <PageShell
      locale={locale}
      path="/about"
      title={t("I’m Yonghao Li.", "你好，我是李用昊。")}
      intro={t(
        "I like tracing a problem from what someone sees on screen to the code and data behind it. That curiosity has taken me into web development, AI, and VR.",
        "做一个功能时，我喜欢把整个过程弄明白。比如在网页上点一下按钮，后端收到了什么，数据最后存到了哪里？",
      )}
    >
      <div className="story">
        <aside>
          <h2 className="kicker">{t("Background", "我的经历")}</h2>
          <div className="about-links">
            {[
              ["/education", t("Education", "教育背景")],
              ["/experience", t("Work experience", "工作经历")],
              ["/resume", t("Résumé", "简历")],
            ].map(([path, title]) => (
              <Link className="line-link" href={localPath(locale, path)} key={path}>
                {title}
              </Link>
            ))}
          </div>
          <section aria-labelledby="interests" style={{ marginBlockStart: "2.5rem" }}>
            <h2 className="kicker" id="interests">
              {t("What I work on", "我感兴趣的方向")}
            </h2>
            <div className="reading">
              <ul>
                {interests.map((interest) => (
                  <li key={interest}>{interest}</li>
                ))}
              </ul>
            </div>
          </section>
        </aside>
        <article className="reading">
          <h2>{t("A little about me", "聊聊我自己")}</h2>
          <p>
            {t(
              "I studied computer science at Colorado School of Mines and earned my master’s at Brown. During my VR internship, I’d make a change in Unity, put on the headset, and pick up the controller. Sometimes one awkward movement was enough to send me straight back to the editor.",
              "我本科在科罗拉多矿业大学学计算机，后来去布朗大学读了硕士。我平时喜欢给自己做些小工具，有时候纯粹是因为嫌麻烦。",
            )}
          </p>
          <p>
            {t(
              "I built Briefly because I was tired of running the same searches across a handful of news sites every day. I wanted one page I could skim, with a link to the original story whenever something caught my eye.",
              "Briefly 就是这么来的。以前我每天都要打开好几个网站，挨个儿搜那几个关键词。我就想知道，跟昨天比，今天又有什么新消息？能在一页里看完，碰上感兴趣的再点进去读原文，就够了。",
            )}
          </p>
          <p>
            {t(
              "I also love the night sky. That’s how three of my projects ended up with their own orbits around the planet on the home page.",
              "至于首页为什么有颗星球？因为我挺喜欢星空的。既然是自己的网站，那就给这三个项目各安排一条轨道吧。",
            )}
          </p>
          <h2>{t("Tools I’ve used", "我用过的技术")}</h2>
          <dl className="skills">
            <div>
              <dt>{t("Languages", "编程语言")}</dt>
              <dd>Python · C/C++ · Java · C# · JavaScript · Go · Bash · OCaml · SQL</dd>
            </div>
            <div>
              <dt>{t("Web & applications", "应用开发")}</dt>
              <dd>
                HTML5 · CSS3 · React · Next.js · FastAPI · Express · REST APIs · JSON · WordPress ·
                Unity
              </dd>
            </div>
            <div>
              <dt>{t("Data & infrastructure", "数据与基础设施")}</dt>
              <dd>
                PostgreSQL · MongoDB · Pinecone · AWS · Azure · Linux · Git · GitHub · Docker
                Compose
              </dd>
            </div>
            <div>
              <dt>{t("Design & coursework", "设计与课程工具")}</dt>
              <dd>Figma · UML · Jupyter Notebook · Verilog · MIPS Assembly</dd>
            </div>
          </dl>
        </article>
      </div>
    </PageShell>
  );
}
