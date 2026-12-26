import Link from "next/link";
import { copy, localPath, type Locale } from "../locale";
import { Brand, Icon, email, github, linkedin, phone } from "./brand";

export default function Footer({ locale }: { locale: Locale }) {
  const t = (en: string, zh: string) => copy(locale, en, zh);
  return (
    <footer className="night contact" id="contact">
      <div className="wrap">
        <div className="contact-main">
          <div>
            <h2>{t("Get in touch", "联系我")}</h2>
            <p>
              {t(
                "I’m open to software engineering roles.",
                "我正在找软件开发的工作，也欢迎聊聊我的项目。",
              )}
            </p>
          </div>
          <div className="address">
            <a href={"mailto:" + email} aria-label={t("Send email to ", "发送邮件至 ") + email}>
              <Icon name="mail" />
              {email}
            </a>
            <a
              href={"tel:" + phone.replace(/[^+\d]/g, "")}
              aria-label={t("Call ", "拨打电话 ") + phone}
            >
              <Icon name="phone" />
              {phone}
            </a>
          </div>
        </div>
        <div className="base">
          <Brand locale={locale} />
          <small>© 2027 {t("Yonghao Li", "李用昊")}</small>
          <a href={github}>GitHub</a>
          <a href={linkedin}>LinkedIn</a>
          <Link href={localPath(locale, "/resume")}>{t("Résumé", "简历")}</Link>
        </div>
      </div>
    </footer>
  );
}
