# Po0 防火墙自动加白 · oixFlow 适配版 V1

仅用于自己管理且已开通 Po0 防火墙的 VPS，非通用代理优化模块。不需要 MITM，不改变原有广告过滤规则。

## 1. 确认直连
在代理规则中导入：
```
https://raw.githubusercontent.com/eaglexxxm/Meridian/r1/Rules/Direct/Po0-Firewall-Direct.arrs
```
路由到「直连」，排列在通用代理及兜底规则前。若脚本请求由客户端自身独立发出，仍须确认 API 实际观察到的是本机公网出口而非代理节点。

## 2. 创建自动化
在 oixFlow 设置 → 自动化中新建任务。若版本支持远程脚本地址，填写：
```
https://raw.githubusercontent.com/eaglexxxm/Meridian/r1/Plugins/Tools/Po0/Po0-Firewall.js
```
若仅支持源码编辑，则复制上述文件的完整源码。

- 名称：Po0 防火墙自动加白
- API：Surge
- 参数：`tokens=pgnfw_你的实际Token`，仅在本机填写。
- 超时：60 秒（为多个网络请求和重试预留余量）。
- 首次触发：手动运行，确认日志中的成功数量和 Po0 控制台实际加入的出口网段。
- 验证后开启：每 10 分钟一次；若界面支持 cron，原模块为 `3,13,23,33,43,53 * * * *`。若版本提供合适的网络切换事件，可启用该触发；具体事件名称以设备界面为准。VPN 断开期间不会运行。

多台机器的 Token 用逗号分隔。固定槽位可加 @0 到 @4；一般移动设备建议不固定。同一 Token 不应重复配置；固定槽位会替换该槽位原有 IP，未固定条目满额时会发生 FIFO 淘汰。

## 3. 说明
- 保留主备 API、失败重试、C 段匹配、多 Token、固定槽位、状态变化通知及本地状态记录。
- 不迁移 Surge Panel；采用本地日志和通知代替，不将 cron 错当成 HTTP 重写。AMOD 未确认可以原生导入自动化任务，因此独立配置。
- 不在源码、脚本主动输出的日志或持久化状态中保存 Token。Po0 API 将 Token 放在 HTTPS 的 URL 路径中，客户端活动/抓包记录可能显示完整请求 URL，请勿分享这类记录或带参数的配置备份。不要向仓库提交 Token。
- 上游： https://github.com/w0ven/po0fw （MIT）；Po0 API 行为以产品当前文档为准。
- 已通过本地 JS 语法检查与模拟响应测试，尚未使用真实 Token 在设备上执行或修改白名单。
