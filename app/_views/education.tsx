import Link from "next/link";
import PageShell from "../components/pageshell";
import { copy, localPath, type Locale } from "../locale";

export default function EducationPage({ locale }: { locale: Locale }) {
  const t = (en: string, zh: string) => copy(locale, en, zh);
  return (
    <PageShell
      locale={locale}
      path="/education"
      title={t("Academic Background", "教育背景")}
      intro={t(
        "At Colorado School of Mines, I studied algorithms and operating systems. At Brown, I spent more time on databases, machine learning, and data analysis.",
        "本科时我学了算法和操作系统，读硕士后花了更多时间在数据库、机器学习和数据分析上。",
      )}
    >
      <div className="timeline reading">
        <article>
          <div>
            <small className="kicker">{t("May 2026", "2026 年 5 月")}</small>
            {t("Providence, Rhode Island, USA", "美国罗德岛州普罗维登斯")}
          </div>
          <div>
            <h2>{t("Brown University", "布朗大学")}</h2>
            <h3>{t("Master of Science in Computer Science", "计算机科学硕士")} · GPA 4.00</h3>
            <p>
              {t(
                "At Brown, I studied how databases organize data, process queries, and keep data consistent when transactions run concurrently or a system fails. In machine learning and data science, I learned to choose models, evaluate results, and revisit the assumptions behind an analysis. Both areas taught me to weigh the cost of a solution against how well it works and where it might fail.",
                "在布朗，我学了数据库怎么存数据、怎么查数据，以及多个事务同时运行或遇到故障时怎么保证结果正确。机器学习和数据科学课里，我练习了怎么选模型、验证结果，再回过头看一开始的假设有没有问题。",
              )}
            </p>
            <Link
              className="line-link"
              href={localPath(locale, "/projects/concurrent-database-engine")}
            >
              {t("Database Engine", "数据库引擎")}
            </Link>
          </div>
        </article>
        <article>
          <div>
            <small className="kicker">{t("May 2024", "2024 年 5 月")}</small>
            {t("Golden, Colorado, USA", "美国科罗拉多州戈尔登")}
          </div>
          <div>
            <h2>{t("Colorado School of Mines", "科罗拉多矿业大学")}</h2>
            <h3>{t("Bachelor of Science in Computer Science", "计算机科学学士")} · GPA 3.88</h3>
            <p>
              {t(
                "I studied algorithms, data structures, operating systems, and software design. In software development projects, I learned to break problems into smaller parts, compare the cost of different approaches, and organize code so I could test and change it. Working with Linux and embedded systems showed me how software interacts with hardware when memory and processing power are limited.",
                "本科主要学了数据结构、算法、操作系统和软件设计。做软件开发项目时，我会先把问题拆小，再考虑用哪种数据结构、怎么测试。Linux 和嵌入式系统课也让我接触到软件怎么跟硬件打交道。",
              )}
            </p>
            <p>{t("Dean’s List · Mines PTK Scholarship", "院长荣誉名单 · Mines PTK 奖学金")}</p>
          </div>
        </article>
      </div>
    </PageShell>
  );
}
