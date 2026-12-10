import PageShell from "../components/pageshell";
import { copy, type Locale } from "../locale";

export default function EducationPage({ locale }: { locale: Locale }) {
  return (
    <PageShell locale={locale} path="/education"
      title={copy(locale, "Academic Background", "教育背景")}
      intro={copy(locale, "At Mines, I built a foundation in how computers and software work. At Brown, I went deeper into data, machine learning, and the decisions behind reliable systems.", "本科阶段，我打下了计算机系统与软件开发的基础。硕士阶段，我进一步学习了数据、机器学习，以及如何设计可靠的系统。")}
    >
      <div className="relative ml-4 border-l border-sky-200 pl-8">
        <div className="relative mb-14">
          <div className="absolute -left-[2.15rem] top-2 h-4 w-4 rounded-full border-4 border-white bg-sky-500" />
          <div className="grid gap-6 border-b border-sky-100 pb-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-sky-600">
                {copy(locale, "Brown University", "布朗大学")}
              </p>
              <h3 className="mt-3 font-serif text-3xl font-semibold text-slate-900">
                {copy(locale, "Master of Science in Computer Science", "计算机科学硕士")}
              </h3>
              <p className="mt-3 text-base text-slate-700">
                {copy(locale, "Deepened my understanding of how databases organize data, process queries, and maintain consistency under concurrent access and failures. Machine learning and data science coursework taught me to reason about model selection, evaluate results, and examine the assumptions behind an analysis. Across these subjects, I learned to weigh efficiency, correctness, and the limits of a given approach.", "深入学习数据库如何组织数据、处理查询，并在并发访问或故障时保持一致性。机器学习和数据科学课程让我学会选择模型、评估结果，并检验分析背后的假设。我也学会了在效率、正确性和方法本身的局限之间做取舍。")}
              </p>
            </div>

            <div className="space-y-3 lg:pt-1">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-sky-600">
                {copy(locale, "May 2026", "2026 年 5 月")}
              </p>
              <p className="text-sm text-slate-500">{copy(locale, "Providence, Rhode Island, USA", "美国罗德岛州普罗维登斯")}</p>
              <p className="text-sm text-slate-500">GPA: 4.00</p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -left-[2.15rem] top-2 h-4 w-4 rounded-full border-4 border-white bg-cyan-500" />
          <div className="grid gap-6 pb-2 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-sky-600">
                {copy(locale, "Colorado School of Mines", "科罗拉多矿业大学")}
              </p>
              <h3 className="mt-3 font-serif text-3xl font-semibold text-slate-900">
                {copy(locale, "Bachelor of Science in Computer Science", "计算机科学学士")}
              </h3>
              <p className="mt-3 text-base text-slate-700">
                {copy(locale, "Built a foundation in algorithms, data structures, operating systems, and software design. Learned to break problems into smaller parts, analyze computational costs, and organize code so it can be tested and changed. Linux and embedded systems coursework helped me understand how software interacts with hardware and works within resource constraints.", "打下了算法、数据结构、操作系统和软件设计的基础。我学会拆解问题、分析计算开销，并写出便于测试和修改的代码。Linux 和嵌入式系统课程也让我理解了软件如何与硬件交互，并在资源受限的条件下运行。")}
              </p>
            </div>

            <div className="space-y-3 lg:pt-1">
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-sky-600">
                {copy(locale, "May 2024", "2024 年 5 月")}
              </p>
              <p className="text-sm text-slate-500">{copy(locale, "Golden, Colorado, USA", "美国科罗拉多州戈尔登")}</p>
              <p className="text-sm text-slate-500">GPA: 3.88</p>
              <p className="text-sm italic text-slate-500">{copy(locale, "Dean’s List, Mines PTK Scholarship", "院长荣誉名单、Mines PTK 奖学金")}</p>
            </div>
          </div>
        </div>
      </div>
    </PageShell>
  );
}