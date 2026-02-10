# 部署到 GitHub，手机打开链接就能用

部署完成后，你会得到一个网址（例如 `https://你的用户名.github.io/lucky-english/`），**手机浏览器输入这个网址即可使用**，无需再开电脑。

---

## 一、在 GitHub 上建仓库（只做一次）

1. 打开浏览器，登录 **https://github.com**
2. 右上角点 **“+”** → 选 **“New repository”**
3. 填写：
   - **Repository name**：例如 `lucky-english`（只能用英文、数字、短横线）
   - **Description**：可填「Lucky英语乐园」或留空
   - 选 **Public**
   - **不要**勾选 “Add a README file”
4. 点 **“Create repository”**
5. 记下页面上显示的仓库地址，形如：`https://github.com/你的用户名/lucky-english.git`

---

## 二、在电脑上把项目推送到 GitHub

### 1. 安装 Git（若未安装）

- 打开 **https://git-scm.com/download/win** 下载 Windows 版，按默认选项安装。
- 安装后**重新打开**“命令提示符”或 PowerShell。

### 2. 在项目文件夹里执行命令

1. 打开 **“小学英语学习”** 文件夹（和 `index.html` 同一层）。
2. 在地址栏输入 **`cmd`** 回车，会弹出黑色命令行窗口，且当前目录就是这个文件夹。
3. 依次执行下面命令（每行输完按回车；把 `你的用户名/lucky-english` 换成你自己的仓库地址）：

```bat
git init
git add .
git commit -m "Lucky英语乐园"
git branch -M main
git remote add origin https://github.com/你的用户名/lucky-english.git
git push -u origin main
```

4. 第一次 `git push` 会提示登录 GitHub：
   - 浏览器可能会弹出 GitHub 登录页，按提示登录并授权即可；
   - 或按提示用 **Personal Access Token** 当密码（在 GitHub → Settings → Developer settings → Personal access tokens 里可创建）。

---

## 三、开启 GitHub Pages

1. 在 GitHub 上打开你的仓库页面（如 `https://github.com/你的用户名/lucky-english`）。
2. 点上方 **“Settings”**。
3. 左侧找到 **“Pages”**，点进去。
4. 在 **“Build and deployment”** 里：
   - **Source** 选 **“Deploy from a branch”**。
   - **Branch** 选 **“main”**，右边选 **“/ (root)”**。
5. 点 **“Save”**。
6. 等 1～2 分钟，页面上会显示绿色提示：**Your site is live at https://你的用户名.github.io/lucky-english/**  
   这个就是你的访问地址。

---

## 四、手机如何使用

1. 在手机浏览器（Chrome、Edge、系统自带浏览器等）**地址栏**输入上面得到的地址，例如：  
   `https://你的用户名.github.io/lucky-english/`
2. 打开后就是 Lucky 英语乐园，可正常使用剧情闯关、记单词、学语法等。
3. 可把该网址**加入书签**或**发送给家长/学生**，以后直接点书签即可，无需再开电脑。

---

## 常见问题

- **页面打不开或一直转圈**  
  等几分钟再试；若刚改过代码并重新 push，Pages 可能需 1～2 分钟更新。

- **改完代码想更新网站**  
  在同一文件夹的 cmd 里执行：  
  `git add .`  
  `git commit -m "更新"`  
  `git push`  
  推送后等一两分钟再刷新网页即可。

- **仓库名或用户名里有中文**  
  GitHub 仓库名建议只用英文，例如 `lucky-english`，否则网址会很长或不好记。
