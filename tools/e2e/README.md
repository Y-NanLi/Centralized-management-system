# 端到端回归

浏览器真实点击的回归脚本，改完前端或路由后跑一遍，覆盖主流程、外壳、详情、编辑、静态缓存、多选批量。

```bash
npm run e2e            # 全部
npm run e2e -- bulk    # 只跑名字含 bulk 的一组
```

前置条件：

1. 服务已在 `http://127.0.0.1:9000` 跑起来（`npm start` 或 `runtime\node\node.exe server.js`）。
2. 数据库里有 `admin` 账号，且当前是免密登录状态（脚本只填用户名）。

## playwright 从哪来

脚本不把 playwright 写进 `dependencies`，保持项目运行时零依赖。按顺序找：

1. `require('playwright')` —— 项目里装过就用项目的
2. `%E2E_PLAYWRIGHT_DIR%\playwright` —— 环境变量指定的目录
3. `C:\Temp\pwtest\node_modules\playwright` —— 开发机一直在用的临时目录

都没有时，任选一种装上：

```powershell
npm i -D playwright; npx playwright install chromium
# 或者复用本机已有的：
$env:E2E_PLAYWRIGHT_DIR = 'C:\Temp\pwtest\node_modules'
```

## 可选环境变量

| 变量 | 作用 | 默认 |
| --- | --- | --- |
| `E2E_BASE` | 被测地址 | `http://127.0.0.1:9000/` |
| `E2E_SHOTS` | 截图输出目录 | `<系统临时目录>/crm-e2e` |
| `E2E_PLAYWRIGHT_DIR` | 已安装 playwright 的 node_modules 目录 | 无 |

## 脚本分工

| 文件 | 内容 |
| --- | --- |
| `regress.cjs` | 主流程 70 项：登录、侧栏、各列表、单据流转 |
| `shell.cjs` | 外壳与登录页组件化验收 |
| `detail.cjs` | 单据详情页渲染与跳转 |
| `edit.cjs` | 编辑已有单据，确认生成器拿到详情页那份数据 |
| `cache.cjs` | 静态资源 ETag / 304 |
| `bulk.cjs` | 多选与批量操作全链路（货品库、文件库、回收站、保管区）+ 文件重命名 |

`bulk.cjs` 会自己造 `ZZ测试*` 数据并在结束时清干净，正常情况不会留下垃圾。

写新脚本时从 `./pw.cjs` 取 `chromium` / `BASE` / `OUT`，不要在脚本里写死地址和截图路径；结尾用 `process.exit(fail ? 1 : 0)`，`run.mjs` 靠退出码汇总。
