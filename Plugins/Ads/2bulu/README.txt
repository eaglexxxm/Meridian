两步路 · oixFlow 去广告与净化插件
制作日期：2026-12-16
来源：用户上传的 8 条 Quantumult X jsonjq-response-body 改写表达式。
不增加其他拦截域名、不访问外网、不读写持久存储、不记录请求内容、不修改账户权益或订阅。

两个版本（只启用其中一个，不要同时启用）
1. 2bulu.oixFlow-JQ.lpx：原生 jq，单文件，无远程 JS 依赖。
   使用 Loon 旧版 response-body-json-jq 写法。其在 oixFlow 是否支持尚待真机验证。
   导入后检查 8 条 Rewrite 是否被识别；若出现“已忽略不兼容内容”，禁用 JQ 版，再使用 JS 版。
2. 2bulu.oixFlow.lpx：兼容脚本版，以 http-response 匹配八个接口，统一执行 dist/2bulu.clean.js。
   语法使用传统 JS（无可选链、无空值合并、无模块、无异步、无依赖）。
   需要能直接下载 JS 内容的 HTTPS Raw 地址。

下载包的目录结构：
2bulu/
  2bulu.oixFlow-JQ.lpx
  2bulu.oixFlow.lpx
  dist/2bulu.clean.js
  README.txt
  TEST-RESULTS.txt
  SHA256SUMS

上传与安装（尚未代上传）
已核实新仓库 eaglexxxm/Meridian 存在 r1 分支。
本包按 Plugins/Ads/2bulu/ 目录配置，请保持此结构；若使用其他目录，统一替换 JS 版中八处 script-path。
将整个 2bulu 文件夹放在 Meridian 仓库 r1 分支下的 Plugins/Ads 中。
对应 URL（只有上传完成后才可访问）：
JQ：
https://raw.githubusercontent.com/eaglexxxm/Meridian/r1/Plugins/Ads/2bulu/2bulu.oixFlow-JQ.lpx
JS：
https://raw.githubusercontent.com/eaglexxxm/Meridian/r1/Plugins/Ads/2bulu/2bulu.oixFlow.lpx
脚本：
https://raw.githubusercontent.com/eaglexxxm/Meridian/r1/Plugins/Ads/2bulu/dist/2bulu.clean.js

测试方法
1. 禁用其他针对同一接口的两步路去广告插件。
2. 启用 MITM，安装并信任 oixFlow 证书，检查三个精确域名：
   helper.2bulu.com
   shop45920354.m.youzan.com
   shop45920354.youzan.com
3. 先导入 JQ 版；如果八条 rewrite 全部加载，先测试该版，无需开启或下载 JS 版。
4. 若 JQ 不兼容，禁用 JQ 版，然后导入 JS 版，检查脚本均正常加载。
5. 强制退出并重新打开两步路，观察开屏、首页导航、个人中心、商城弹窗。
   如果未触发，检查 oixFlow 活动日志是否确实命中指定接口。缓存、应用版本、TLS 或服务端接口变化可能导致部分规则不命中。
   不需要把这些业务域名加入 REJECT。

8 个接口的原规则动作：
- getSplash: infos = []
- adConfig/get: data = {}
- v{版本}/advert/getUniversalAd: data = []
- getAppEntranceConfig: configData 字符串内解析 JSON，只删 8 个指定字段后转回字符串
- v{版本}/home/getNavigationBar: data.columns 排除数值 pageType 6、7
- promote/getAppUserModule: data 排除数值 sort 2 或名称“我的小程序”
- 有赞 pop-config-with-keys.json: data 排除 popType = pop_ad
- 有赞 current-ad.json: data = null

安全保护：
对非对象 JSON 或解析失败的配置保留原始响应；列表中意外出现的非对象项保留。
正常对象数据的改写结果与原始规则一致，不将所有首页或商城接口整体 REJECT。
不对用户原始规则涉及的广告字段外的数据进行主动删除。
JQ 版与 JS 版各自均通过 8 项正常数据测试和 8 项异常数据测试。
两种 QuickJS 测试环境各通过 16 项模拟执行；另测试 3 项不匹配和非 JSON 保护。
所有测试使用本地合成响应，未在真实 oixFlow 或两步路 App 中验证。
