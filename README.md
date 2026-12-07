# ✂️ Kündigungshelfer：德国 · 奥地利 · 瑞士合同快速解约

纯静态网站，可直接部署到 GitHub Pages。不需要构建步骤，不需要后端。

在线地址：https://shikanokotan.github.io/kuendigen/ （英文：`/en/`，指定国家：`?country=at` / `?country=ch`）

- **三个国家**：🇩🇪 德国、🇦🇹 奥地利、🇨🇭 瑞士——每个国家有自己的期限规则、形式要求（要不要签名 / 挂号信）、服务商数据库和信件措辞（瑞士用 ss 代替 ß、LSV 代替 SEPA、DSG 代替 DSGVO、奥地利用 §11 FAGG 撤回）

- **17 类合同**：手机、宽带、电/气、健身房、流媒体、报刊、保险、车险、医保、银行、协会、租房、劳动合同、广播费（GEZ）、BahnCard/德国票、其他
- **解约信生成**：符合 DIN 5008 格式的德语信件，支持普通解约、特别解约（涨价、搬家 §60 TKG、网速不足 §57 TKG、保费上涨、理赔、疾病、死亡等）以及 14 天撤回（Widerruf）
- **不用任何 API Key**：打开网页、填好信息，就能直接下载 PDF
- **一键发送 Email**：可以用 Email 解约时，会显示醒目的“📧 发送 Email”按钮，自动打开邮箱，收件人、主题和完整解约信都已填好；也可以用 Gmail / Outlook.com 网页版发送，手机上还能直接分享 PDF
- **导出**：PDF（jsPDF，带折痕标记）、复制、打印、日历提醒（.ics）、电子签名（仅限 Textform）
- **明确告诉你要不要寄挂号信**：
  - 🔴 **法定书面形式**（租房 §568 BGB、劳动合同 §623 BGB）：必须寄亲笔签名原件，Email/PDF/传真无效。推荐 Einwurf-Einschreiben 加证人，或当面递交
  - 🟠 **签名信更稳妥**：2016 年 10 月前的旧合同、协会章程、广播费注销，或截止日临近
  - 🟢 **Textform 即可**（2016 年 10 月后的消费者合同，§309 Nr. 13 BGB）：Email、PDF 或解约按钮（§312k BGB）都有效，不需要挂号信
- **期限计算器**：最低期限、按月续约（2022 年 3 月 1 日起签订的合同 / TKG）、按年续约、租房第 3 个工作日规则（已排除全国法定节假日）、劳动合同 15 日/月底规则、GKV 2 个完整月、车险 11 月 30 日
- **查找解约地址**（都不需要 API Key）：
  1. 内置数据库（约 25 家常见服务商），每条标注来源、可信度（官方 / 第三方）和核实日期
  2. **Wikidata**：无需配置，自动找到公司官网和 Impressum 链接
  3. **CORS 代理**（已内置，Cloudflare Worker）：自动搜索并抓取官网的 Impressum / Kontakt / Kündigung 页面，提取地址、邮箱、传真和解约链接，点击即可填入
  4. 一键 Google / DuckDuckGo 搜索链接
- 中文 / 德文界面切换，浅色/深色主题自适应，适配手机
- **隐私**：所有数据都只在浏览器里处理；个人信息只有在你勾选后才保存在本机 localStorage 中

## 部署到 GitHub Pages

```bash
cd kuendigen
git init && git add . && git commit -m "Kündigungshelfer"
git branch -M main
git remote add origin https://github.com/<你的用户名>/kuendigen.git
git push -u origin main
```

然后在 GitHub 仓库的 **Settings → Pages → Build and deployment** 中，Source 选 “Deploy from a branch”，Branch 选 `main`、目录 `/ (root)`。
大约一分钟后即可访问：`https://<你的用户名>.github.io/kuendigen/`

本地预览（ES 模块无法通过 `file://` 加载，需要本地服务器）：

```bash
python3 -m http.server 8765
```

## CORS 代理（自动抓取官网地址）

浏览器不能直接读取其他网站的内容（CORS 限制），所以地址抓取需要经过一个小代理。代理代码在 `worker/` 目录，已部署到 Cloudflare Workers 免费套餐：

- 地址：`https://kuendigen-proxy.suraimu.workers.dev`（写在 `js/app.js` 的 `DEFAULT_PROXY` 里，网站默认使用）
- 只响应来自 `https://shikanokotan.github.io` 和本地 `localhost:8765` 的请求（`ALLOWED_ORIGINS`），只允许 GET、只返回 HTML/文本、最大 2 MB，并禁止访问内网地址
- 免费套餐每天 10 万次请求，一次搜索大约 8–15 次请求

修改后重新部署：

```bash
cd worker
npx wrangler deploy
```

如果你 fork 了这个网站，请把自己的 Pages 域名加进 `worker/cors-proxy.js` 的 `ALLOWED_ORIGINS`，部署自己的 Worker，然后改 `DEFAULT_PROXY`（或在网站 ⚙️ 设置里填写）。

## 文件结构

```
index.html          页面结构
css/style.css       样式（含打印样式）
js/app.js           界面逻辑
js/data.js          合同类型、法律规则、特别解约理由、服务商数据库
js/rules.js         期限计算 + 送达方式判断（红/橙/绿）
js/letter.js        德语解约信生成
js/pdf.js           PDF 导出（DIN 5008）
js/search.js        地址搜索（本地 / Wikidata / 代理抓取）
js/countries.js     奥地利 / 瑞士的类别覆盖规则和服务商
js/verdict-dach.js  奥地利 / 瑞士的送达方式判断
js/i18n.js          中文 / 德文文案
worker/cors-proxy.js Cloudflare Worker 代理
worker/wrangler.toml Worker 部署配置
```

## 更新服务商数据库

编辑 `js/data.js` 里的 `PROVIDERS`。`conf` 字段：`official` 表示信息来自服务商自己的网站或文件，`community` 表示多个第三方来源一致但未经官方确认。请务必填写 `sources` 和 `verified`。

## 免责声明

本工具不构成法律建议。法律信息截至 2026 年 12 月（奥地利、瑞士部分基于公开的官方与咨询机构资料整理，尤其值得自行核实）。服务商地址可能变动，请始终以最新账单或合同确认书上的地址为准。
