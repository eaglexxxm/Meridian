# Apple News 联合版（2026-12-18）

与同目录 Apple-Direct.sgmodule 同时启用。苹果直连 v8.1 保持原样，负责 10 条共同广告域名规则；News 模块只负责正文双语翻译和动态广告清理。禁止同时启用两种 News 格式。

- Apple-News.amod：oixFlow / Anywhere 原生适配测试版，内嵌 JS、单独图标、简繁/引擎/排版参数。不支持 Surge 的指定翻译出口策略和按域名匹配 QUIC 拦截；如正文经 QUIC 不触发，请在客户端单独设置对应拦截（仅 c.apple.news）。兼容层不修改响应头；由原生宿主处理正文 framing。翻译请求遵循宿主网络路径。
- Apple-News.sgmodule：Surge 兼容版，保留上游 QUIC 拦截、四个参数与原始脚本引擎设置。需要支持二进制响应脚本的客户端。
- AppleNewsBilingual.v3.js：原始 JS，未修改；AMOD 转换时仅在内嵌脚本中禁用宿主不支持的正延时 JavaScript timer，使用宿主的 HTTP 超时。
- 原作者：Hey-sayiwanna；来源：https://github.com/Hey-sayiwanna/Surge-Modules/tree/main/AppleNews 。原始 JS blob: d115baf20efd349bfc4d6e90ec61ce1b588221c8。
- 原生转换使用 pickrui/anywhere-converter；本地模拟 zlib ANF 正文、翻译成功与翻译失败广告清理已通过。真实 iOS / oixFlow 网络下仍需验证。翻译会向微软或谷歌发送正文中的文字。
