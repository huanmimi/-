# 部署到 Vercel，手机打开链接就能用

[Vercel](https://vercel.com/) 适合部署静态网页，免费、速度快，部署后你会得到一个网址（如 `https://lucky-english-xxx.vercel.app`），**手机浏览器输入即可使用**。

---

## 方式一：用 GitHub 仓库部署（推荐）

前提：项目已按《部署到GitHub手机访问.md》推送到 GitHub。

### 1. 登录 Vercel

1. 浏览器打开 **https://vercel.com**
2. 点 **“Sign Up”** 或 **“Log In”**
3. 选 **“Continue with GitHub”**，按提示用你的 GitHub 账号登录并授权

### 2. 导入项目

1. 登录后若在首页，点 **“Add New…”** → **“Project”**
2. 在 **“Import Git Repository”** 里找到你的仓库（如 `你的用户名/lucky-english`），点 **“Import”**
3. **Configure Project** 页面一般不用改：
   - **Framework Preset**：保持 **Other** 或 **Vite**（无影响，项目里已有 `vercel.json`）
   - **Root Directory**：留空（表示仓库根目录就是项目根）
   - **Build Command**：留空
   - **Output Directory**：留空
4. 点 **“Deploy”**

### 3. 等待部署

- 约 30 秒～1 分钟，页面会显示 **“Congratulations!”** 和你的访问地址，例如：  
  **https://lucky-english-xxx.vercel.app**
- 点该链接即可在电脑上打开；**手机浏览器输入同一地址**即可使用

### 4. 以后更新网站

- 在电脑上改好代码后，在项目文件夹里执行：  
  `git add .` → `git commit -m "更新"` → `git push`
- Vercel 会自动重新部署，一两分钟后刷新手机上的链接即可看到更新

---

## 方式二：不用 GitHub，用 Vercel 命令行部署

若暂时不想用 GitHub，可以用本机直接部署。

### 1. 安装并登录

1. 打开 **“小学英语学习”** 文件夹，在地址栏输入 **`cmd`** 回车
2. 在命令行里执行（首次会提示登录）：

```bat
npx vercel login
```

3. 按提示用邮箱或 GitHub 登录

### 2. 部署

在同一命令行里执行：

```bat
npx vercel --yes
```

- 第一次会问项目名等，直接回车用默认即可
- 结束后会给出一个网址，如 **https://lucky-english-xxx.vercel.app**

### 3. 正式上线（可选）

- 上面得到的是“预览”地址，一般已经可正常使用  
- 若想绑定正式域名，可再执行：`npx vercel --prod`  
- 之后改代码再部署：在同一文件夹执行 `npx vercel --prod` 即可更新

---

## 手机如何使用

1. 在手机浏览器地址栏输入 Vercel 给你的网址（如 `https://lucky-english-xxx.vercel.app`）
2. 打开后即为 Lucky 英语乐园，可正常使用所有功能
3. 可将该网址**加入书签**或**发给家长/学生**，无需再开电脑

---

## 常见问题

- **报错：Detected linked project does not have 'id'**  
  说明本地或账号侧的链接状态异常。请依次尝试：  
  1）在「小学英语学习」里打开 cmd，执行 `dir /a`，看是否出现 `.vercel`（含隐藏），有则执行 `rd /s /q .vercel`。  
  2）在**上一级目录**（桌面）也查一遍：执行 `cd ..` 再 `dir /a`，若看到 `.vercel` 则执行 `rd /s /q .vercel`，再 `cd 小学英语学习` 回到项目。  
  3）**清除 Vercel 全局配置后重试**：双击运行 **`vercel-清除全局配置再试.bat`**，然后重新执行 `npx vercel login`（如需登录）、`npx vercel link`、`npx vercel --yes`。  
  4）若 CLI 仍报错，可改用**网页部署**：把项目推到 GitHub 后，打开 [vercel.com](https://vercel.com) → Add New Project → Import 你的仓库 → 部署，无需本地 link。

- **国内访问慢或打不开**  
  Vercel 服务器在海外，部分地区可能较慢或被限制，可尝试换网络（如手机 4G）或考虑国内静态托管（如 GitHub Pages + 国内 CDN）。

- **改代码后手机上看不到更新**  
  若用方式一：确保已 `git push`，等 1～2 分钟再刷新。若用方式二：在项目文件夹重新执行 `npx vercel --prod`。

- **想用自己的域名**  
  在 Vercel 项目里点 **Settings → Domains**，按提示添加域名并解析即可。
