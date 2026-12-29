# FMD 数据处理工作台（独立版）

基于 React、TypeScript 与 Vite 的纯前端应用。Excel 文件在浏览器本地读取、处理和导出，不依赖妙搭 / Lark APAAS 登录、权限接口或平台后端。

## 本地运行

需要 Node.js 22+ 与 npm 10+。

```bash
npm install
npm run dev
```

## 构建与预览

```bash
npm run build
npm run preview
```

构建产物位于 `dist/`，可部署到 Vercel、Netlify、Cloudflare Pages 或任意静态网站托管服务。项目已包含 Vercel SPA rewrite 和 Netlify `_redirects`。

## 独立版说明

- Excel 解析、表格合并、FMD 模板匹配、材料替换等业务逻辑保留在浏览器端。
- 快速查询模块不再受原平台“模块所有者”权限限制。
- 用户与平台权限组件、后端 API、妙搭启动器已移除。
- AI 自动翻译依赖原妙搭插件，独立版不再调用该插件；本地翻译词库、导入导出和人工编辑保留。未配置第三方翻译服务时，新名称会提示人工补充，不会伪造翻译结果。
- 当前不提供多用户账号、云端文件存储或跨设备词库同步。

## 安全与隐私

Excel 文件由浏览器本地处理；部署为静态网站不意味着文件会自动上传到服务器。请仍然避免在公共设备上处理敏感文件。
