# 克苏鲁主题单任务计时器

《克苏鲁神话元素在游戏视觉交互中的应用》设计实践。用户设置一项任务和预计时长，计时盘中央的眼睛随剩余时间减少而张开。时间耗尽后，画面扭曲，墨青色触手从四周伸入。点击“完成任务”停止计时，保留当时的 SAN 值。

## 运行与演示

1. 解压所有文件，保持它们在同一个文件夹。双击 index.html，使用 Chrome 或 Edge 打开。
2. 可以选择 15、25、45 分钟，或填写 1 至 720 的整数分钟。输入任务名，点击“开始计时”。
3. 课堂演示可点击右下角“10 秒体验”。让计时走到 0，再等约 8 秒查看触手。点击“完成任务”演示恢复。体验不计入记录。
4. 如果看不到动画，请到右上角“设置”检查是否开启了减弱动效。页面默认尊重设备减少动态效果的偏好。

## 文件与修改位置

| 文件 | 作用 | 在 VS Code 中可搜索的内容 |
| --- | --- | --- |
| index.html | 网页结构、按钮文字、计时盘刻度、触手调色和扭曲效果 | 开始计时、deep-sea、warp |
| night.css | 颜色、位置、字体、动效和小屏幕布局 | #dial、#socket、#ocean |
| app.js | 任务、计时、SAN、记录与演示 | metrics、render、start、10000 |
| gaze.js | 虹膜纹理、瞳孔和眼睑开合 | paint、lids |
| ink.js | 触手出现位置、摆动、鼠标感应 | limbs、flow |
| mist.png | 雾海背景 | 若替换，保留文件名及格式 |
| tendril.webp | 透明触手原图 | 使用 2048 × 2048 素材。换图时要核对 ink.js 中的取样范围 |

在 VS Code 中选择“文件 → 打开文件夹”，选中解压得到的文件夹。修改后按 Ctrl+S 保存，返回浏览器刷新。第一次可以尝试修改 index.html 里的按钮文字。

### 时间规则

- 正常计时采用剩余时长与预计总时长的比值，乘以 100 后向上取整，得到 SAN 值。
- 倒计时结束触发污染。正式任务超时后每秒扣 1 点，最低 −100。演示模式每 0.2 秒扣 1 点。
- 从当前浏览器读取任务状态与最近 30 条完成记录，没有服务器数据库。切换域名或浏览器后，记录不会自动迁移。离线文件的存储行为取决于浏览器。

## 在 GitHub 建立个人项目

1. 登录 GitHub，在 [新建仓库](https://github.com/new) 页面选择个人账号作为 Owner。建议仓库名为 cthulhu-timer。
2. 只备份作业时可选择 Private。如果使用免费个人账号并希望通过 GitHub Pages 公开展示，请选 Public，先确认素材适合公开分享。
3. 不要勾选自动创建 README，本项目已经包含此文件。点击 Create repository。
4. 在空仓库中点击 uploading an existing file。若已有文件，可从 Add file → Upload files 进入。
5. 打开解压后的文件夹，把里面的 8 个文件一起拖入上传区。请勿上传 ZIP 或外层文件夹。确认 index.html 在仓库首页可见，点击 Commit changes。
6. 仓库的 Settings → Pages → Build and deployment 中，Source 选择 Deploy from a branch，分支选 main（若不同，选择实际上传的分支），目录选 /(root)，点击 Save。
7. 等待发布，在 Settings → Pages 中点击 Visit site。常见地址为 https://用户名.github.io/cthulhu-timer/ 。用 GitHub 给出的实际网址作为作业演示链接。

## 更新与排错

- 更新时将修改后的文件上传到同一仓库的同一目录，保留文件名并提交。不要另建仓库。
- 页面显示 404 时，先到 Actions 查看部署是否完成，再检查发布目录是否直接包含小写的 index.html。
- 页面有文字但缺图片时，请检查 mist.png 和 tendril.webp 的文件名、大小写与目录。
- 仅在设备本地使用时无需登录 GitHub。学校展示时可提前保存离线副本。

[GitHub 官方建仓指南](https://docs.github.com/en/repositories/creating-and-managing-repositories/quickstart-for-repositories) · [上传文件](https://docs.github.com/en/repositories/working-with-files/managing-files/adding-a-file-to-a-repository) · [配置 Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
