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
          <h2>{t("A little about me", "关于我")}</h2>
          <p>
            {t(
              "I earned my bachelor’s degree at Colorado School of Mines and my master’s at Brown University, both in computer science.",
              "我本科就读于科罗拉多矿业大学，之后在布朗大学完成了计算机科学硕士学位。",
            )}
          </p>
          <p>
            {t(
              "I like building software that’s useful and fun to use. When I’m using an app, I often catch myself wondering, “Could I do this in one step?” Sometimes that question turns into a project of my own. I love seeing a vague idea take shape, one small change at a time, until I have something I can actually use.",
              "我一直很喜欢开发一些实用又有意思的软件。平时在使用各种网站和应用时，我经常会想，如果这里多一个功能，或者换一种实现方式，使用起来会不会更方便？有时候，一个很小的想法就能让我产生自己动手做一个应用的兴趣。我也很享受把一个最初只有模糊概念的想法，一点点变成真正可以使用的产品的过程。",
            )}
          </p>
          <p>
            {t(
              "I’ve built web apps, worked on database systems and AI tools, and helped develop VR applications during an internship. Testing my code with a headset and controller gave me a new appreciation for how much a small change can affect the way software feels to use.",
              "从 Web 应用、数据库系统到 AI 应用，我尝试过不同方向的项目，也曾在实习期间参与 VR 应用的开发。这些经历让我有机会接触不同的技术，也让我对软件开发有了更多自己的理解。",
            )}
          </p>
          <p>
            {t(
              "Lately, I’ve been exploring where AI can help with everyday tasks. I’m especially interested in features that take the busywork out of a routine and make it a little more enjoyable.",
              "最近我对 AI 在日常生活中的实际应用尤其感兴趣。我希望能把 AI 融入自己开发的软件中，让一些原本繁琐的事情变得简单，也给日常生活带来一些新的乐趣。",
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
