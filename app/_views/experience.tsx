import PageShell from "../components/pageshell";
import { copy, type Locale } from "../locale";

export default function ExperiencePage({ locale }: { locale: Locale }) {
  return (
    <PageShell locale={locale} path="/experience"
      title={copy(locale, "Work Experience", "工作经历")}
      intro={copy(locale, "At Handshake AI, I review model responses and work through errors. At Fuzhou Amigo Software, I built VR interactions, tested them on headsets, and prepared applications for delivery.", "在 Handshake AI，我评估模型输出并修正错误。在 Fuzhou Amigo Software 实习期间，我开发 VR 交互、进行头显真机测试，并准备应用交付。")}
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
              copy(locale, "Review responses from different AI models using the criteria defined for each task.", "按照各项任务的评估标准，审核不同 AI 模型的回答。"),
              copy(locale, "Check text and image outputs for accuracy, relevance, and whether they follow the requested instructions.", "检查文本和图像输出是否准确、相关，以及是否符合指令。"),
              copy(locale, "Identify errors and revise responses to address them while meeting the task requirements.", "识别错误并修正回答，确保结果符合任务要求。"),
              copy(locale, "Work with different rubrics and response formats, applying the appropriate quality standards to each evaluation.", "根据不同评分规则和输出格式，采用相应的质量标准。"),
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
              copy(locale, "Built VR applications in Unity with C# and the PICO Unity Integration SDK for PICO Neo3 headsets.", "使用 Unity、C# 和 PICO Unity Integration SDK 为 PICO Neo3 开发 VR 应用。"),
              copy(locale, "Wrote C# scripts for real-time interactions using head tracking and controller input.", "编写 C# 脚本，通过头部追踪和手柄输入实现实时交互。"),
              copy(locale, "Tested applications on the headsets, debugged interaction issues, and refined behavior based on usability testing.", "在头显上进行真机测试，排查交互问题，并根据可用性测试改进应用。"),
              copy(locale, "Packaged, deployed, and validated the applications on PICO Neo3 devices for demonstration and delivery.", "将应用打包部署到 PICO Neo3，并在演示和交付前进行验证。"),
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