# NGU2nd-nazotoki
NGU 2nd 前导解密环节部分开源资料

## 目录

- `NGU-QRcode/index.html` —— 部署入口页（连续点击二维码 39 次触发解密动画）
- `NGU-QRcode/app.js` —— 页面逻辑
- `NGU-QRcode/style.css` —— 样式与动画
- `NGU-QRcode/not_project_raputa.png`、`under.png` —— 图层素材
- `NGU-QRcode/_headers` —— Cloudflare Pages 响应头（固定 MIME）
- `NGU-QRcode/index.htm` —— 旧入口，仅做跳转到 `index.html`
- `NGU-QRcode/page-script.js` —— 历史存档（原页面保存下来的完整脚本，含无关的
  WebAuthn/FIDO2 代码），线上页面已不再引用

## Cloudflare Pages 部署

三种方式任选其一，**站点根目录必须是 `NGU-QRcode/` 的内容**，也就是
`index.html`、`app.js`、`style.css`、两张 PNG 与 `_headers` 处于同一层。

### 1. Git 连接（推荐）

Pages 项目设置：

| 项 | 值 |
|---|---|
| Framework preset | `None` |
| Build command | 留空 |
| Build output directory | `NGU-QRcode` |

### 2. 命令行直传

```bash
npx wrangler pages deploy NGU-QRcode --project-name <你的项目名>
```

### 3. 拖拽上传

把 `NGU-QRcode` 文件夹里的**内容**（不是文件夹本身）拖进上传区。

### 自定义域

在 Pages 项目 → Custom domains 里添加 `ngu2nd-qr.mpam-lab.xyz`，Cloudflare 会
自动建好 CNAME（代理状态必须是橙色云）。如果这个子域上还挂了别的东西
（Worker 路由、Access 策略、Transform Rule），先摘掉再测。

## 排错

1. **`/` 返回 404** —— 目录里没有 `index.html`。Pages 只认 `index.html`
   作为目录首页，`index.htm` 不会被当作首页，必须直接访问 `/index.htm`。
2. **脚本报 MIME 或被拒执行** —— 看响应头里的 `content-type`。应为
   `text/javascript`。`_headers` 文件会覆盖成正确值；如果仍不对，说明请求没有
   落到 Pages 静态资源上（被 Worker / Access / 缓存规则接管了）。
3. **控制台报跨源** —— 本页全部使用相对路径，同源加载，正常不会出现 CORS。
   若报错里出现 `cdn-cgi`，是 Cloudflare 的 Bot Fight / JS Detections 注入，
   需要在该子域关掉；若报错里出现 `pages.dev` 或别的域名，说明 HTML 里存在
   指向外部的绝对地址。
4. **点二维码没反应** —— 旧版 `page-script.js` 在 `<head>` 里就执行，此时 DOM
   还没解析，会抛 TypeError，后面的点击事件根本不会绑定。新版已改用
   `index.html` + `app.js`（`defer` + `DOMContentLoaded`）。
