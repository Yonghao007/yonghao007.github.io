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
          <h2>{t("A little about me", "我做过什么")}</h2>
          <p>
            {t(
              "I studied computer science at Colorado School of Mines and went on to earn my master’s at Brown. I’ve enjoyed moving between different kinds of software. In a web app, I want the next step to be clear to the person using it. In a database, I want the data to stay consistent when several transactions run at once. During my VR internship, I’d try out the interactions I built in Unity on a PICO headset to see how they felt with a controller.",
              "我本科在科罗拉多矿业大学读计算机科学，后来到布朗大学读硕士。读书时我做过 Web 应用，也写过数据库的存储和索引。实习做 VR 的时候，我会把 Unity 里的交互放到 PICO 头显上试一遍，看看用手柄操作时顺不顺手。",
            )}
          </p>
          <p>
            {t(
              "On a team project, I worked on document summarization, retrieval, and task automation. At Handshake AI, I check model responses for factual errors and missed instructions. One question I keep coming back to is whether I can trace an answer to its source. In Briefly, my news digest app, I check that each citation points to an article in the current batch before saving the brief.",
              "我之前在一个团队项目里做过文档摘要，也参与了任务自动化和检索工具的集成。在 Handshake AI 做评估时，我会看模型有没有答偏、漏掉要求，或者把事实说错。做新闻简报工具 Briefly 时，我也加了一步检查，保存前先确认每条引用都能对应到这次选出的文章。",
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
