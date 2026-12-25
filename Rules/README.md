# Rules

oixFlow `.arrs` 规则订阅索引。原始规则保持逐字节一致，源仓库不修改。
原始版本：`eaglexxxm/mo@11130451aa736c66d9b7cbfc25646e2a219085bf` / `OixCloud/`。
路由策略为迁移前截图中的设置，需在客户端保持；并非写入规则文件。

| 名称 | 路由 | Raw 订阅地址 | 原始文件 | Git Blob SHA |
| --- | --- | --- | --- | --- |
| Telegram DC - US | 🇺🇸 US | https://raw.githubusercontent.com/eaglexxxm/Meridian/r1/Rules/Proxy/Telegram/Telegram-DC-US.arrs | Telegram-DC-US.arrs | `4d28d1bb94b2f319499a4020b56b08108d788eae` |
| Telegram DC - SG | 🇸🇬 SG | https://raw.githubusercontent.com/eaglexxxm/Meridian/r1/Rules/Proxy/Telegram/Telegram-DC-SG.arrs | Telegram-DC-SG.arrs | `778e77634a357f8db292e15bf0a5e5cee07dfe1a` |
| Telegram DC - EU | 🇪🇺 EU | https://raw.githubusercontent.com/eaglexxxm/Meridian/r1/Rules/Proxy/Telegram/Telegram-DC-EU.arrs | Telegram-DC-EU.arrs | `b0ce188a040cbc1f89c1be060f2a904281aac667` |
| Telegram General | 代理 | https://raw.githubusercontent.com/eaglexxxm/Meridian/r1/Rules/Proxy/Telegram/Telegram-General.arrs | Telegram-General.arrs | `69a9197198ce17a958109ae084d9a70a717fcae3` |
| Proxy General | 代理 | https://raw.githubusercontent.com/eaglexxxm/Meridian/r1/Rules/Proxy/Proxy-General.arrs | Proxy-General.arrs | `a9378546b7a60a53f025753fb3c0a286282fb27a` |
| Reject - Sukka Mini | 拒绝 | https://raw.githubusercontent.com/eaglexxxm/Meridian/r1/Rules/Reject/Reject-Sukka/Reject-Sukka-Mini.arrs | Reject-Sukka-1205-Mini.arrs | `f4a9f5230c8039cd392dd6113ccb1b601222545a` |
| Meta（Meta / Muse AI + Facebook + Instagram） | 🇯🇵 JP | https://raw.githubusercontent.com/eaglexxxm/Meridian/r1/Rules/Proxy/AI/Meta-Muse-AI.arrs | Meta-Muse-AI.arrs | `cf58d1047ba4cdfc1e2a36a9034386adb50887e8` |
| AI 合集 | 代理 | https://raw.githubusercontent.com/eaglexxxm/Meridian/r1/Rules/Proxy/AI/AI-Collection.arrs | AI-Collection.arrs | `e01cb736422934c7d5fc82f7851d3fcb3ae76153` |
| Apple Intelligence | 代理 | https://raw.githubusercontent.com/eaglexxxm/Meridian/r1/Rules/Proxy/AI/Apple-AI.arrs | Apple-AI.arrs | `774072fe89afc9a6706a05c8b6dbac30928f22a9` |
| Google AI (Gemini / Bard) | 🇺🇸 US | https://raw.githubusercontent.com/eaglexxxm/Meridian/r1/Rules/Proxy/AI/Google-AI-Gemini.arrs | Google-AI-Gemini.arrs | `0ee91616ba48af3c9914e58a9dff2fdfad03ee13` |

## 第三方直订（不迁移）

- PayPal（🇺🇸 US）：https://raw.githubusercontent.com/chikacya/anywhere-rules/main/rules/common/PayPal.arrs

## 维护说明

- 2026-12-25：Facebook（原第三方订阅）与 Instagram 已并入 `Meta-Muse-AI.arrs`，原订阅地址不变。可在客户端停用独立 Facebook 订阅和重复的 Instagram 内置规则；统一规则集保持原策略。Facebook 来源：[chikacya/anywhere-rules](https://github.com/chikacya/anywhere-rules/blob/main/rules/common/Facebook.arrs)。

- `Reject-Sukka-Mini.arrs` 对应原始 `Reject-Sukka-1205-Mini.arrs`，仅移除文件名中的日期，便于长期订阅。
- 若客户端规则按顺序首次匹配，Telegram 地区 DC 规则应置于 Telegram General 前；AI 专用规则应置于 AI 合集和通用代理规则前。
- 更新间隔可沿用原设置（3 天）。
