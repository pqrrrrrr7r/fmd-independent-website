# 发布到公网

推荐使用 Vercel（免费静态托管即可开始）：

1. 解压项目，将整个文件夹上传到自己的 GitHub 仓库。
2. 在 Vercel 选择 **Add New → Project**，导入该仓库。
3. Framework Preset 选择 **Vite**。
4. Build Command 填 `npm run build`，Output Directory 填 `dist`，Install Command 填 `npm install`。
5. 点击 Deploy。发布完成后 Vercel 会分配一个 `*.vercel.app` 网址。

本项目已配置 SPA 路由重写。若使用 Netlify，构建命令同样为 `npm run build`，发布目录为 `dist`。

注意：部署账号需要由网站所有者本人登录授权；不要把密码、访问令牌或私钥发到聊天中。
