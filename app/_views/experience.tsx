import PageShell from "../components/pageshell";
import { copy, type Locale } from "../locale";

export default function ExperiencePage({ locale }: { locale: Locale }) {
  const t = (en: string, zh: string) => copy(locale, en, zh);
  return (
    <PageShell
      locale={locale}
      path="/experience"
      title={t("Work experience", "工作经历")}
      intro={t(
        "I built and tested VR apps in Unity during my internship, and I now evaluate AI-generated text and images.",
        "实习时我用 Unity 开发和测试 VR 应用，现在我负责评估 AI 生成的文字和图片。",
      )}
    >
      <div className="timeline reading">
        <article>
          <div>
            <small className="kicker">{t("Apr 2026 – Present", "2026 年 4 月至今")}</small>
            {t("Remote", "远程")}
          </div>
          <div>
            <h2>Handshake AI</h2>
            <h3>{t("AI Fellow", "AI 评估员（AI Fellow）")}</h3>
            <p>
              {t(
                "I review text and image responses from different AI models. I check factual accuracy, look for instructions the model missed, and revise the answers against the criteria for each task.",
                "我会对照每项任务的评分标准，看不同模型生成的文字和图片有没有答偏、漏掉要求，或者把事实说错，再把有问题的地方改过来。",
              )}
            </p>
          </div>
        </article>
        <article>
          <div>
            <small className="kicker">{t("Jun – Aug 2024", "2024 年 6 月至 8 月")}</small>
            {t("Fuzhou, China", "中国福州")}
          </div>
          <div>
            <h2>{t("Fuzhou Amigo Software", "福州木头软件")}</h2>
            <h3>{t("Software Developer Intern", "软件开发实习生")}</h3>
            <p>
              {t(
                "I built VR interactions in Unity with C# and the PICO Unity Integration SDK. I connected head tracking and controller input, tested each interaction on a PICO Neo3, and revised what felt awkward before packaging the app for delivery.",
                "我用 Unity、C# 和 PICO 的 SDK 做 VR 应用。写完头部追踪和手柄交互，就戴上 PICO Neo3 试一遍，找到不顺手的地方再回到 Unity 调整。打包后装到头显上，交付前再测一次。",
              )}
            </p>
          </div>
        </article>
      </div>
    </PageShell>
  );
}
