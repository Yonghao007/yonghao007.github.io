'use client';

import PageShell from "../components/pageshell";
import { copy, type Locale } from "../locale";

const techStackRows = [
  [
    "Python",
    "C/C++",
    "Java",
    "C#",
    "JavaScript",
    "Go",
    "Bash",
    "OCaml",
    "React",
    "Express",
  ],
  [
    "HTML5",
    "CSS3",
    "REST APIs",
    "WordPress",
    "MongoDB",
    "PostgreSQL",
    "Pinecone",
    "Unity",
    "AWS",
    "Azure",
  ],
  [
    "Git",
    "GitHub",
    "Linux",
    "Jupyter Notebook",
    "Figma",
    "UML",
    "Verilog",
    "MIPS Assembly",
    "SQL",
    "JSON",
  ],
];

export default function AboutPage({ locale }: { locale: Locale }) {
  const interests = [
    copy(locale, "AI applications and document retrieval", "AI 应用与文档检索"),
    copy(locale, "Software testing and debugging", "软件测试与调试"),
    copy(locale, "Full-stack web development", "全栈 Web 开发"),
    copy(locale, "Natural language processing", "自然语言处理"),
    copy(locale, "VR and interactive applications", "VR 与交互应用"),
    copy(locale, "Database storage and concurrency", "数据库存储与并发"),
  ];
  return (
    <PageShell locale={locale} path="/about"
      title={copy(locale, "About Me", "关于我")}
      intro={copy(locale, "I like being able to follow a problem wherever it leads: from something a user sees on screen to the code and data behind it. That curiosity has taken me into web development, AI, and VR.", "我喜欢顺着一个问题一路追下去，从用户在屏幕上看到的现象，到背后的代码和数据。也是这份好奇心让我接触了 Web 开发、AI 和 VR。")}
    >
      <div className="flex flex-col gap-12">
        <section className="border-t border-sky-100/80 pt-8">
          <h2 className="font-serif text-3xl font-semibold text-slate-900">{copy(locale, "A Little About Me", "我的背景")}</h2>
          <p className="mt-5 max-w-4xl text-[1.05rem] leading-8 text-slate-600">
            {copy(locale, "I studied computer science at Colorado School of Mines and went on to earn my master’s at Brown. I’ve enjoyed moving between different kinds of software: a web application has to make sense to the person using it, a VR interaction has to feel right on a headset, and a database has to keep data consistent when several things happen at once. Working across those areas has made me more attentive to how the pieces fit together.", "我在科罗拉多矿业大学读计算机科学本科，之后在布朗大学获得硕士学位。我喜欢尝试不同类型的软件：网页要让人一看就会用，VR 交互要戴上头显才知道是否自然，数据库则要在并发操作时保证数据一致性。这些经历让我更关注系统各部分是怎样配合的。")}
          </p>
          <p className="mt-5 max-w-4xl text-[1.05rem] leading-8 text-slate-600">
            {copy(locale, "AI is a particular interest of mine. I’ve worked on document retrieval and task automation, and I now evaluate model responses at Handshake AI. Seeing where those responses fall short gives me a useful perspective when building with them. I’m looking for a team where I can contribute across the application, learn from other engineers, and keep getting better at the work.", "我尤其关注 AI。我做过文档检索与任务自动化，现在也在 Handshake AI 评估模型输出。了解模型会在哪些地方出错，让我在开发 AI 应用时更有判断力。我希望加入一个能参与应用各环节、和其他工程师一起成长的团队。")}
          </p>
        </section>

        <div className="flex flex-col gap-12">
          <section className="border-t border-sky-100/80 pt-8">
            <h3 className="font-serif text-2xl font-semibold text-slate-900">{copy(locale, "What I Work On", "我关注的方向")}</h3>

            <div className="mt-5 grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
              <ul className="max-w-3xl space-y-3 text-base leading-7 text-slate-600">
                {interests.map((item) => (
                  <li key={item} className="flex gap-3">
                    <span className="mt-3 h-1.5 w-1.5 rounded-full bg-sky-500" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="relative overflow-hidden rounded-[1.75rem] border border-sky-200/70 bg-gradient-to-br from-sky-50 via-white to-cyan-50 p-8">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(56,189,248,0.16),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(59,130,246,0.12),transparent_28%)]" />
                <div className="relative flex min-h-[240px] items-center justify-center">
                  <div className="absolute h-44 w-44 rounded-full border border-sky-200/80" />
                  <div className="absolute h-32 w-32 rounded-full border border-sky-200/70" />
                  <div className="absolute h-20 w-20 rounded-full bg-white/80 shadow-sm" />

                  <span className="absolute left-6 top-6 rounded-full border border-sky-200 bg-white/85 px-3 py-1 text-sm font-medium text-sky-700 shadow-sm">
                    AI
                  </span>
                  <span className="absolute right-6 top-10 rounded-full border border-sky-200 bg-white/85 px-3 py-1 text-sm font-medium text-sky-700 shadow-sm">
                    {copy(locale, "Software", "软件")}
                  </span>
                  <span className="absolute left-10 bottom-10 rounded-full border border-sky-200 bg-white/85 px-3 py-1 text-sm font-medium text-sky-700 shadow-sm">
                    {copy(locale, "Systems", "系统")}
                  </span>
                  <span className="absolute right-8 bottom-8 rounded-full border border-sky-200 bg-white/85 px-3 py-1 text-sm font-medium text-sky-700 shadow-sm">
                    {copy(locale, "Data", "数据")}
                  </span>
                  <span className="rounded-full border border-sky-300 bg-sky-100 px-4 py-2 text-sm font-semibold uppercase tracking-[0.18em] text-sky-700 shadow-sm">
                    {copy(locale, "Focus Areas", "关注领域")}
                  </span>
                </div>
              </div>
            </div>
          </section>

          <section className="border-t border-sky-100/80 pt-8">
            <h3 className="font-serif text-2xl font-semibold text-slate-900">{copy(locale, "Tools I Have Used", "用过的工具与技术")}</h3>
            <div className="mt-5 max-w-full space-y-3 overflow-hidden">
              {techStackRows.map((row, rowIndex) => (
                <div key={rowIndex} className="overflow-hidden">
                  <div
                    className={`tech-marquee flex min-w-max gap-2 ${
                      rowIndex === 1 ? "tech-marquee-reverse" : ""
                    }`}
                  >
                    {[...row, ...row].map((item, index) => (
                      <span
                        key={`${rowIndex}-${item}-${index}`}
                        className="rounded-full border border-sky-200 bg-sky-50 px-3 py-1 text-sm font-medium text-sky-700 whitespace-nowrap"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
      <style jsx>{`
        .tech-marquee {
          animation: tech-scroll 30s linear infinite;
        }
        .tech-marquee-reverse {
          animation-direction: reverse;
        }

        @keyframes tech-scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </PageShell>
  );
}