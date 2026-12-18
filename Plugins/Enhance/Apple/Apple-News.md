# Apple News 联合版（2026-12-18）

与同目录 Apple-Direct.sgmodule 同时启用。苹果直连 v8.1 保持原样，负责 10 条共同广告域名规则；News 模块只负责正文双语翻译和动态广告清理。禁止同时启用两种 News 格式。

- Apple-News.amod：oixFlow / Anywhere 原生适配测试版，内嵌 JS、单独图标、简繁/引擎/排版参数。不支持 Surge 的指定翻译出口策略和按域名匹配 QUIC 拦截；如正文经 QUIC 不触发，请在客户端单独设置对应拦截（仅 c.apple.news）。兼容层不修改响应头；由原生宿主处理正文 framing。翻译请求遵循宿主网络路径。
- Apple-News.sgmodule：V3.2，原订阅地址不变。修正 Surge 三花括号参数占位符，改用 JSC（原脚本有文本编码器 fallback），保留 QUIC、四个参数、二进制响应及全部原始 JS。oixFlow 是否能导入二进制 Surge 脚本仍待实机确认。
- Apple-News.lpx：V3.2，针对 oixFlow 的 Loon 兼容格式，显式传入四个参数对象，保留二进制脚本及 QUIC 路由。建议优先导入此版；若客户端忽略 QUIC 条目，需要另行配置对应的 QUIC 拦截。实际脚本请求策略与二进制响应写回能力仍需实机验证。
- AppleNewsBilingual.v3.js：原始 JS，未修改；AMOD 转换时仅在内嵌脚本中禁用宿主不支持的正延时 JavaScript timer，使用宿主的 HTTP 超时。
- 原作者：Hey-sayiwanna；来源：https://github.com/Hey-sayiwanna/Surge-Modules/tree/main/AppleNews 。原始 JS blob: d115baf20efd349bfc4d6e90ec61ce1b588221c8。
- 原生转换使用 pickrui/anywhere-converter；本地模拟 zlib ANF 正文、翻译成功与翻译失败广告清理已通过。真实 iOS / oixFlow 网络下仍需验证。翻译会向微软或谷歌发送正文中的文字。
