# Soc 606 短剧研究程序（jsPsych 7 + Vercel）

一个在线问卷加实验程序：知情同意 → 筛查（年龄、居住地、过去 30 天看短剧的天数）→ 配额检查（看短剧组和不看短剧组各 45 人）→ 人口学 → 短剧使用（只问看短剧的人）与其他媒体使用 → 心理健康与日常功能 → 生活压力与无聊空虚 → 可选的屏幕时间截图 → 观看实验（短剧 vs 普通短视频，前后情绪；放在最后，核心题已先保存）→ 结尾评论 → 结束页。手机竖屏、手机横屏、平板和电脑都可以用。

## 文件说明

```
public/                  网页（Vercel 直接发布这个文件夹）
  index.html             入口
  css/style.css          样式（自适应布局）
  js/config.js           ★ 你主要改这里：研究者信息、视频
  js/consent.js          知情同意书文字（按 Syracuse 模板顺序）
  js/items.js            ★ 所有题目的措辞和选项
  js/main.js             流程（页面顺序、显示逻辑、筛查、保存）
  js/utils.js            保存数据、配额检查、表单组件、软提醒
  js/plugin-video.js     视频播放插件（YouTube 片段或本地视频）
  stimuli/               放视频（可选）和短剧示例图（可选）
api/save.js              保存数据到 Vercel Blob；完成者另记一个配额标记
api/upload.js            保存截图到 Vercel Blob
api/quota.js             ★ 统计两组已完成人数；目标人数在这里改（默认各 45）
scripts/download-data.mjs 下载数据并生成 CSV
```

## 一、本地测试（VS Code）

1. 用 VS Code 打开整个文件夹，安装扩展 **Live Server**。
2. 右键 `public/index.html` → **Open with Live Server**。
3. 在 localhost 上程序自动进入**测试模式**：开始页显示分到的条件，结束页有 **Download JSON / Download CSV** 按钮。本地没有服务器，所以保存数据和配额检查都会失败，这是正常的：程序会让人继续做下去，控制台会出现 `save failed` 的提示。
4. 网址参数：
   - `?condition=drama` 或 `?condition=shortvideo`：指定观看条件
   - `?quota_test=full`：假装这一组已经满了，用来查看被筛掉时的页面
   - `?full=1`：没有填视频时，占位视频用完整的 20 秒（测试模式默认 3 秒）
   - `?debug=1`：在正式网址上打开测试模式（测试数据不计入配额）
   - 多个参数用 `&` 连接，例如 `?condition=drama&quota_test=full`
5. 测手机布局：Chrome 按 F12 → 点左上角手机图标 → 选 iPhone，再点旋转按钮测横屏。
6. 看短剧的天数填 0 会走"不看短剧"的流程（跳过短剧使用的几页），填 1 以上会走"看短剧"的流程，两种都要测。

## 二、发布到 GitHub 和 Vercel

1. 在 GitHub 新建一个仓库，把文件夹里的内容上传（仓库首页应直接看到 `package.json` 和 `public`）。不要上传 `data/`、`.env.local`、`node_modules/`。
2. 登录 https://vercel.com → **Add New → Project** → 选择这个仓库 → Framework Preset 选 **Other** → **Deploy**。
3. 建存储：项目页面 → **Storage** → **Create** → **Blob** → 访问方式选 **Private** → 连接到这个项目，**Production、Preview、Development 三个环境都勾上**。连接后项目里会有 `BLOB_STORE_ID` 等变量（新版 Vercel 用 OIDC 认证，不再需要 `BLOB_READ_WRITE_TOKEN`）。
4. 回到 **Deployments**，对最新一次部署点 **⋯ → Redeploy**。
5. 用正式网址（项目 Overview 的 Domains，或右上角 Visit）自己完整做一遍，然后在 Storage 里应该能看到 `sessions/…` 和 `quota/…` 文件。
6. 正式网址发给老师即可。

**正式开始收数据前**：在 Storage 的文件浏览器里删除 `quota/` 文件夹（以及测试用的 `sessions/`），否则你和老师的测试会占用配额名额。用 `?debug=1` 做的测试不会计入配额。

## 三、下载数据

在 VS Code 终端（项目文件夹内）**一行一行**运行：

```bash
npm install
npx vercel login
npx vercel link
npx vercel env pull .env.local
npm run download
```

前四行只需要做一次。以后只运行 `npm run download`；如果提示认证失败，先运行 `npx vercel env pull .env.local`。

生成 `data/` 文件夹：

| 文件 | 内容 |
|---|---|
| `participants.csv` | 每人一行：所有答案、组别、视频观看情况、量表得分、情绪变化 |
| `raw/<session_id>.json` | 原始数据 |
| `screenshots/<session_id>/` | 上传的屏幕时间截图 |

主要计算变量：

| 变量 | 说明 |
|---|---|
| `quota_group` | `viewer`（过去 30 天看过短剧）或 `nonviewer` |
| `condition` | 观看实验分组：`drama` 或 `shortvideo` |
| `score_phq9`（0–27）、`score_gad7`（0–21）、`score_ucla3`（3–9） | 所有题目都回答才计算；三个都是过去 2 周 |
| `score_func_impair`（0–9） | 日常功能受损，3 题相加，过去 30 天 |
| `score_bsmas`（6–30） | 问题性短剧使用，过去 30 天，只有看短剧的人有 |
| `sdp_late`、`sdp_pay`（各 1–5） | 熬夜追剧、超预期付费解锁，过去 30 天，只有看短剧的人有；不计入 `score_bsmas` |
| `score_sd_specific`（2–10） | 上面两题的合计 |
| `score_escapism`、`score_emo_comp`、`score_connect`、`score_belong`（1–5） | 平均分，至少答一半题目才计算，只有看短剧的人有 |
| `score_bored_empty`（1–5） | 无聊和空虚 3 题的平均分，过去 30 天 |
| `stressor_count`（0–3） | 过去 6 个月的生活压力事件数（3 题都回答才计算） |
| `lives_alone` | 家庭人数为 1 |
| `mood_change_*` | 看后减看前（0–100） |
| `attn_1_pass`、`attn_2_pass` | 两道注意力检查是否通过 |

- 多选题（种族、观看平台）每个选项一列，选中为 1，没选为空白。
- 每个人在中途会多次保存，下载脚本只取每人最远的一次。`furthest_stage` 显示停在哪一步（`final` 表示完成；`ineligible`、`quota_full` 表示被筛掉；`consent_declined` 表示不同意）。
- `debug` 为 true 或 `condition_forced` 为 true 的是测试数据，分析前删除。

## 四、更换视频

`config.js` 的 `VIDEOS`：YouTube 片段用 `id`（网址中 `v=` 后面的部分）加开始和结束秒数；竖屏视频加 `aspect: "9:16"`。两种条件的长度应相同（现在都是 198 秒）。视频列表为空时显示占位视频。

## 五、已知限制

- Vercel 免费版（Hobby）仅限非商业用途，适合课程作业。正式研究需按 IRB 要求选择数据存储方式。
- 开发环境无法访问 YouTube，YouTube 播放请在本地和手机上实际测一遍。
- 组别依靠自我报告的观看天数，参与者可能为了进入研究而改答案；筛选题和另外两道媒体题放在一起问，以减少猜测。
