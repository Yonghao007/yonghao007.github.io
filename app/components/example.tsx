"use client";
import { useState } from "react";
import { copy, type Locale } from "../locale";

export default function Example({ name, locale }: { name: string; locale: Locale }) {
  const t = (en: string, zh: string) => copy(locale, en, zh);
  const [step, setStep] = useState(0);
  const states =
    name === "brief"
      ? [
          {
            values: [
              t("Spaceflight", "航天"),
              t("Monday’s brief", "周一简报"),
              t("2 source links", "2 条原文链接"),
            ],
            text: t(
              "A brief about spaceflight is already in the archive. What happens when you delete its topic?",
              "周一生成的航天简报已经存进历史记录。现在把“航天”这个话题删掉试试。",
            ),
            action: t("Delete sample topic", "删除示例话题"),
          },
          {
            values: [
              t("Removed", "已删除"),
              t("Monday’s brief", "周一简报"),
              t("2 source links", "2 条原文链接"),
            ],
            text: t(
              "The schedule stops. Monday’s brief still has the original topic name and both links.",
              "后续的定时任务停了。周一的简报还在，话题名和两条原文链接也都保留了下来。",
            ),
            action: t("Reset example", "重置示例"),
          },
        ]
      : name === "db"
        ? [
            {
              values: ["42", "42", t("Checkpoint", "检查点")],
              text: t(
                "The counter is 42 in memory and on disk. Commit a change to 43.",
                "内存和磁盘上的计数都是 42。现在把它改成 43 并提交。",
              ),
              action: t("Commit 43", "提交 43"),
            },
            {
              values: ["43", "42", t("43 committed", "43 已提交")],
              text: t(
                "The log is durable but the data page still holds 42. Cut power before the database writes that page.",
                "提交记录已经写进日志，但磁盘上的数据页还是 42。试试在这一刻断电。",
              ),
              action: t("Simulate power loss", "模拟断电"),
            },
            {
              values: [t("Lost", "已丢失"), "42", t("43 committed", "43 已提交")],
              text: t(
                "Memory is gone. The old page and the committed change in the log both survived.",
                "内存里的内容没了。磁盘上的旧数据页和提交日志都留了下来。",
              ),
              action: t("Restart and replay log", "重启并重放日志"),
            },
            {
              values: ["43", "43", t("Replayed", "已重放")],
              text: t(
                "Recovery reapplied the committed update. After flushing the recovered page, both copies read 43.",
                "恢复时重新应用已提交的修改，再把恢复后的数据页写回磁盘。两边的值都是 43。",
              ),
              action: t("Reset example", "重置示例"),
            },
          ]
        : [
            {
              values: [
                t("Annual report", "公司年报"),
                t("Not checked", "未查询"),
                t("Partial", "不完整"),
              ],
              text: t(
                "Which business risks have changed since the annual report? The document search can only surface risks disclosed at filing.",
                "年报发布后，公司的经营风险有什么变化？查年报只能找到当时披露的风险。",
              ),
              action: t("Add a web search step", "加入网页检索步骤"),
            },
            {
              values: [
                t("Annual report", "公司年报"),
                t("Recent articles", "近期新闻"),
                t("Two sources", "两类来源"),
              ],
              text: t(
                "The web research step looks for recent developments. The summary can now distinguish the company’s disclosures from subsequent reporting.",
                "让另一个检索工具查近期新闻。这样汇总时就能把公司当时披露的风险和后来报道的新变化分开。",
              ),
              action: t("Reset example", "重置示例"),
            },
          ];
  const labels =
    name === "db"
      ? [t("Memory", "内存"), t("Disk page", "磁盘数据页"), t("Log", "日志")]
      : name === "brief"
        ? [t("Following", "关注中"), t("Archive", "历史记录"), t("Sources", "来源")]
        : [t("Document", "文档"), t("Web", "网络"), t("Report", "报告")];
  const active = states[step];
  return (
    <div className="experiment">
      <h3>{t("Interactive example", "交互示例")}</h3>
      <div aria-live="polite" aria-atomic="true">
        <dl>
          {labels.map((label, i) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd
                key={active.values[i]}
                className={step && states[step - 1].values[i] !== active.values[i] ? "changed" : ""}
              >
                {active.values[i]}
              </dd>
            </div>
          ))}
        </dl>
        <p>{active.text}</p>
      </div>
      <button className="pill bright" onClick={() => setStep((step + 1) % states.length)}>
        {active.action}
      </button>
      <small>{t("Local simulation with sample data.", "使用示例数据在页面内模拟。")}</small>
    </div>
  );
}
