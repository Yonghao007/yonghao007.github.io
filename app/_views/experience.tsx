import PageShell from "../components/pageshell";
import { copy, type Locale } from "../locale";

export default function ExperiencePage({ locale }: { locale: Locale }) {
  return (
    <PageShell locale={locale} path="/experience"
      title={copy(locale, "Work Experience", "工作经历")}
      intro={copy(locale, "At Handshake AI, I review model responses and work through errors. At Fuzhou Amigo Software, I built VR interactions, tested them on headsets, and prepared applications for delivery.", "我在 Handshake AI 看模型的回答哪里不对，也在福州实习时用 Unity 写过 VR 交互。")}
    >
      <div className="space-y-6">
        {/* Handshake AI */}
        <div className="rounded-[2rem] border border-sky-200/70 bg-white/75 p-8 shadow-lg shadow-sky-100">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="font-serif text-3xl font-semibold text-slate-900">
                {copy(locale, "AI Fellow", "AI 评估员（AI Fellow）")}
              </h2>
              <p className="mt-1 text-base font-medium text-slate-700">
                Handshake AI
              </p>
            </div>

            <div className="font-mono text-sm font-medium text-sky-700">
              {copy(locale, "Apr 2026 – Present · Remote", "2026 年 4 月至今 · 远程")}
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {[
              copy(locale, "Review responses from different AI models using the criteria defined for each task.", "按每个任务的评分标准，检查不同模型给出的回答。"),
              copy(locale, "Check text and image outputs for accuracy, relevance, and whether they follow the requested instructions.", "看文字和图片有没有答偏、漏掉要求，或者把事实说错。"),
              copy(locale, "Identify errors and revise responses to address them while meeting the task requirements.", "把有问题的回答改到符合原来的要求。"),
              copy(locale, "Work with different rubrics and response formats, applying the appropriate quality standards to each evaluation.", "遇到不同的任务，会按对应的规则和格式来评。"),
            ].map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-sky-100 bg-sky-50/70 p-4 text-base leading-7 text-slate-700"
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        {/* Fuzhou Amigo Software */}
        <div className="rounded-[2rem] border border-sky-200/70 bg-white/75 p-8 shadow-lg shadow-sky-100">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="font-serif text-3xl font-semibold text-slate-900">
                {copy(locale, "Software Developer Intern", "软件开发实习生")}
              </h2>
              <p className="mt-1 text-base font-medium text-slate-700">
                Fuzhou Amigo Software Co., Ltd.
              </p>
            </div>

            <div className="font-mono text-sm font-medium text-sky-700">
              {copy(locale, "Jun - Aug 2024 · Fuzhou, China", "2024 年 6 月至 8 月 · 中国福州")}
            </div>
          </div>

          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {[
              copy(locale, "Built VR applications in Unity with C# and the PICO Unity Integration SDK for PICO Neo3 headsets.", "用 Unity、C# 和 PICO 的 SDK 做能在 Neo3 头显上运行的 VR 应用。"),
              copy(locale, "Wrote C# scripts for real-time interactions using head tracking and controller input.", "写 C# 脚本，让应用能跟着头部动作和手柄输入做出反应。"),
              copy(locale, "Tested applications on the headsets, debugged interaction issues, and refined behavior based on usability testing.", "戴上头显实际跑一遍，找到不顺手的交互再回到 Unity 调整。"),
              copy(locale, "Packaged, deployed, and validated the applications on PICO Neo3 devices for demonstration and delivery.", "打包后装到 PICO Neo3 上，演示和交付前再测一遍。"),
            ].map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-sky-100 bg-sky-50/70 p-4 text-base leading-7 text-slate-700"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </PageShell>
  );
}
