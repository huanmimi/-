@echo off
title Lucky英语乐园 - 启动中...

REM 1. 切换到当前脚本所在目录
cd /d "%~dp0"

REM 2. 端口号可以按需修改，这里默认使用 3000
set PORT=3000

REM 3. 检查 http-server 是否可用；若不可用则全局安装一次
call npx http-server -v >nul 2>&1
if errorlevel 1 (
  echo 正在安装 http-server（首次运行會稍慢一些）...
  call npm install -g http-server
)

REM 4. 提示访问地址（本机 + 局域网）
echo.
echo 正在启动 Lucky英语乐园，本机访问地址：
echo   http://localhost:%PORT%
echo.
echo 如果用手機訪問，請在手機瀏覽器輸入以下其中一個地址（與電腦同一Wi-Fi）：
for /f "tokens=2 delims=[]" %%i in ('ping -4 %computername% -n 1 ^| findstr [') do (
  echo   http://%%i:%PORT%
)
echo.
echo 請保持本窗口打開，按 Ctrl + C 可以停止服務器並關閉窗口。
echo.

REM 5. 自動在電腦默認瀏覽器中打開頁面
start "" "http://localhost:%PORT%"

REM 6. 啟動本地 http-server
http-server . -p %PORT%

REM 7. 結束提示
echo.
echo 服務器已停止，按任意鍵關閉窗口...
pause >nul

