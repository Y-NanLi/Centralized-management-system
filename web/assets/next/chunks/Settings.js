/* 由 web-next（Svelte 5 + Vite）编译生成，改源码请改 web-next/src 后执行 npm run build:next，不要直接改本文件 */
import { H as prop, s as state, p as proxy, C as Card, i as if_block, b as append, c as pop, d as push, m as sibling, l as first_child, L as Label, J as text, I as Input, e as set, g as get, t as template_effect, j as child, h as user_derived, F as delegated, v as html, q as set_text, o as only_child, B as Button, f as from_html, w as next, r as reset, E as set_class, G as set_attribute, y as comment, n as each, k as delegate, z as clsx } from "./mount.js";
import { o as onMount } from "./index-client.js";
import { P as Page_head } from "./page-head.js";
import { S as Select } from "./select.js";
import { B as Badge } from "./badge.js";
import { E as Empty } from "./empty.js";
import { D as Dialog } from "./dialog.js";
const CHANGELOG_HTML = `v2.2.0 个性化配色：个人中心「皮肤配色」加了自定义主题——主色（色板 + 取色器）、界面背景色、字体族（系统默认 / 微软雅黑 / 黑体 / 宋体 / 楷体），改完立即预览、点保存写进账号；主色同步到按钮、导航选中、链接、标题竖条、KPI 色条与背景天光，状态色不动，单据纸面和打印导出不受影响。另修文件库分类胶囊选中项文字看不见（被全局链接色覆盖，显示成空胶囊）。<br>
v2.1.0 图标统一：接入 Ant Design 官方图标库（线性风格），侧栏 12 个导航项统一换成内联 SVG 图标，原来那套 ◪ ▤ ￥ ▣ 字符图标退役；工作台 / 单据中心的新建按钮与配置成本表、导出 CSV、筛选、重置也配上图标。图标只取 path 内联进页面，不引图标字体、不连外网 CDN，颜色跟随文字。<br>
v2.0.0 文件盖章页修整：电子章卡片重做——章图固定收进 104px 的格子，不再按自身高度溢出压住名称、上传人和按钮；名称与「上传人 · 日期」独立成行，操作区加分隔线，所有卡片底部对齐；列宽 168 → 178px。裁剪过的章自动在章名和文件名后加「已裁剪」标记。承接上一版三套单据的界面统一，作为 2.0 起点。<br>
v1.95.0 单据界面统一改版：报价、合同、送货单三个录入页共用一套界面皮肤（新增 templates/ui.css）。顶栏改深色渐变、按钮重新分组；左侧卡片标题带强调条、说明单独一行；输入框、下拉、分段按钮统一圆角与聚焦描边；明细表头渐变、行悬停高亮；右侧预览区柔和灰底、工具栏毛玻璃、纸张加投影；弹窗与提示同步改版。纸面正文与打印输出不变。<br>
v1.94.0 单据字体统一黑体：打印预览、导出 PDF、导出 Word、导出 Excel 的单据内容（正文、表头、条款、合计、签章区）全部换成黑体，不再宋体正文配黑体标题。Word 导出的默认字体、送货单 Excel 的单元格字体同步改黑体；送货单版面量宽按黑体字宽重算，行高列宽不跑版。<br>
v1.93.0 客户简称：客户档案里可以给每个客户填一个简称（列表每行的「编辑」、详情页的「编辑资料」都能填）。导出 PDF、Word、Excel 时的默认文件名改成「客户 + 单据类型 + 单据号」，填了简称就用简称（如 鹿明机器人报价单YZL-20261210001），没填就用客户全称（如 鹿明机器人科技(深圳)有限公司报价单YZL-20261210001）。客户列表新增简称列，搜索框也能搜简称。界面与业务逻辑不变。<br>v1.92.0 加载与查询更快。① 三个单据模板（报价 / 合同 / 送货单）里几百 KB 的脚本拆成独立文件：页面本身从 501 / 238 / 135KB 瘦到 38 / 32 / 29KB，脚本单独缓存，同一张单第二次打开直接 304，不再重下三百多 KB。② 首屏三张样式表在构建时合并成一份，少两个请求。③ 工作台接口原来要跑十几条 SQL，现在合成几条聚合查询，数字与之前完全一致。④ 静态资源的压缩从「卡着算」改成后台异步算，并在系统启动时先把大文件压好，打开页面时不用等压缩。⑤ 顺手清掉前端类型检查剩下的告警，现在 0 错误 0 警告。界面与业务逻辑不变。<br>v1.91.5 稳定性与首屏体积。① 修一个能把整个服务打挂的坑：静态资源那条路没有兜底，浏览器或扫描脚本请求一个畸形编码的地址（例如 /%E0%A4%A）会抛错并让进程直接退出，现在回 400 并记一条日志，进程本身也加了兜底，单个请求出错不再牵连整站；顺带把「找不到的资源」老实回 404（以前一律回落成整页 HTML，浏览器会报 Unexpected token &lt;）。② 老页面改成按需加载：21 个路由都走组件之后，500 多 KB 的老页面代码只在这一页真的回退时才下载，首访从约 320KB / 31 个请求降到约 140KB / 17 个请求。③ 单据编辑器里的生成器不再每次打开都拼随机参数强刷，同一张单再打开走 304，省掉一次 300KB 级下载。④ 系统日志与单据日期补了索引，工作台和个人统计里的「本月」条件改成日期区间，查询走索引而不是全表扫。界面与业务逻辑不变。<br>v1.91.4 去掉数字输入框里浏览器自带的上下小箭头（成本表的数量 / 单价、税点、加点百分比等）：箭头又窄又容易误点，还会把窄列里的数字挤掉，这类数值直接手打更快。只影响外观，输入、校验与保存逻辑不变。<br>v1.91.3 修「单据保存失败：单据编号已存在」。页面开着不关时，单号还是当初算出来的那一个，中途这个号可能已经被别的单据占掉（多开标签页、老页面没刷新），保存就被后端挡下，一整单填的东西全白填。现在新建单据保存时如果撞号，自动取该主体当天下一个可用编号再存一次，并把新号写回单号框、提示一句「原编号已被占用，已改用 …」；手填的不规则编号不动，照实报错。<br>v1.91.2 修「从单据详情点编辑，客户信息全空、主体变成别的公司」：以前只有「本地草稿自动保存」开着，打开编辑页才会把当前单据的数据灌进生成器；关着（默认就是关）时生成器退回上次的本地草稿或空白默认值，客户栏空着、主体停在默认抬头，一保存就把这张单的客户和供货主体写坏。现在每次打开都注入当前单据数据；客户栏被写坏时按单据行上的客户档案补回来；服务端加护栏，客户栏传空而单据仍挂着客户档案时保留原客户，不让一次保存把客户写没。顺带把已被写坏的 AC-20261210001（客户鹿鸣机器人 / 主体安驰）和一张销售合同的客户名恢复回去。<br>v1.91.1 传输与首屏优化：静态资源加 ETag 与 gzip（文本类按「路径 + 大小 + 修改时间」缓存压缩结果），刷新时文件没变就回 304，不再每次重下几百 KB；接口返回的 JSON 超过 1KB 也按需压缩；index.html 预先拉取外壳与登录页所在的试点包入口；进系统时的基础数据（系统信息 / 公司 / 客户 / 货品 / 电子章 / 成员）从串行请求改成并行，少等几个来回；顺带删掉两个早已没人引用的老组件（Modal / PageHead），单据关联图的节点支持 Tab 选中 + 回车打开，手机端换页后自动收起侧栏。界面与业务逻辑没有变化。<br>v1.91.0 外壳和登录页也搬进组件：侧栏（品牌、导航、可折叠分组、头像与退出）、顶栏（面包屑、自动收起）、登录页（登录 / 注册 / 管理员二次确认 / 游客入口）原先都是手写 innerHTML 拼字符串，现在改由 Svelte 组件渲染，主界面 21 个路由至此全部组件化。侧栏与顶栏的 DOM 结构和 class 原样保留，毛玻璃质感、分组折叠记忆、手机端汉堡、游客受限页提示、退出后的提示条照旧；登录页改用同一套输入框 / 按钮组件重排，间距与控件高度有细微调整。老代码只换了驱动方式：高亮项、面包屑、顶栏收起、用户信息走一份共享状态，页面写 #view 的方式和 21 个页面的逻辑一行没改；组件加载失败仍自动退回原实现。<br>v1.90.0 界面改成毛玻璃质感：新增 web/assets/design-v3.css，页面底层铺一层固定的品牌色光斑（滚动时不动），侧栏、顶栏、卡片、弹窗、登录页和安装向导统一换成半透明白 + 背景模糊，描边改高光白、顶部加一条内高光；不支持模糊的浏览器自动退回实心白，打印时一律实心白。同时修上一版引入的变量撞名：Tailwind 的 --muted / --accent / --ring 盖住了老样式表里的同名变量（分别是次要文字色、合同金色、focus 投影），导致登录页副标题和一堆说明文字发白看不清，现在 Tailwind 侧改用 --ui-muted / --ui-accent / --ui-ring，老变量恢复原义。<br>v1.89.0 前端换成组件化 UI（shadcn-svelte + Tailwind v4）：web-next 引进 Tailwind v4 和 16 个自带组件（按钮、卡片、输入框、下拉、徽标、统计卡、分段切换、弹窗、空态、骨架屏等），20 个页面从手写 class 全部重写成「组件 + 工具类」；颜色仍挂在原有 CSS 变量上，蓝 / 红 / 金 / 绿 / 紫五套皮肤照旧即时切换。为不影响尚未迁移的登录页，Tailwind 不引全局 reset，盒模型与边框重置只在新界面作用域内生效。成本表编辑页和安装向导是本轮最后两页，至此除登录页外全部页面改完。功能与数据逻辑一行没改：单据生成、A4 打印、盖章、备份、在线更新、向导校验全部照旧。<br>v1.88.1 修「送货单打不开、一直转圈」：编辑器外壳把「加载模块 / 准备单据数据 / 读公司主体」三步都加了 8–12 秒超时，哪一步卡住就直接说明原因（多半是浏览器还在用旧页面缓存，按 Ctrl+F5 一次），并给「重新加载」「返回单据列表」两个按钮；iframe 12 秒没回 ready 也照样提示，不再无限转圈。正常打开、保存、草稿恢复的路径一行没改。<br>v1.88.0 界面重新设计：新增 web/assets/design-v2.css 视觉覆盖层，原有样式表、类名、打印与 A4 纸面一律不动——浅灰底 + 纯白卡片、12px 圆角与极轻投影，关掉旧版玻璃拟态的卡片底纹、背景径向渐变与毛玻璃；侧栏 236px 白底、选中态改到右侧圆点、二级项加竖线；顶栏 56px 半透明白 + 12px 模糊；按钮与输入统一 34px 高、8px 圆角与聚焦环；表格表头吸顶、行距收紧、金额等宽，徽标与空态重做；统计卡数字 28px、底部 2px 渐变条；登录页、安装向导、个人中心、单据编辑器外壳一并重排；蓝 / 红 / 金 / 绿 / 紫五套皮肤照旧，颜色全走原变量，切换即时生效；1180 / 900 两档断点，动画尊重系统「减少动态效果」。另修单据编号撞号：模板种子把中央单号写进 meta，报价 / 合同 / 送货单新建时优先取，独立打开模板页仍走本地序号。<br>v1.87.0 安装向导换成 Svelte，前端迁移收口（21 个路由全部迁完）：五步（系统信息 / 登录方式 / 管理员账户 / 数据库 / 公司抬头）与全部校验、Logo 上传后压到 256px、MySQL 端口探测、公司抬头增删、装好后的汇总页逐项还原；首次打开时旧外壳直接把整页交给新向导，拿不到组件仍退回原实现，重装判定与后端一致。<br>
      v1.86.0 单据新建 / 编辑换 Svelte 外壳（已迁 20 个路由）：顶栏、加载遮罩、草稿角标由组件渲染，三套生成器仍在 iframe 里原样跑、postMessage 桥一行没改；新建时的默认公司 / 编号 / 制单人、编辑时的锁定与仓库流程拦截、本地草稿恢复（恢复 / 放弃 / 暂不）逐项还原，保存成功后照样跳到详情页。?classic=1 仍走老的手写编辑器，可逐页回退。<br>
      v1.85.0 打印页换成 Svelte（已迁 18 个路由）：工具条（打印 / 另存为 PDF、返回、纸张与默认文件名提示）由组件渲染，A4 纸面仍由老 print.js 的三套模板生成、一行没改——报价单 / 合同 / 送货单打出来和上一版完全一致；打印前自动把页面标题换成单据名，另存 PDF 的默认文件名照旧。<br>
      v1.84.0 系统设置与文件盖章换成 Svelte（已迁 17 个路由）：设置页七张卡全部还原——系统信息（Logo 上传 / 去掉、免密与密码切换、管理员确认次数）、版本更新（GitHub 比对、直接更新后轮询重启自动刷新、公开设置与上次结果）、公司抬头（增删改、上传 Logo、从章库挑内置电子章、删前确认）、旧工具 JSON 导入、账号与版本说明、数据备份（状态 / 立即备份 / 备份记录 / 恢复双重确认 / 导出 JSON）、关于；盖章页章库折叠记忆、合同表、重命名、裁剪、换图、单章与骑缝章都在，章图去白底与盖章弹窗直接复用老模块，行为和上一版一致。<br>
      v1.83.0 成本表也换成 Svelte：列表与编辑页两套界面全部重写，型号 / 客户的联想下拉改成组件内浮层（支持上下键、回车、Esc），参考价灰字与「N 日未更新」提示、税点联动、加点方案、保存回写货品库、导出 Excel、一键生成报价单都保留；界面与操作和上一版一致。<br>
      v1.82.0 Svelte 再迁两页：个人中心（头像上传、编辑资料、开单默认值、字号与表格密度、登录落地页、皮肤配色、我的文件）和应收 · 回款（四张统计卡、应收台账与回款记录双页签，新增应收 / 记回款 / 从合同导入三个弹窗，回款支持按到期日自动冲抵和手动勾选冲抵）；版本号升到 1.82.0，其余页面和接口没动。<br>
      v1.81.0 Svelte 试点铺开到 11 个页面（工作台、单据中心、单据详情、客户档案、客户详情、货品库、文件库、仓库打单、回收站、用户管理、系统日志）：每页单独编译成一个 chunk，进哪页只下那一页；新增公共的表头 / 弹窗组件，界面、数据、操作和 v1.80.0 完全一样，产物缺失或加载失败仍自动退回老页面。<br>
v1.80.0 工作台换成 Svelte 5 + Vite 试点：新的构建目录 web-next，runes 写状态和联动，产物照旧入库、部署时不用装 Node 构建链；老前端按需加载试点包，加载失败自动退回旧版工作台，界面、数据、操作一模一样。<br>
v1.79.2 前端所有源文件都不再挂 @ts-nocheck：打印视图、单据编辑器、模板桥、成本表、设置、个人中心、仓库打单、文件盖章、安装向导逐个补上类型，改错变量名或传错参数编译期就报；页面表现和操作流程一点没变。<br>
v1.79.1 三个单据模板里重复的打印代码收进 print-kit.js：另存 PDF 的默认文件名、打印时临时把页面标题换成单据名并打完恢复、纸内上下边距对调、把纸面拷进打印根节点，报价单 / 合同 / 送货单原来各抄一份，现在共用一套。文件名规则、打印效果、纸面边距都没变。<br>
      v1.79.0 前端迁到 TypeScript：源码挪到 web/assets/ts，用 tsc 编译成原来的 web/assets/js（产物一起入库，装好后照旧零构建，客户机不用装任何东西）；core / ui / shell 和客户、货品、文件、单据、用户、日志、回收站、应收这些列表页现在有类型检查，改错了编译就报；editor / print / 几个模板脚本和成本表、设置、盖章、个人中心、安装向导暂时只做转译，后续再逐个补类型。
      v1.78.0 前端抽公共组件：页面头、数据表、空态行、工具条、卡片统一放进 web/assets/js/ui.js，客户档案、货品库、文件库、单据列表、用户管理、文件盖章、系统日志、回收站、应收回款九页改成调用组件，页面里重复的 HTML 少了一千多行，样式和交互不变；以后调版式只改一处就全站生效。<br>
      v1.76.0 送货单加了「清空」按钮：只清这张单的客户、摘要和明细，公司抬头、单据类型、制单人 / 部门 / 仓库都保留，日期和编号不动。合同的「清空」挪到「保存」后面，清空范围改成购货方 + 明细 + 备注（供货方、条款、电子章保留），同时换个新编号和当天日期、清掉签章日期，清空后直接保存。新建或清空后明细默认只留 1 行，原来是 3 行。<br>
      v1.77.0 单据顶栏加「自动保存：开 / 关」开关（报价单 / 合同 / 送货单都有，三处共用一个设置）：默认关，关着时不往浏览器存草稿、刷新就是一张新单，也不会弹「恢复草稿」；点开变绿，改动即暂存，刷新或关掉页面后能接着改。手动「保存」不受开关影响。<br>
      v1.76.9 修「另存 PDF 文件名不自动」：单据模板跑在系统 iframe 里，window.print() 打的是最外层页面，Chrome 取的文件名也来自最外层标题，原来只改了 iframe 自己的标题所以没生效；现在打印前把最外层标题一并换成「客户+单据类型+编号」，打完（或取消）自动恢复。报价单 / 合同 / 送货单三处同步。<br>
      v1.76.8 送货单打印表头重新排：客户放回「单据编号」正下方（第二行第三列），经办人 / 发货仓库在第二行左、中，摘要单独占第三行横向到底；导出 Excel 表头、详情页 PDF 同步。<br>
      v1.76.7 送货单录单页把「客户」挪到「单据编号」下面，独占一整行（原来在最底部、要往下翻才看得到）；其余字段顺序不变，客户框点一下照样弹自带候选面板。<br>
      v1.76.6 送货单去掉「部门」：录单页不再有这一栏，打印表头第二行只剩「经办人 / 发货仓库」，导出 Excel、详情页 PDF 与内置编辑器同步去掉；公司抬头、制单人 / 仓库 / 客户的候选照旧。<br>
      v1.76.5 送货单录单页关掉浏览器自带的「填过的值」下拉（点客户 / 制单人 / 经办人 / 部门 / 仓库时，浏览器会弹以前填过的那一条，带 ✕ 的白色小窗）：所有单据信息框与明细格统一 autocomplete=off 并给了独立字段名；单据自带的「候选」面板（▾ 展开、＋ 存候选）恢复成原来点一下就能弹出来。<br>
      v1.76.4 送货单录单页的「候选」小窗不再跟着光标自动弹出（原来点客户 / 制单人 / 经办人 / 部门 / 仓库任意一栏就跳出来挡着录入），要看候选点框右边的「−」按钮手动打开；＋ 存候选、清空这一格照旧可用。<br>
      v1.76.3 成本表页关掉浏览器自带的「填过的值」下拉（配置名称框下会弹以前填过的配置，带 ✕ 那条历史列表）：页内所有输入框统一 autocomplete=off，品名 / 配置名称给了独立字段名，旧历史不会再匹配弹出来。<br>
      v1.76.2 单据详情页的明细不再显示「参考价格 / 参考价待确认」：单价、金额直接显示数字，没手填的价一律按 0 元算，合计与单据金额跟着一致（录入页的参考价提示保留）。<br>
      v1.76.1 明细里「成本价格 / 参考价格」轮播加快到 3 秒一轮（原 7 秒），报价单、合同、成本表、单据详情四处同步。<br>
      v1.76.0 顶栏统一加「清空」：合同清掉购货方、明细与备注（供货方 / 条款 / 电子章保留，编号换新的、日期重置），送货单清掉客户、摘要与明细（公司抬头、单据类型、制单人 / 部门 / 仓库保留），报价单原有清空一并归一；合同编号改成「草稿里的号更大就接着排」，换过浏览器也不会把号排回去撞号。<br>
      v1.75.0 合同和送货单的明细录入改成和报价单一致：回车跳到下一行同一列，填到末尾自动再补一行空白，从 Excel 复制多行可直接批量粘贴（按光标所在列往右对号入座）；编辑区末尾始终留 1 行空白方便接着填，这一行不会打印到单据上。<br>
      v1.74.9 报价单明细表里「名称 / 规格型号 / 数量」三列内容改成居中显示（原来名称和型号贴左边），导出 Word 同步居中。<br>
      v1.74.8 报价单信息表的字段名改成真正的「分散对齐」：像 Word 里那样把字撑满整列（「电话」两个字撑成「电　话　：」的宽度），冒号统一落在同一条竖线上，值从同一位置开始；100% / 130% / 150% 字号都验过。导出 Word 用 Word 自己的分散对齐。<br>
      v1.74.7 报价单信息表的字段名改成右对齐：不管 2 个字（电话 / 传真 / 日期）还是 5 个字（联系电话 / 报价单号），冒号都落在同一条竖线上，值也从同一位置开始；字号调到 130% / 150% 依旧对齐。导出 Word 的标签同样右对齐。<br>
      v1.74.6 报价单信息表列宽再收：标签列只留「刚好放下字段名」的宽度（宽度随字号缩放，130% 字号也不挤），值列分掉剩下的空间，左右两半各 50%、竖线固定在正中；导出 Word 的列宽同步改成 19 / 67 / 21 / 65mm。<br>
      v1.74.5 合同盖章栏对齐：供货方 / 购货方两列改成各占 50%（原 51% / 49%），「地　　址 / 代 表 人 / 电　　话」里那串凑位空格去掉，标签紧贴名字；导出 Word 同步。<br>
      v1.74.4 三张单据的字段名统一加粗：合同（合同编号、购货方 / 供货方、盖章栏的地址 / 代表人 / 电话 / 签订日期）和送货单（制单人 / 录单日期 / 单据编号 / 经办人 / 部门 / 发货仓库 / 客户 / 摘要）都跟报价单一样改成黑体加粗，打印、另存 PDF、导出 Word 一致。<br>
      v1.74.3 报价单信息表重排：购货方 / 联系人 / 电话 / 传真 / 关于 这些字段名统一加粗（用黑体，打印和另存 PDF 也是粗的），四列改成固定宽度、左右两半各占 50%、中间竖线落在正中，标签里那串用来凑对齐的全角空格去掉，值一列齐整。<br>
      v1.74.2 报价单客户下拉只认「客户档案」：以前打开生成器会把输入历史里打了一半的名字（x、xin、xi'nan…）灌进客户库，档案里只有 1 家也会冒出七八条；现在不再合并输入历史，保存时也不回写，客户名联想只给档案里的客户。<br>
      v1.74.1 修合同的客户下拉「出格」：宽度原来比输入框多 160px，右边戳到框外；现在和输入框同宽，输入框贴窗口底部时下拉改为向上展开。<br>
      v1.74.0 客户信息与「客户档案」对齐：报价单、合同里的购货方 / 客户只负责「选」，下拉里不再有 ✕ 删除，客户资料一律到左侧「客户档案」页里改；单据保存时仍会把新客户名自动建档，档案是唯一的权威数据，打开单据时按档案刷新下拉。<br>
      v1.73.4 报价单的「收件单位 / 发件单位」全部改称「购货方 / 供货方」，和合同一致：单据抬头、编辑器里的栏目名、导出 Word、下拉匹配提示一起改。<br>
      v1.73.3 打印 / 导出 PDF 的纸上不再带浮层小字：之前点「导出 PDF」会先冒一句「在打印面板把目标选成另存为 PDF」，对话框一开就把它一起打进了纸里；现在这句提示只在打印确认弹窗里说，提示条和「本地草稿自动保存已开启」角标在打印时一律隐藏。<br>
      v1.73.2 修导出（打印 / 另存 PDF）时甲乙方名称不加粗：宋体本身没有粗体字重，浏览器打印时靠「假粗体」合成的笔画太细，打出来跟正文一个样。现在报价单的收件单位 / 发件单位、合同的购货方 / 供货方（含最后签章栏）统一用黑体加粗，网页预览、打印、另存 PDF 都是粗的。<br>
      v1.73.1 客户下拉每行补上 ✕ 删除按钮：点一下就把这家客户从档案里删掉（说明里一直写着能删，之前没做）。<br>
      v1.73.0 改归档规则：客户档案和货品库只在点「保存 / 打印 / 导出」时写进去，输入过程中的自动暂存不再记档案。之前报价单每敲一个字就把当前客户名存一条，收件单位的下拉里堆满「x」「xin」「xinandi」这种打了一半的名字；现在打开报价单会自动清掉这类「是别的客户名开头、又没有任何联系方式」的旧记录。<br>
      v1.72.12 报价单「收件单位」的客户名称加粗，和右边发件单位一样重；预览、打印、导出 PDF、导出 Word 全都跟着改。<br>
      v1.72.11 修送货单「单据类型」切换不生效：点样品单 / 提前送货单后，打印抬头和按钮高亮一直停在送货单。原因是换号逻辑调了一个不存在的函数、报错把后面的重绘打断；现在新格式单号（JXT-日期-流水）换类型不再改号，只有老格式 XS/DB/TQ/YP 号才跟着换前缀。<br>
      v1.72.10 送货单「数量」列改成居中：之前数字贴右边、和表头对不齐，现在明细行和合计那一格都居中，三联纸和 A4 同时生效。<br>
      v1.72.9 参考价轮播挪到该在的位置：「成本价格 / 参考价格」在单价列里上下滚，金额列恢复成「此金额 N 日未更新」的时效提示；单价格点一下就变回普通输入框自己填价，报价单、合同、成本表、单据详情一致。<br>
      v1.72.8 明细里的参考价提示改成滚动轮播：货品带出的价格没手填确认时，金额格在「成本价格 / 参考价格」两行之间上下轮播（7 秒一轮），鼠标悬停仍看「此金额 N 日未更新」的时效；报价单、合同、成本表、单据详情四处同步改。货品库的成本价跟着下发给生成器，没录成本显示「未录」。<br>
      v1.72.7 货品库加「成本价」：列表里排在参考单价左边，编辑框多一个成本价输入（不填就是 0，列表显示「—」）；开单带价仍然只用参考单价，成本价只作比对与算毛利；老库启动时自动补字段。<br>
      v1.72.6 送货单三联纸尺寸改成 214.7×138.8mm（原来的 139.8 偏高 1mm）：页高、表底、签字栏跟着按新纸高重算（396pt → 393.45pt），打印提示里的纸张表单也同步成 21.47×13.88cm。<br>
      v1.72.5 侧栏「单据中心」子项顺序改成配置成本表在前、单据列表在后；单据列表页右上角按钮也统一成配置成本表 / + 报价单 / + 合同 / + 送货单。<br>
      v1.72.4 工作台右上角按钮顺序调整：「配置成本表」挪到最前面，后面依次是 + 报价单 / + 合同 / + 送货单。<br>
      v1.72.3 修个人中心「界面偏好」里「登录后」下拉框文字被切：它沿用输入框的上下内边距又固定 32px 高，正文只剩 14px，中文字被裁掉一截；改成专门的 select 样式（左右留白、行高按高度算，箭头不压字），宽度也放宽到 160–200px。<br>
      v1.72.2 工作台「待跟进」只留没结束的合同（草稿、已签订、交货中），已完成的合同不再占位；对应的报价单本来就不重复列，完成的自动收起。<br>
      v1.72.1 修「直接更新」的落地方式：新代码先落到 .update-staging 暂存目录，等旧进程退出后由重启器一次性覆盖再起服务，端口沿用原样；重启器会把自己换成独立进程（否则旧进程一关，它会被控制台关闭事件带走），步骤日志写在 data/logs/update-*.log；设置页等不到接口返回时也继续等重启。
      v1.72.0 版本更新支持「直接更新」：Windows 部署发现有新版，点一下即可下载增量更新包（约 4MB，只含 server.js / src / web）覆盖代码并自动重启，不用再下 40MB 安装包；data 目录不动，旧代码备份到 data\\update-backup，起不来自动回滚。<br>
      v1.71.1 去掉重复标题：页面里已经有大标题时（工作台、客户档案、系统设置等），顶栏不再重复同一句并整条收起；单据详情这类二级页仍用顶栏显示「报价单 / 单号」。<br>
      v1.71.0 系统设置新增「版本更新」：查 GitHub Release 最新版本并与本机 VERSION 比对，有新版直接给安装包 / 离线包下载按钮；可设「下载线路」（自动 / 仅 GitHub / 仅加速代理）和「加速代理」（gh-proxy.com、gh-proxy.org、ghfast.top、自定义），只提示不自动下载安装。<br>
      v1.70.2 设置页「版本说明」按版本号从新到旧重排：之前 v1.24 以后的新条目插在列表顶部，v1.8–v1.23 那段还停在最上面升序排列，越看越乱。<br>
      v1.70.1 登录提示统一改成「该用户不存在」：管理员重复确认时不再显示「请再输一次用户名确认（第 n/m 次）」，界面与普通登录完全一致。<br>
      v1.70.0 启动改成后台常驻：双击「启动.bat」后按回车关窗服务不停，要停服务用「停止.bat」。<br>
      v1.69.7 修「点开始安装一直转圈」：启动窗口被鼠标选中会把服务挂起，现已关闭控制台快速编辑，向导提交超时也会给提示。<br>
      v1.69.6 侧栏和登录页的方形字标也统一成 CRM（英文名取前 3 个字母，中文名取前 2 个字）。<br>
      v1.69.5 图标统一换成 CRM：安装程序、桌面快捷方式、浏览器标签页都是红底白字 CRM。<br>
      v1.69.4 Release 里的安装包改用 ASCII 文件名 CRM-Installer-vX.exe（GitHub 会把中文资产名替换成点），下载后重命名不影响使用。<br>
      v1.69.3 自动构建挂 Release 那步改为纯 ASCII + REST API 上传（中文内联脚本被按 ANSI 解码会语法报错，中文文件名走 gh 参数会被转码），构建和上包都跑通了。<br>
      v1.69.2 修自动构建挂 Release 的那一步（Actions 的 PowerShell 默认遇错即停，探测 Release 时被中断）。<br>
      v1.69.1 Windows 安装包改为 GitHub Actions 自动构建：推 v* 标签就出 exe 并挂到 Release（工作流 windows-installer），不再需要在本机打包；也可以在 Actions 页手动运行，填一个 tag 给历史版本补包。<br>
      v1.69.0 新增 Windows 安装程序：双击后可以选解压位置、勾选创建桌面快捷方式，包内自带 Node 运行环境，装好桌面双击即用；同一个包也能直接覆盖升级（data 目录不动）。发新版后跑 toolsinstaller\build.ps1 即可重新生成安装包。<br>
      v1.68.0 游客界面和业务员统一：侧栏不再按身份藏「文件盖章 / 应收·回款」，游客点进去给「需要登录账户才能使用该功能」的提示，可一键去登录 / 注册；货品删除、文件「导入到章库」也改成点了才提示。顺带修掉头像清理里的 SQL 写法问题，启动时会清空指向已丢失头像文件的记录。<br>
      v1.67.2 系统名称统一为「CRM系统」（README 与默认值一致，仓库 / 镜像名不变）；系统设计文档整体重写：数据模型补齐应收 / 回款 / 核销、成本表、章库与盖章台账、条款模板等八张表，依赖说明改为 pdf-lib，新增「安装向导与登录方式」一节，文件存储补 avatars / brand / backup / logs，部署形态写清首装与升级的分界，演进清单与代码入口按现状重排。<br>
      v1.67.1 更新部署说明（新增「首次部署：安装向导」一章、data 目录新文件、密码模式与忘记密码处理、常见报错与检查清单）和项目交接文档（状态、功能表、ADR-007/008、坑 11–14、禁区与待办）；系统设计补 app_settings 表。启动日志会区分「首次部署」与「免密 / 密码登录」。<br>
      v1.67.0 新增安装向导：新机器第一次打开直接进 5 步向导——系统名称 / 副标题 / Logo、登录方式（免密或密码，免密时管理员连续登录 1–5 次可调）、管理员账户、数据库（内置 SQLite 或外置 MySQL 参数 + 端口测试）、公司抬头；安装时清掉内置的捷信通 / 悦智乐 / 安驰，改成向导里填的，全新部署不再预置 admin 账号。老库自动视为已安装，不弹向导。系统设置里新增「系统信息」卡，可随时改名、换 Logo、切换登录方式。<br>
      v1.66.3 两枚章的排法定死：16–30 页固定两枚「前 15 页 + 末 15 页」，重叠 / 不重叠选哪个都一样——30 页正好 1–15、16–30 各管满，26 页是 1–15、12–26 压 4 页，29 页是 1–15、15–29。超过 30 页才有重叠 / 不重叠的区别；弹窗里那个下拉 30 页及以下自动收起，页数说明直接写「相邻两枚重叠 N 页 / 不重叠」。<br>
      v1.66.2 骑缝章的阶梯改成从上往下：第 1 枚贴最高处，往后每枚降一个台阶，翻页看是往下走的阶梯（之前是第 1 枚在最低处、往后往上爬）。预览和 PDF 同步，每枚之间仍严格等距，重叠区同一页上的两条也是上一枚在上、下一枚在下。<br>
      v1.66.1 修正骑缝章的每枚页数：一枚章固定管 15 页（上一版误做成 10 页）。重叠排法下相邻两枚起页最多隔 13 页、必定压 2 页，起页在整段里均分——22 页是 2 枚（1/8 起），34 页是 3 枚（1/11/21 起），60 页是 5 枚；不重叠排法每枚各管 15 页（1/16/31 起）。三枚以上选重叠还是不重叠的下拉，34 页起出现。同时修了成品里章条的位置：现在每条都贴页边，和弹窗预览一致。<br>
      v1.66.0 骑缝章改成「每枚固定页数 + 全局等距」：页数多头按规矩加章，起页在整段里均分，所以每枚管的页数、枚与枚之间的页间距都一样。三枚以上可以选排法：重叠（相邻两枚必压 2 页，被压的那页上同时贴着上一枚和下一枚的条）或不重叠（每枚各管满页数）。上下台阶的间距改成章高多一点，重叠页上两枚章不会再糊在一起；页数太多放不下时仍整体压缩，不会单独挪某一枚。<br>
      v1.65.2 待跟进和应收的口径按业务顺序理顺：工作台的「待跟进」里，销售合同只要不是已取消都会列出来（草稿、已签订、交货中、已完成），不再只看还没送货的；「从合同导入应收」只认交货中和已完成的合同，签了还没交货的先在待跟进里盯着，交货后再生成应收。<br>
      v1.65.1 骑缝章的阶梯改成每枚之间严格等距：以前每枚章会各自被限制在纸张上下边内，靠近边的那几枚被单独夹住，台阶就忽大忽小。现在整组一起算位置，间距统一是章高的 55%；页数多到整组放不下时按能容纳的最大间距整体压缩，不会单独挪某一枚。预览里看到的台阶和盖出来的 PDF 完全一致。<br>
      v1.65.0 新增「应收 · 回款」：左边应收台账记该收的钱，可以从已签合同一键生成（草稿和取消的不列，生成过的自动跳过），也可以手工新增，约定回款日、发票号都能填；右边回款记录记实际到账，一笔钱可以按到期日自动冲，也可以手动勾几张应收分别冲，冲不完的留作预收余额下次接着冲。应收的已收、未收都由回款核销自动算，删回款、改金额都会跟着回退，不会对不上账。台账按未结清优先排，逾期标红显示逾期天数，四格随时看应收总额、已回款、未回款、逾期未收，两个标签都能导出 CSV。仓库账号和游客看不到这块。<br>
      v1.64.0 骑缝章改成每枚最多管 15 页：超过 15 页会自动再起一枚章，章与章的位置逐级错开成阶梯状，页数再多章也不会被切成细线。盖章弹窗会显示这单共几页、分几枚章，预览里看到的就是实际位置。<br>
      v1.63.2 修复个人中心切皮肤时「已使用」标记不跟着走：从暮光紫切回静谧蓝，整站颜色变了，但蓝卡不亮、紫卡还挂着「已使用」。现在点哪个颜色，选中框就移到哪个。<br>
      v1.63.1 自动备份改成「有变化才备」：每天先比对业务数据，单据、客户、货品、文件、账号等有新增或修改才生成新备份；当天什么都没改就跳过，不占空间。审计日志、单号流水、每日毒鸡汤、登录时间不算改动。手动点「立即备份」仍然每次都备，设置页会多一行「上次检查」说明这次是跳过还是备份。<br>
      v1.63.0 新增每日自动备份：每天凌晨 2:00 自动把数据库压缩备份到备份目录，上传的附件做增量镜像（同名不重复复制）。数据库保留 14 天每天一份 + 12 个周份 + 12 个月份，附件只存一份，不随天数翻倍。设置页「数据备份」能看上次备份时间、成功还是失败、占用了多少空间，可以立即备份、下载备份、从备份恢复；恢复前会自动给当前数据留一份快照。备份目录可以指到 NAS 共享盘（环境变量 BACKUP_DIR）。本机实测：19 张单据压缩后约 0.6MB 一份，附件 4.9MB，总占用约 27MB，每次跑 0.3 秒。<br>
      v1.62.0 个人中心升级成个人工作台：上面「我这个月」看自己的报价/合同/送货数量和金额、合同累计、两张待跟进、仓库待接收与处理中；中间「开单默认值」设默认公司抬头、默认经办人、常用收货地址，新建单据自动带出（合同选了客户档案会换成客户自己的地址）；「界面偏好」能选标准/大字字号、舒适/紧凑表格、登录后默认打开哪一页，点一下全站生效；「我的文件」显示数量和占用、最大的 5 个文件。姓名和电话也能自己改，不用再找管理员。<br>
      v1.61.1 修复换头像后旧图文件偶尔没删掉的小问题：图片正被浏览器打开时 Windows 不让删，改为过一会儿自动重试；服务启动时也会顺手清掉没有账号引用的旧头像文件。<br>
      v1.61.0 个人中心可以换头像：点大头像选一张图，系统自动居中裁成方图、压到 512×512 再传（几 MB 的手机照片也就几十 KB），左下角圆形头像和这里同时变；想换随时再点，想撤就点「移除头像」回到姓名首字。仓库账号、游客同样能换。<br>
      v1.60.0 新增「个人中心」：点左下角头像或名字进去，能看自己的用户名、身份、电话，还能挑皮肤配色——静谧蓝、樱花粉、暖阳金、竹青绿、暮光紫五套，点一下全站立即换色（主按钮、导航选中、链接、KPI 色条、背景天光一起变），选择保存到账号，换电脑登录还是这套。<br>
      v1.59.0 全站换成毛玻璃风格：浅蓝天空光斑做底，侧栏、顶栏、卡片、弹窗都是半透明白 + 背景模糊，边角更圆、阴影更散；表格改成极淡行线，输入框像压在玻璃上的白色磨砂片。打印 / 导出 PDF 仍是纯白底，不受影响；浏览器不支持背景模糊时自动退回浅白底，字照样看得清。<br>
      v1.58.0 文件盖章页也支持在线预览：章库卡片点缩略图放大看章图（可缩放、旋转），合同列表每行多一个「预览」——待盖章的看原件 PDF，已盖章的直接看盖完的那份；和文件库共用同一套预览弹窗。<br>
      v1.57.1 游客不能再删除货品：货品库里游客只剩「编辑」，删除入口不显示；接口层面也直接拒绝游客删除并提示注册账号后再操作。游客仍可新增和修改货品。<br>
      v1.57.0 文件库支持在线预览：点缩略图或「预览」直接在页内看图片和 PDF；图片能放大、缩小、旋转、适应窗口，双击在 100% 与 200% 之间切换；PDF 用浏览器内置阅读器内嵌显示；其他格式提示下载查看。每个预览都带「新窗口打开」和「下载」。<br>
      v1.56.1 修复日期框中文占位样式与页面通用空状态样式同名冲突，筛选区不再多出一段空白；日期块改用 flex 排版，两行筛选布局在各分辨率下都紧凑。<br>
      v1.56.0 单据列表加“导出 CSV”，导的就是当前筛选出来的那批（最多 2 万行，Excel 直接打开不乱码）；筛选区压成两排，筛选/重置和“本月 · 上月 · 近 7 天 · 近 30 天 · 近 90 天 · 不限日期”放第二排，点一下自动带日期；日期框空着时显示“开始日期 / 结束日期”，不再是 mm/dd/yyyy。待跟进卡片显示“已放 N 天”，满 7 天标黄、满 15 天标红。<br>
      v1.55.0 仓库打单页也加上「今日毒鸡汤」，仓库账号登录就能看到当天这句，和工作台是同一句、同一套发放规则。<br>
      v1.54.1 工作台毒鸡汤卡片去掉下方「今日毒鸡汤 · 每天一碗，不重样」那行小字，只留句子。<br>
      v1.54.0 工作台新增“今日毒鸡汤”：内置 1197 条语料，每人每天一碗，当天固定、刷新不变，第二天自动换且不跟本人以前的重样；同一天不同账号尽量不重。<br>
      v1.53.1 管理员二次确认改成静默：第一遍输完管理员用户名后页面不出现任何“二次确认”字样，跟普通登录页一模一样，只回一句“用户名不存在，请先注册”；再输一遍同一个用户名才进系统。第二遍换名字或超时也是这句提示，从头再输两遍。<br>
      v1.53.0 管理员账号改成二次确认登录：第一遍输完管理员用户名不发 token，要再输一次同一个用户名才进；两遍不一致就作废、回到第一步重输两遍（v1.53.1 起页面不再显示任何二次确认提示）。业务员、仓库、游客登录不变。<br>
      v1.52.3 修复登录第一遍提示“用户名不存在”、再输一遍才进：手机键盘自动大写（Admin）、全角字母、粘贴带的零宽字符或多余空格导致匹配不上；现在登录先归一化再查，还不中按大小写不敏感兜底，登录框也关掉了自动大写与拼写纠正。<br>
      v1.52.2 游客说明卡鼠标悬停暂停倒计时（手机按住也算），移开继续，暂停最多 15 秒。<br>
      v1.52.1 游客模式说明卡 5 秒后自动收起，按按钮仍立即关闭。<br>
      v1.52.0 报价单、合同在手机上补上预览：窄屏顶栏多一个「预览」按钮，整屏看单据效果，「← 编辑」退回；桌面端不变（模板 v3.0 / v1.7）。<br>
      v1.51.0 进临时游客模式先弹说明：对比游客与注册账号（业务员）的数据归属、可做与不可做的事情，并给出「注册账号，保存这些数据」入口，注册后游客数据自动并入。<br>
      v1.50.0 送货单字号默认就是预设（标头 135% / 单据信息 130% / 货物明细 115%），新环境打开即按三联纸调好的比例；老环境只要没自己改过字号，也一次性升成预设，改过的不动。<br>
      v1.49.0 送货单模板去掉「记录备份」「关于」两个旧版入口（单据统一存系统，左侧栏只剩 录单 / 版式字号 / 选项列宽，与报价单、合同一致）；报价单（v2.9）、合同（v1.6）补上「表格内容回写模型」兜底，输入法或浏览器自动填充只触发 change 时，预览、打印、保存也不会少行。<br>
      v1.48.1 修复仓库打单「录两行只打印一行」：送货单模板里自动暂存会把空行从模型里删掉，表格行号与模型错位，之后在第二、三行输入的内容只留在表格、没进单据（合计和打印预览都少那一行）。现在暂存/保存/打印都只读取不删行，输入前自动补齐行号，并新增“表格内容回写模型”，合计、预览、打印、导出与表格永远一致；粘贴 Excel 也改按表格当前列顺序对号入座，数量列为空会提示。<br>
      v1.48.0 手机端适配：窄屏时侧栏收成顶部一条，点左上角菜单按钮展开整块导航（当前页高亮、分组仍可折叠），点条目录入自动收起；操作按钮改两列排布，表格在卡片内左右滑动。<br>
      v1.47.0 单据中心改成可折叠分组：侧栏「单据中心」点标题可展开/收起并记住状态，下设「单据列表」「配置成本表」两个缩进子项，配置成本表从一级入口移进分组。<br>
      v1.46.0 主界面视觉刷新：侧栏、顶栏、卡片、按钮、表格、工作台统一圆角与层次，功能与操作路径完全不变。<br>
      v1.45.0 报价单模板去掉「记录」「备份」两个旧版入口（和销售合同一致）：单据已存服务器，「记录」看单据中心、备份用系统设置；清空本单移到顶栏。<br>
      v1.44.0 条款模板可以设「默认」：每个单据类型只有一个默认，新建报价单/合同时自动把默认条款带出来；条款已经改过（草稿里动过）的不覆盖。<br>
      v1.43.0 条款可以存成「我的条款模板」：销售合同和报价单都支持，一个账号可存多个、自己起名，套用/覆盖/删除都在条款面板里；模板只属于当前账号，别人看不到也用不了。<br>
      v1.42.1 成本表导出 Excel 时，「客户名称」「品名」「配置名称」三行移到表格最上面（原来在最下面），打开文件先看到是谁的什么机器。<br>
      v1.42.0 新增「系统日志」页（仅系统管理员可见）：按成员、操作类型、日期和关键词查全系统操作轨迹，可导出 CSV；回收站恢复/永久删除、文件删除也补进日志。<br>
      v1.41.0 销售合同模板去掉「记录」「备份」两个旧版入口：单据已存在服务器，「记录」看单据中心、备份用系统设置的数据备份；「清空本单」移到顶栏。<br>
      v1.40.0 保存成本表时把配件明细和整机配置一起写进货品库（配件按「档位+型号」、整机按「品名+配置名称」），下次开单输型号即可带出价格。<br>
      v1.39.0 设置页「版本说明」改为折叠面板，默认收起，点标题展开逐条查看。<br>
      v1.38.5 每次发版会自动生成 Release 离线包（amd64 镜像 tar.gz + 校验文件），镜像站拉不动时下载后 <code>docker load</code> 即可升级。<br>
      v1.38.4 成本表「加点方案」默认给三档 5% / 15% / 25%，三张卡片并排一行显示，不用再手动加。<br>
      v1.38.3 单据详情页左上角加「← 返回」，按来路退回上一页（单据中心 / 客户档案 / 工作台）。<br>
      v1.38.2 报价单 / 合同 / 送货单的明细联想里去掉行尾「✕」删除按钮，选货时不会再误删货品库或客户库数据（删行仍用上方「删除本行 / 删除选中行」）。<br>
      v1.38.1 货品联想改成单行显示：品名 + 型号 + 参考价一行排开，下拉更窄；点到联想列表和输入框以外的地方会自动收起。<br>
      v1.38.0 成本表新增「品名」：生成报价单时只带一行——品名 + 配置名称 + 加点后的含税总价，机箱/主板/CPU 等配件明细不再写进报价单。<br>
      v1.37.0 公司抬头改为后台可维护：管理员可新增 / 删除抬头，单独上传 Logo，并给每家抬头设置内置电子章（从共享章库选一枚或直接上传，自动去白底）；报价单 / 合同生成器的主体按钮按后台抬头动态生成，编号前缀跟着公司代码走。<br>
      v1.36.2 安全清理：移除报价单 / 合同生成器里内嵌的三枚电子章，默认不再自带章图，制单时从「文件盖章」的共享章库选择。<br>
      v1.36.1 改价回写改成「保存时才更新」：填了新价先记着，保存成本表 / 报价单 / 合同成功后统一回写货品库并刷新价格更新时间。<br>
      v1.36.0 参考价机制扩展到报价单与合同：生成器里从货品库带出的单价灰字显示、金额列按时效提示（3 天灰 / 7 天黄 / 15 天红），点进即清空、手填才算确认并同步货品库；成本表生成报价单时参考价行也一并带过去，未确认行不计入单据金额、打印留空。<br>
      v1.35.0 货品库放开权限：任何登录账号都能编辑、删除任意货品。<br>
      v1.34.0 成本表确认新价后自动回写货品库参考单价并刷新价格更新时间；货品库新增「价格更新时间」列。<br>
      v1.33.2 点进灰色参考价单元格先清空，方便直接填自己的单价；不填就走自动还原参考价。<br>
      v1.33.1 参考价行的含税金额列只显示时效提示、不显示金额，参考价不计入合计/报价单/导出。<br>
      v1.33.0 成本表从货品库带出的价格先作参考价（灰字），含税金额列按时效提示「此金额 N 日未更新」，3 天灰 / 7 天黄 / 15 天红，手动填过金额即消失；硬盘类货品按容量自动归类固态/机械。<br>
      v1.32.3 成本表「数量」默认留空（计算按 1 件），表格数字框去掉原生上下小箭头。<br>
      v1.32.2 成本表新建时默认九行固定配件（机箱/主板/CPU/内存/固态硬盘/机械硬盘/显卡/电源/其他），配件纯文本直接填，空行不保存也不进报价单。<br>
      v1.32.1 成本表「配件」改回纯文本显示，点击弹出九个固定档位候选面板，可键盘选择也可手填。<br>
      v1.32.0 成本表「配件」改为固定档位下拉：机箱/主板/CPU/内存/固态硬盘/机械硬盘/显卡/电源/其他，添加一行自动补未用档位。<br>
      v1.31.1 成本表联想下拉改为“有输入才出现”：型号栏、客户栏为空时不弹候选，输入关键字才联想。<br>
      v1.31.0 成本表界面重做：客户/型号改自绘联想下拉（带规格与参考价，↑↓回车可选），加点方案卡片化，生成报价单时可任选一档加点再生成。<br>
      v1.30.0 新增「配置成本表」：配件按税点联动未税/含税、多档加点，可与货品库、客户档案关联，一键生成草稿报价单并导出 Excel。<br>
      v1.29.2 镜像可同步发布到 Docker Hub（配 DOCKERHUB_USERNAME/DOCKERHUB_TOKEN 即生效），compose 增加 Docker Hub 备选源。<br>
      v1.29.1 版本号改由 VERSION 文件提供，发版不再让 Docker 依赖层失效，升级只拉代码层。<br>
      v1.29.0 新增「后台启动.vbs」，双击即可无窗口后台运行，日志写入 datalogs。<br>
      v1.28.2 回收站页去掉“保管 30 天”说明句，只保留标题与列表。<br>
      v1.28.1 回收站「永久删除」对业务员按彻底删除呈现（不再提示管理员保管区），管理员照旧可恢复。<br>
      v1.28.0 章库默认折叠；文件库里图片可一键「导入到章库」，误删的章能找回。<br>
      v1.27.0 左侧「电子章」改名「文件盖章」；章库区域可折叠，收起状态会记住。<br>
      v1.26.0 回收站改两级保留：移出回收站后先进管理员保管区再留 30 天，只有管理员能恢复，期满才彻底删文件。<br>
      v1.25.3 修复章图裁剪位置错位（缩略显示时比例换算反了）。<br>
      v1.25.2 修复文件库没有删除按钮；删除被合同盖章引用的文件会连带移出那些记录。<br>
      v1.25.1 电子章页的「上传人」只对管理员显示。<br>
      v1.25.0 电子章支持手动裁剪：拖四角改范围、可锁正方形、一键自动裁到章边，保存后替换章图。<br>
      v1.24.1 预览组件的加载兜底：个别浏览器拦 .mjs 时自动改用 .js，失败可点「重试」。<br>
      v1.24.0 盖章弹窗支持实时预览：左边显示真实页面，鼠标拖动章摆位置，直径、角度、页码边调边看；骑缝章可上下拖动调垂直位置。</div>
      v1.23.1 修复业务员看不到盖章入口的问题（接口没返回上传人）。<br>
      v1.23.0 电子章页新增“合同盖章”：上传客户合同 PDF，选章盖单章或骑缝章，生成新的已盖章 PDF，可重命名、下载；文件进上传人自己的文件库。<br>
      v1.22.2 系统内的「打印 / 另存为 PDF」也自动命名：打印页和编辑器直接打印时，PDF 默认文件名是“客户名+类型+单号”。<br>
      v1.22.1 明确范围：只改导出 PDF/Word 的文件名；单据编号、单据名称、记录名和 Excel 导出名都不变。<br>
      v1.22.0 报价单/合同另存 PDF、导出 Word 的默认文件名改为「客户名+类型+单号」，如“新安电器报价单JXT-20261130001”“新安电器合同JXT-20261130001”。<br>
      v1.21.1 游客列表每行都有“转移数据”，没数据的游客也能一键清理身份。<br>
      v1.21.0 管理员可把游客名下的单据、客户、货品、文件一键转移给指定账号，同名客户与同款货品自动合并。<br>
      v1.20.0 管理员可以修改、删除任何成员创建的货品，普通账号仍只能改自己的。<br>
      v1.19.0 用户管理新增“临时游客”总览：列出全部游客 ID、状态、单据/客户/货品/文件数量和最近活动，可进入有数据游客的工作台。<br>
      v1.18.0 默认端口由 8099 改为 9000；每个游客分配稳定短 ID（如“游客 F84C”），在侧栏、顶部提示、成员下拉和单据制单人里显示。<br>
      v1.17.1 登录页把“注册新账号”和“临时游客模式”改为登录按钮下方的并排按钮，注册页同一位置改为“返回登录 / 临时游客模式”。<br>
      v1.17.0 单据中心管理员默认只看自己的单据，右上角“显示所有成员单据”一键切到全量；成员下拉改为“我的单据 / 全部成员 / 指定成员”。<br>
      v1.16.1 仓库打单列表改为单击查看、双击编辑；待接收单双击时自动接收并进入编辑；处理中单据的“完成”按钮移到“打印”之后。<br>
      v1.16.0 电子章改为全系统共享章库：支持一次上传多张、报价/合同盖章时自行选择，章图随单据保存快照；只有上传人和管理员可重命名、换图、删除；旧公司主体单枚章自动迁移到共享章库。<br>
      v1.15.1 修复 Windows 双击启动：批处理改为 ASCII + CRLF，避免中文被拆成命令；启动脚本优先使用系统 Node.js 22，检测不到时自动下载官方便携版到 runtime/node，无需安装 Node；重复双击会提示已在运行并打开浏览器。<br>
      v1.15.0 移除“主管”身份，只保留管理员、业务员、仓库和游客；管理员拥有全部权限，历史主管账号如存在则转为业务员。<br>
      v1.14.0 回收站单据增加“查看”，永久删除前可只读核对客户、金额、明细、备注、附件、删除人和剩余保留天数。<br>
      v1.13.0 单据编辑器增加本地草稿自动暂存与恢复，按账号和单据隔离；崩溃或误关后重新打开可恢复，保存成功自动清除，14 天过期。<br>
      v1.12.0 已生成下游单据的上游单据锁定客户、明细、金额等关键字段，只保留状态、备注和附件；列表按业务链分页，同一链不跨页；新增日期、客户和待转合同/待送货等快捷筛选。<br>
      v1.11.0 单据中心单击查看详情、双击进入编辑；详情流程图双击报价单或销售合同卡片也进入编辑。<br>
      v1.10.1 修复单据中心每页只显示 5 张的问题，恢复为每页 20 张，关联单据通常能整组放在同一页。<br>
      v1.10.0 单据中心按业务链分组，同一报价及合同、送货单折叠在“关联单据”标题下；组内按报价 → 合同 → 送货单排列，“关联”列显示直接上下游关系。<br>
      v1.9.10 报价单直转的送货单统一放到第三列；报价单转送货单时检查链路已有送货单并提示，继续生成自动使用未占用编号。<br>
      v1.9.9 单据链路改为横向流程图：报价单、销售合同、送货单用圆角卡片和箭头展示，多合同、多送货单按分支排列；手机端使用紧凑卡片。<br>
      v1.9.8 转合同/转送货单时，如果已有下游单据会提示“覆盖原单 / 另存新单”；另存自动递增编号并跳过已占用号码，详情链路改为树状结构。<br>
      v1.9.7 增加窄窗口与手机端适配：顶部横向导航、表格横向滑动不挤压；单据编辑器手机端上下排列，录入和预览都可正常使用。<br>
      v1.9.6 客户档案新增多行备注和客户附件，可记录付款方式、账期、成本加点，并上传付款资料、客户信息、合同扫描件。<br>
      v1.9.5 修复客户档案“累计金额”：同一订单的报价、合同不再重复相加，每个订单只计一次，优先取合同金额。<br>
      v1.9.4 送货单制单人随仓库流转自动变化：未交仓库显示本人，交仓库后显示“仓库”，仓库接收后显示接收人姓名；经办人显示提交人。<br>
      v1.9.3 单据详情显示完整业务链，报价单、合同、送货单三个节点不再互相消失。<br>
      v1.9.2 货品库改为全系统共享，只能修改或删除自己创建的货品；修正表头与金额右对齐。<br>
      v1.9.1 侧栏品牌图标改为红色 AC 字母标识，CRM系统下方显示版本号；修复客户档案列表表头与数据错位。<br>
      v1.9.0 单据编号统一为“公司代码+日期+三位流水”（如 JXT-20261128001），报价、合同、送货单共用当天流水；转换单据继承原编号。<br>
      v1.8.6 系统品牌名称改为“CRM系统”。<br>
      v1.8.5 仓库打单默认进入“全部”页签，“全部”放在最左侧。<br>
      v1.8.4 仓库可在仓库打单页直接手动新建送货单，无需接收业务员单据；保存后进入“处理中”，但仍不能新建报价单或合同。<br>
      v1.8.3 仓库可直接打印待接收送货单，打印时自动接收为“处理中”，编辑与完成权限仍仅限仓库账号。<br>
      v1.8.2 增加 GitHub tag 自动构建 Docker 镜像和飞牛 Watchtower 自动更新配置。<br>
      v1.8.1 送货单默认三联纸 214.7×139.8mm，货物明细默认 7 列：序号、存货编号、存货名称、规格型号、单位、数量、项目编号；仓库账号只显示仓库打单，业务员隐藏系统设置和用户管理，接收/编辑/完成仅仓库账号操作。<br>
      v1.8 新增“仓库”角色：业务员可把送货单交仓库，仓库接收后编辑、打印、完成；删除的单据和文件进入回收站保留 30 天，到期自动永久删除。<br>`;
var root = from_html(`<img class="size-full object-contain" alt=""/>`);
var root_1 = from_html(`<!> <input id="sysLogoFile" type="file" accept="image/*" hidden=""/> <!>`, 1);
var root_2 = from_html(`<option>免密码登录（输用户名就进）</option> <option>需要密码登录</option>`, 1);
var root_3 = from_html(`<option> </option>`);
var root_4 = from_html(`<div class="space-y-1.5"><!> <!></div>`);
var root_5 = from_html(`<div class="border-b border-border px-4 py-3.5"><div class="text-[13.5px] font-semibold text-foreground">系统信息</div> <p class="mt-0.5 text-[11.5px] leading-relaxed text-muted-foreground">登录页、侧栏和打印抬头都取这里的名称；安装向导里填过，之后随时能改。</p></div> <div class="p-4"><div class="grid grid-cols-1 gap-3 sm:grid-cols-2"><div class="space-y-1.5"><!> <!></div> <div class="space-y-1.5"><!> <!></div></div> <div class="mt-3 flex flex-wrap items-center gap-3"><div class="grid size-12 place-items-center overflow-hidden rounded-lg border border-border bg-muted/60 text-[11px] font-semibold text-muted-foreground"><!></div> <!></div> <div class="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2"><div class="space-y-1.5"><!> <!></div> <!></div> <p><!></p> <!></div>`, 1);
var root_6 = from_html(`<p> </p>`);
var root_7 = from_html(`<div class="rounded-lg bg-primary/6 px-3 py-2 text-foreground/80"> </div>`);
var root_8 = from_html(`<span class="text-destructive"> </span>`);
var root_9 = from_html(`<details class="mt-1"><summary class="cursor-pointer text-[12px] text-foreground">更新内容</summary> <div class="mt-1.5 whitespace-pre-wrap text-foreground/75"> </div></details>`);
var root_10 = from_html(`<div class="text-[12.5px] text-foreground">最新版本 <b> </b> </div> <div class="mt-2 flex flex-wrap items-center gap-2"><!> <!> <!> <!></div> <p class="mt-2"> </p> <!>`, 1);
var root_11 = from_html(`<option>自动（GitHub、官方镜像、加速代理）</option> <option>仅连接 GitHub</option> <option>仅使用加速代理</option>`, 1);
var root_12 = from_html(`<!> <option>自定义…</option>`, 1);
var root_13 = from_html(`<option>打开设置页时自动检查（10 分钟缓存）</option> <option>只在我点「检查更新」时检查</option>`, 1);
var root_14 = from_html(`<div class="border-b border-border px-4 py-3.5"><div class="flex flex-wrap items-center gap-2"><span class="text-[13.5px] font-semibold text-foreground">版本更新</span> <!></div> <p class="mt-0.5 text-[11.5px] leading-relaxed text-muted-foreground">去 GitHub Release 取最新版本号比对。只做提示，不会自动下载或安装。</p></div> <div class="p-4"><div class="flex flex-wrap items-center gap-2.5"><!> <span class="text-[11.5px] text-muted-foreground"> </span> <!></div> <!> <div class="mt-2.5 text-[11.5px] leading-relaxed text-muted-foreground"><!></div> <div class="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2"><div class="space-y-1.5"><!> <!></div> <div class="space-y-1.5"><!> <!></div> <!> <div class="space-y-1.5"><!> <!></div></div> <p class="mt-2.5 rounded-lg bg-warning/8 px-3 py-2 text-[11.5px] leading-relaxed text-foreground/70">加速代理由第三方提供，可获知本机 IP 地址及所下载的文件；GitHub 和官方镜像均连接失败时才会依次尝试。安装包请核对版本号与 sha256。</p> <!></div>`, 1);
var root_15 = from_html(`<img class="h-[38px] max-w-[120px] object-contain" alt=""/>`);
var root_16 = from_html(`<span class="text-[11.5px] text-muted-foreground">未上传</span>`);
var root_17 = from_html(`<!> <input type="file" accept="image/*" hidden=""/>`, 1);
var root_18 = from_html(`<img class="size-16 rounded-lg border border-border bg-card object-contain" alt=""/>`);
var root_19 = from_html(`<span class="text-[11.5px] text-warning">未设置</span>`);
var root_20 = from_html(`<div class="mt-1.5 flex flex-wrap items-center gap-1"><!> <!> <input type="file" accept="image/*" hidden=""/> <!></div>`);
var root_21 = from_html(`<div class="mt-3 flex flex-wrap items-center gap-2"><!> <!></div>`);
var root_22 = from_html(`<div class="rounded-xl border border-border bg-muted/25 p-3.5"><div class="flex items-center gap-3"><div class="grid size-11 shrink-0 place-items-center rounded-lg bg-primary/10 text-[13px] font-bold text-primary"> </div> <div class="min-w-0 flex-1"><div class="truncate text-[13px] font-semibold text-foreground"> </div> <div class="truncate text-[11.5px] text-muted-foreground"> </div></div></div> <div class="mt-3 space-y-1.5"><!> <!></div> <div class="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2"><div class="space-y-1.5"><!> <!></div> <div class="space-y-1.5"><!> <!></div> <div class="space-y-1.5"><!> <!></div> <div class="space-y-1.5"><!> <!></div> <div class="space-y-1.5 sm:col-span-2"><!> <!></div></div> <div class="mt-3 flex flex-wrap items-start gap-6"><div><div class="text-[11px] text-muted-foreground">抬头 Logo</div> <div class="mt-1 flex h-11 items-center"><!></div> <!></div> <div><div class="text-[11px] text-muted-foreground">内置电子章</div> <div class="mt-1 flex h-[68px] items-center"><!></div> <!></div></div> <!></div>`);
var root_23 = from_html(`<div class="grid grid-cols-1 gap-3 xl:grid-cols-2"></div>`);
var root_24 = from_html(`<div class="flex flex-wrap items-start gap-3 border-b border-border px-4 py-3.5"><div class="min-w-0 flex-1"><div class="text-[13.5px] font-semibold text-foreground">公司抬头</div> <p class="mt-0.5 text-[11.5px] leading-relaxed text-muted-foreground">报价单、合同、送货单可分别选择主体；编号前缀取公司代码。每家抬头可单独上传 Logo，并设置「内置电子章」——既可以从共享章库挑一枚，也可以直接上传新图，制单时自动套用。</p></div> <!></div> <div class="p-4"><!></div>`, 1);
var root_25 = from_html(`<p class="mt-2.5 rounded-lg bg-muted/60 px-3 py-2 text-[11.5px] leading-relaxed text-foreground/80"> </p>`);
var root_26 = from_html(`<div class="grid cursor-pointer place-items-center rounded-lg border border-dashed border-border bg-muted/40 px-3 py-6 text-[12.5px] text-muted-foreground transition-colors hover:border-ring/60 hover:text-foreground" role="button" tabindex="0">点击选择备份 JSON 文件</div> <input id="impInput" type="file" accept=".json,application/json" hidden=""/> <!>`, 1);
var root_27 = from_html(`<div class="rounded-lg border border-border bg-muted/40 px-3.5 py-2.5"><div class="text-[11px] text-muted-foreground">当前账号</div> <div class="mt-0.5 text-[12.5px] text-foreground"> </div></div> <p class="mt-2.5 text-[11.5px] leading-relaxed text-muted-foreground">登录方式见上方「系统信息」，可随时在免密与密码之间切换。用户名支持中文、字母、数字、下划线、点或短横；新用户可在登录页自助注册。<br/> 普通账号只能看到自己的工作台、客户、货品、单据和文件；管理员可查看全部成员，并在工作台按成员切换。</p> <details class="mt-2.5 rounded-lg border border-border px-3 py-2"><summary class="cursor-pointer text-[12.5px] font-medium text-foreground">版本说明（v1.8 起逐条）</summary> <div class="mt-2 text-[11.5px] leading-relaxed text-muted-foreground"></div></details>`, 1);
var root_28 = from_html(`<span> </span> <!> <!>`, 1);
var root_29 = from_html(`<span class="text-warning">还没有备份记录</span>`);
var root_30 = from_html(`<div> <span>数据没有变化，未生成新备份</span></div>`);
var root_31 = from_html(`<div> <span class="text-destructive">检查失败</span></div>`);
var root_32 = from_html(`<div> <!></div> <!> <div>数据库备份：<b class="text-foreground"> </b> </div> <div>附件镜像：<b class="text-foreground"> </b> </div> <div> </div> <div class="text-[11.5px]"> </div>`, 1);
var root_33 = from_html(`<!> <!> <!>`, 1);
var root_34 = from_html(`<div class="min-h-[22px] space-y-1 text-[12px] leading-relaxed text-muted-foreground"><!></div> <div class="mt-3 flex flex-wrap items-center gap-2"><!> <!></div>`, 1);
var root_35 = from_html(`<div class="text-[12px] leading-relaxed text-muted-foreground"> <br/> 建议每天备份 data 目录；部署到 NAS 用 Docker 挂载 /app/data 即可。</div>`);
var root_36 = from_html(`<button type="button" class="rounded-xl border border-border bg-card p-2 text-center transition-colors hover:border-primary/60 hover:bg-primary/5"><img class="mx-auto size-[72px] object-contain" alt=""/> <div class="mt-1.5 truncate text-[11.5px] text-foreground/80"> </div></button>`);
var root_37 = from_html(`<p class="rounded-lg bg-muted/70 px-3 py-2 text-[12px] text-muted-foreground"> </p> <div class="mt-2.5 grid max-h-[420px] grid-cols-[repeat(auto-fill,minmax(118px,1fr))] gap-2.5 overflow-auto thin-scroll"></div>`, 1);
var root_38 = from_html(`<!> <!>`, 1);
var root_39 = from_html(`<div class="grid grid-cols-1 gap-3 sm:grid-cols-2"><div class="space-y-1.5"><!> <!></div> <div class="space-y-1.5"><!> <!></div> <div class="space-y-1.5 sm:col-span-2"><!> <!></div> <div class="space-y-1.5"><!> <!></div> <div class="space-y-1.5"><!> <!></div> <div class="space-y-1.5"><!> <!></div> <div class="space-y-1.5 sm:col-span-2"><!> <!></div></div> <p class="mt-2.5 text-[11.5px] text-muted-foreground">创建后在卡片里上传 Logo、设置内置电子章。</p>`, 1);
var root_40 = from_html(`<div class="flex items-center gap-2.5 py-2.5"><div class="min-w-0 flex-1"><div class="text-[12.5px] font-medium text-foreground"> </div> <div class="mt-0.5 truncate text-[11.5px] text-muted-foreground"> </div></div> <!> <!></div>`);
var root_41 = from_html(`<p class="py-3 text-[12px] text-muted-foreground">还没有备份</p>`);
var root_42 = from_html(`<p class="rounded-lg bg-muted/70 px-3 py-2 text-[11.5px] text-muted-foreground">数据库保留 14 天每天一份 + 12 周 + 12 月；附件镜像是全量一份，恢复时自动补回缺失文件。</p> <div class="mt-2 divide-y divide-border/70"></div>`, 1);
var root_43 = from_html(`<div class="ui-v2"><!> <!> <!> <!> <!> <!> <!> <!> <!> <!> <!></div>`);
function Settings($$anchor, $$props) {
  push($$props, true);
  let ctx = prop($$props, "ctx", 7);
  const isAdmin = user_derived(() => ctx().state.user?.role === "admin");
  const version = user_derived(() => ctx().state.meta && ctx().state.meta.version || "1.48.1");
  let sysName = state("");
  let sysSub = state("");
  let sysLogo = state("");
  let authMode = state("open");
  let adminConfirm = state("2");
  let authPwd = state("");
  let hasPassword = state(false);
  let authError = state("");
  let savingSys = state(false);
  const openMode = user_derived(() => get(authMode) === "open");
  const UPD_REPO = "Y-NanLi/Centralized-management-system";
  const UPD_PROXIES = ["gh-proxy.com", "gh-proxy.org", "ghfast.top"];
  let updInfo = state(null);
  let updBusy = state(false);
  let updChannel = state("auto");
  let updProxy = state(proxy(UPD_PROXIES[0]));
  let updProxyCustom = state("");
  let updAuto = state("1");
  let updLastLine = state("");
  let updLastOk = state(true);
  let updApplying = state("");
  let updCheckLabel = state("检查更新");
  const proxyNow = user_derived(() => (get(updProxy) === "__custom" ? String(get(updProxyCustom) || "").trim() : get(updProxy) || UPD_PROXIES[0]).replace(/^https?:\/\//i, "").replace(/\/+$/, ""));
  function whenText(iso) {
    if (!iso) return "—";
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "—";
    const p = (n) => String(n).padStart(2, "0");
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
  }
  function downloadUrl(rawUrl) {
    if (!rawUrl) return "";
    return get(updChannel) === "github" ? rawUrl : `https://${get(proxyNow)}/${rawUrl}`;
  }
  function assetLink(name) {
    const tag = get(updInfo) && get(updInfo).tag || "v" + (get(updInfo) && get(updInfo).latest);
    return downloadUrl(`https://github.com/${UPD_REPO}/releases/download/${tag}/${name}`);
  }
  const updStateText = user_derived(() => {
    if (!get(updInfo)) return "未检查";
    if (get(updInfo).has_error) return "检查失败";
    if (get(updInfo).has_update) return `有新版本 v${get(updInfo).latest}`;
    return `已是最新 v${get(updInfo).current}`;
  });
  const updMetaText = user_derived(() => {
    if (!get(updInfo)) return "上次检查：—";
    return `上次检查：${whenText(get(updInfo).checked_at)}${get(updInfo).source ? " · " + get(updInfo).source : ""}${get(updInfo).cached ? " · 缓存" : ""}`;
  });
  const updNoUpdateText = user_derived(() => {
    if (!get(updInfo) || get(updInfo).has_error || get(updInfo).has_update) return "";
    const cmp = (() => {
      const a = String(get(updInfo).current || "").split(".").map((x) => parseInt(x, 10) || 0);
      const b = String(get(updInfo).latest || "").split(".").map((x) => parseInt(x, 10) || 0);
      for (let i = 0; i < Math.max(a.length, b.length); i += 1) {
        if ((a[i] || 0) !== (b[i] || 0)) return (a[i] || 0) > (b[i] || 0) ? 1 : -1;
      }
      return 0;
    })();
    if (!get(updInfo).latest) return "";
    return cmp > 0 ? `线上最新 v${get(updInfo).latest}，本机 v${get(updInfo).current} 比它新（开发版或预发布），不用升级。` : `最新版本 v${get(updInfo).latest}，和当前版本一致，不用升级。`;
  });
  const zipKb = user_derived(() => get(updInfo) && get(updInfo).update_asset ? Math.round((get(updInfo).update_asset.size || 0) / 1024) : 0);
  const zipText = user_derived(() => get(zipKb) < 1024 ? get(zipKb) + "KB" : (get(zipKb) / 1024).toFixed(1) + "MB");
  async function runCheck(force) {
    set(updBusy, true);
    set(updCheckLabel, "检查中…");
    try {
      const r = await ctx().api("/system/update" + (force ? "?force=1" : ""), { timeout: 4e4 });
      set(updInfo, r, true);
      if (force) ctx().toast(r.has_update ? `发现新版本 v${r.latest}` : "已是最新版本");
    } catch (e) {
      set(
        updInfo,
        {
          has_error: true,
          error: e.message,
          current: get(version),
          checked_at: (/* @__PURE__ */ new Date()).toISOString()
        },
        true
      );
      if (force) ctx().toast(e.message, true);
    } finally {
      set(updBusy, false);
      set(updCheckLabel, "检查更新");
    }
  }
  async function waitRestart() {
    const t0 = Date.now();
    while (Date.now() - t0 < 18e4) {
      await new Promise((r) => setTimeout(r, 2500));
      try {
        const r = await fetch("/api/public/bootstrap?_=" + Date.now(), { cache: "no-store" });
        if (r.ok) {
          const j = await r.json();
          if (j && j.ok) {
            location.reload();
            return;
          }
        }
      } catch {
      }
    }
    set(updApplying, "等了 3 分钟服务还没起来，可能已自动回滚。请刷新页面看「上次更新结果」，或到 data\\logs 看启动日志。");
  }
  async function doApply() {
    if (!get(updInfo) || !get(updInfo).has_update) return;
    const ok = await ctx().confirmBox(`将从 GitHub 下载 v${get(updInfo).latest} 的增量更新包（约 ${get(zipText)}），校验后覆盖 server.js / src / web，然后自动重启服务。
data 目录（数据库、附件、备份）不会动；旧代码会备份到 data\\update-backup，启动失败会自动回滚。
更新期间页面会短暂打不开，不要重复点。`, "开始更新");
    if (!ok) return;
    set(updApplying, `正在下载并校验 v${get(updInfo).latest} 更新包，完成后服务会自动重启，页面会自动刷新…`);
    try {
      const r = await ctx().api("/system/update/apply", { method: "POST", timeout: 3e5 });
      set(updApplying, `已换上 v${r.to} 的代码（${Math.round((r.ms || 0) / 1e3)} 秒），正在重启服务…`);
      waitRestart();
    } catch (e) {
      set(updApplying, `服务正在重启（${e.message}），页面会在起来后自动刷新…`);
      waitRestart();
    }
  }
  async function saveUpdSettings() {
    try {
      await ctx().api("/system/update/settings", {
        method: "PUT",
        body: {
          channel: get(updChannel),
          proxy: get(proxyNow),
          auto: get(updAuto)
        }
      });
      ctx().toast("更新设置已保存");
    } catch (e) {
      ctx().toast(e.message, true);
    }
  }
  let companies = state(proxy([]));
  let stampList = state(proxy([]));
  let pickFor = state(null);
  let addOpen = state(false);
  let nc = state(proxy({
    code: "",
    short_name: "",
    name: "",
    rep: "",
    phone: "",
    fax: "",
    addr: ""
  }));
  async function reloadCompanies() {
    set(companies, await ctx().api("/companies"), true);
    ctx().state.companies = get(companies);
  }
  function processStampFile(file) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const im = new Image();
      im.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error("这张图打不开，换 PNG 或 JPG"));
      };
      im.onload = () => {
        try {
          const W = im.naturalWidth, H = im.naturalHeight;
          const c1 = document.createElement("canvas");
          c1.width = W;
          c1.height = H;
          const g1 = c1.getContext("2d");
          g1.drawImage(im, 0, 0, W, H);
          const d = g1.getImageData(0, 0, W, H);
          const px = d.data;
          let minX = W, minY = H, maxX = -1, maxY = -1;
          for (let i = 0; i < px.length; i += 4) {
            const mn = Math.min(px[i], px[i + 1], px[i + 2]);
            const a = Math.round(px[i + 3] * Math.min(255, (255 - mn) * 1.35) / 255);
            px[i + 3] = a;
            if (a > 16) {
              const p = i >> 2, x = p % W, y = (p - x) / W;
              if (x < minX) minX = x;
              if (x > maxX) maxX = x;
              if (y < minY) minY = y;
              if (y > maxY) maxY = y;
            }
          }
          URL.revokeObjectURL(url);
          if (maxX < minX || maxY < minY) {
            reject(new Error("图里没找到章，整张是白的？"));
            return;
          }
          g1.putImageData(d, 0, 0);
          const side = Math.max(maxX - minX + 1, maxY - minY + 1);
          const cx = (minX + maxX + 1) / 2, cy = (minY + maxY + 1) / 2;
          const outW = Math.min(1024, Math.round(side));
          const c2 = document.createElement("canvas");
          c2.width = outW;
          c2.height = outW;
          const g2 = c2.getContext("2d");
          g2.imageSmoothingQuality = "high";
          g2.drawImage(c1, cx - side / 2, cy - side / 2, side, side, 0, 0, outW, outW);
          c2.toBlob((blob) => blob ? resolve(blob) : reject(new Error("章图处理失败")), "image/png");
        } catch (e) {
          URL.revokeObjectURL(url);
          reject(e);
        }
      };
      im.src = url;
    });
  }
  async function onPickCompanyFile(e, id, kind) {
    const input = e.currentTarget;
    const f = input.files && input.files[0];
    input.value = "";
    if (!f) return;
    try {
      let blob = f;
      if (kind === "stamp") {
        try {
          blob = await processStampFile(f);
        } catch (err) {
          ctx().toast(err.message, true);
          return;
        }
      }
      const fd = new FormData();
      fd.append("file", blob, kind === "stamp" ? "stamp.png" : f.name || "logo.png");
      await ctx().api(`/companies/${id}/${kind}`, { method: "POST", body: fd });
      ctx().toast(kind === "stamp" ? "电子章已上传，制单时会自动套用" : "Logo 已上传");
      await reloadCompanies();
    } catch (err) {
      ctx().toast(err.message, true);
    }
  }
  async function openPicker(c) {
    try {
      const list = await ctx().api("/stamps");
      if (!Array.isArray(list) || !list.length) {
        ctx().toast("章库还没有电子章，可以直接上传一张");
        return;
      }
      set(stampList, list, true);
      set(pickFor, c, true);
    } catch (e) {
      ctx().toast(e.message, true);
    }
  }
  async function chooseStamp(s) {
    if (!get(pickFor)) return;
    try {
      await ctx().api(`/companies/${get(pickFor).id}/stamp-pick`, { method: "POST", body: { file_id: Number(s.file_id) } });
      set(pickFor, null);
      ctx().toast("已设为内置电子章");
      await reloadCompanies();
    } catch (e) {
      ctx().toast(e.message, true);
    }
  }
  async function saveCompany(c) {
    try {
      await ctx().api("/companies/" + c.id, {
        method: "PUT",
        body: {
          name: c.name,
          short_name: c.short_name,
          rep: c.rep,
          phone: c.phone,
          fax: c.fax,
          addr: c.addr
        }
      });
      ctx().toast("已保存");
      await reloadCompanies();
    } catch (e) {
      ctx().toast(e.message, true);
    }
  }
  async function clearStamp(c) {
    try {
      await ctx().api(`/companies/${c.id}/stamp`, { method: "DELETE" });
      ctx().toast("已清除内置电子章");
      await reloadCompanies();
    } catch (e) {
      ctx().toast(e.message, true);
    }
  }
  async function delCompany(c) {
    if (!await ctx().confirmBox(`删除「${c.short_name || c.name}」这家抬头？有单据或成本表在用就不能删。`, "删除")) return;
    try {
      await ctx().api("/companies/" + c.id, { method: "DELETE" });
      ctx().toast("已删除");
      await reloadCompanies();
    } catch (e) {
      ctx().toast(e.message, true);
    }
  }
  async function createCompany() {
    const body = { ...get(nc) };
    if (!body.code || !body.name) {
      ctx().toast("公司代码和全称要填", true);
      return;
    }
    try {
      await ctx().api("/companies", { method: "POST", body });
      set(addOpen, false);
      set(
        nc,
        {
          code: "",
          short_name: "",
          name: "",
          rep: "",
          phone: "",
          fax: "",
          addr: ""
        },
        true
      );
      ctx().toast("已创建，接着传 Logo 和电子章");
      await reloadCompanies();
    } catch (e) {
      ctx().toast(e.message, true);
    }
  }
  let impText = state("");
  async function onImport(e) {
    const input = e.currentTarget;
    const f = input.files && input.files[0];
    input.value = "";
    if (!f) return;
    const fd = new FormData();
    fd.append("file", f);
    set(impText, "正在导入…");
    try {
      const r = await ctx().api("/import/legacy", { method: "POST", body: fd });
      set(impText, `导入完成：客户 ${r.customers} 家，货品 ${r.products} 条，单据 ${r.documents} 张，跳过 ${r.skipped} 张。` + (r.errors && r.errors.length ? " 提示：" + r.errors.slice(0, 5).join("；") : ""));
      ctx().state.customers = await ctx().api("/customers");
      ctx().state.products = await ctx().api("/products");
      ctx().toast("导入完成");
    } catch (e2) {
      set(impText, "");
      ctx().toast(e2.message, true);
    }
  }
  let bk = state(null);
  let bkError = state("");
  let bkBusy = state(false);
  let bkListOpen = state(false);
  let bkItems = state(proxy([]));
  function bytes(b) {
    const n = Number(b) || 0;
    if (n >= 1073741824) return (n / 1073741824).toFixed(2) + " GB";
    if (n >= 1048576) return (n / 1048576).toFixed(2) + " MB";
    if (n >= 1024) return Math.round(n / 1024) + " KB";
    return n + " B";
  }
  function dtFromName(n) {
    const m = /^app-(\d{4})(\d{2})(\d{2})-(\d{2})(\d{2})(\d{2})/.exec(String(n || ""));
    return m ? `${m[1]}-${m[2]}-${m[3]} ${m[4]}:${m[5]}` : String(n || "");
  }
  async function loadBk() {
    if (!get(isAdmin)) return;
    try {
      set(bk, await ctx().api("/backup/status"), true);
      set(bkError, "");
    } catch (e) {
      set(bkError, e.message, true);
    }
  }
  function bkDownload(name) {
    if (!name) {
      ctx().toast("还没有可下载的备份", true);
      return;
    }
    window.open(`/api/backup/download?name=${encodeURIComponent(name)}&token=${encodeURIComponent(ctx().state.token || "")}`, "_blank");
  }
  async function runBackup() {
    set(bkBusy, true);
    try {
      const r = await ctx().api("/backup/run", { method: "POST", body: {} });
      ctx().toast(`备份完成：数据库 ${bytes(r.db.gzBytes)}，附件新增 ${r.files.copied} 个`);
      await loadBk();
    } catch (e) {
      ctx().toast(e.message, true);
    } finally {
      set(bkBusy, false);
    }
  }
  async function downloadLatest() {
    try {
      const s = await ctx().api("/backup/status");
      bkDownload(s.db.newest && s.db.newest.name);
    } catch (e) {
      ctx().toast(e.message, true);
    }
  }
  async function openBkList() {
    try {
      const data = await ctx().api("/backup/list");
      set(bkItems, data.items || [], true);
      set(bkListOpen, true);
    } catch (e) {
      ctx().toast(e.message, true);
    }
  }
  async function restoreFrom(name) {
    if (!await ctx().confirmBox(`恢复会用这份 ${dtFromName(name)} 的备份覆盖当前数据库。恢复前系统会先自动保存一份当前数据的快照，恢复完成后页面会刷新。`, "确认恢复")) return;
    if (!await ctx().confirmBox("再确认一次：这份备份之后录入的单据、客户和文件记录将不再显示（原库快照仍保留在备份目录里，可以再换回来）。", "我确认恢复")) return;
    try {
      const r = await ctx().api("/backup/restore", { method: "POST", body: { name } });
      set(bkListOpen, false);
      ctx().toast(`已恢复，附件补回 ${r.files.restored} 个，正在刷新…`);
      setTimeout(() => location.reload(), 1200);
    } catch (e) {
      ctx().toast(e.message, true);
    }
  }
  async function exportJson() {
    try {
      const data = await ctx().api("/export/backup");
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json;charset=utf-8" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "CRM系统备份_" + ctx().today() + ".json";
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1e3);
      ctx().toast("已导出备份");
    } catch (e) {
      ctx().toast(e.message, true);
    }
  }
  async function saveSystem() {
    const name = String(get(sysName) || "").trim();
    if (!name) {
      ctx().toast("系统名称不能空", true);
      return;
    }
    set(savingSys, true);
    try {
      await ctx().api("/system/brand", {
        method: "PUT",
        body: { sys_name: name, sys_sub: String(get(sysSub) || "").trim() }
      });
      const auth = await ctx().api("/system/auth", {
        method: "PUT",
        body: {
          auth_mode: get(authMode),
          admin_confirm: Number(get(adminConfirm)) || 2,
          password: !get(openMode) && !get(hasPassword) ? String(get(authPwd) || "") : ""
        }
      });
      set(hasPassword, auth.auth_mode === "password" ? true : get(hasPassword), true);
      ctx().toast("已保存，刷新页面后侧栏与登录页生效");
      setTimeout(() => location.reload(), 700);
    } catch (e) {
      ctx().toast(e.message, true);
    } finally {
      set(savingSys, false);
    }
  }
  async function uploadSysLogo(e) {
    const input = e.currentTarget;
    const f = input.files && input.files[0];
    input.value = "";
    if (!f) return;
    const fd = new FormData();
    fd.append("file", f);
    try {
      const r = await ctx().api("/system/logo", { method: "POST", body: fd });
      set(sysLogo, r.sys_logo || "", true);
      ctx().toast("Logo 已更新，刷新后侧栏生效");
    } catch (err) {
      ctx().toast(err.message, true);
    }
  }
  async function clearSysLogo() {
    try {
      await ctx().api("/system/logo", { method: "DELETE" });
      set(sysLogo, "");
      ctx().toast("已去掉 Logo");
    } catch (e) {
      ctx().toast(e.message, true);
    }
  }
  onMount(async () => {
    try {
      const s = await ctx().api("/system/settings");
      set(sysName, s.sys_name || "", true);
      set(sysSub, s.sys_sub || "", true);
      set(authMode, s.auth_mode === "password" ? "password" : "open", true);
      set(adminConfirm, String(s.admin_confirm || 2), true);
      set(sysLogo, s.sys_logo || "", true);
      set(hasPassword, !!s.has_password);
    } catch (e) {
      set(authError, "系统信息读取失败：" + e.message);
    }
    try {
      set(companies, await ctx().api("/companies"), true);
      ctx().state.companies = get(companies);
    } catch {
    }
    $$props.onReady?.();
    if (get(isAdmin)) {
      loadBk();
      try {
        const s = await ctx().api("/system/update/settings");
        set(updChannel, s.channel || "auto", true);
        if (UPD_PROXIES.includes(s.proxy)) {
          set(updProxy, s.proxy, true);
        } else {
          set(updProxy, "__custom");
          set(updProxyCustom, s.proxy || "", true);
        }
        set(updAuto, s.auto === "0" ? "0" : "1", true);
        if (s.last) {
          set(
            updInfo,
            {
              current: s.current,
              latest: s.last.latest,
              has_update: s.last.has_update,
              checked_at: s.last.at,
              source: "",
              cached: true
            },
            true
          );
        }
        try {
          const lr = await ctx().api("/system/update/last");
          if (lr && lr.ok !== null) {
            const when = lr.at ? String(lr.at).replace("T", " ").slice(0, 16) : "";
            set(updLastOk, !!lr.ok);
            set(
              updLastLine,
              lr.ok ? `上次直接更新成功：${lr.from || "?"} → v${lr.to || "?"}${when ? "（" + when + "）" : ""}` : `上次直接更新失败${lr.rolled_back ? "，已自动回滚到 " + lr.from : ""}${when ? "（" + when + "）" : ""}，可到 data\\logs 看启动日志`,
              true
            );
          }
        } catch {
        }
        if (get(updAuto) === "1") runCheck(false);
      } catch (e) {
        set(
          updInfo,
          {
            has_error: true,
            error: "更新设置读取失败：" + e.message,
            current: get(version),
            checked_at: ""
          },
          true
        );
      }
    }
  });
  var div = root_43();
  var node = child(div);
  Page_head(node, { title: "系统设置", desc: "系统信息、版本更新、公司主体、旧数据导入与备份" });
  var node_1 = sibling(node, 2);
  Card(node_1, {
    padded: false,
    children: ($$anchor2, $$slotProps) => {
      var fragment = root_5();
      var div_1 = sibling(first_child(fragment), 2);
      var div_2 = child(div_1);
      var div_3 = child(div_2);
      var node_2 = child(div_3);
      Label(node_2, {
        for: "st-name",
        children: ($$anchor3, $$slotProps2) => {
          next();
          var text$1 = text("系统名称");
          append($$anchor3, text$1);
        },
        $$slots: { default: true }
      });
      var node_3 = sibling(node_2, 2);
      Input(node_3, {
        id: "st-name",
        maxlength: "40",
        placeholder: "例如 安驰集中管理系统",
        get value() {
          return get(sysName);
        },
        set value($$value) {
          set(sysName, $$value, true);
        }
      });
      reset(div_3);
      var div_4 = sibling(div_3, 2);
      var node_4 = child(div_4);
      Label(node_4, {
        for: "st-sub",
        children: ($$anchor3, $$slotProps2) => {
          next();
          var text_1 = text("副标题");
          append($$anchor3, text_1);
        },
        $$slots: { default: true }
      });
      var node_5 = sibling(node_4, 2);
      Input(node_5, {
        id: "st-sub",
        maxlength: "60",
        placeholder: "例如 报价 · 合同 · 送货单",
        get value() {
          return get(sysSub);
        },
        set value($$value) {
          set(sysSub, $$value, true);
        }
      });
      reset(div_4);
      reset(div_2);
      var div_5 = sibling(div_2, 2);
      var div_6 = child(div_5);
      var node_6 = child(div_6);
      {
        var consequent = ($$anchor3) => {
          var img = root();
          template_effect(() => set_attribute(img, "src", get(sysLogo)));
          append($$anchor3, img);
        };
        var alternate = ($$anchor3) => {
          var text_2 = text("Logo");
          append($$anchor3, text_2);
        };
        if_block(node_6, ($$render) => {
          if (get(sysLogo)) $$render(consequent);
          else $$render(alternate, -1);
        });
      }
      reset(div_6);
      var node_7 = sibling(div_6, 2);
      {
        var consequent_1 = ($$anchor3) => {
          var fragment_1 = root_1();
          var node_8 = first_child(fragment_1);
          Button(node_8, {
            variant: "outline",
            size: "sm",
            onclick: () => document.getElementById("sysLogoFile")?.click(),
            children: ($$anchor4, $$slotProps2) => {
              next();
              var text_3 = text("上传 / 更换 Logo");
              append($$anchor4, text_3);
            },
            $$slots: { default: true }
          });
          var input_1 = sibling(node_8, 2);
          var node_9 = sibling(input_1, 2);
          Button(node_9, {
            variant: "ghost",
            size: "sm",
            onclick: clearSysLogo,
            children: ($$anchor4, $$slotProps2) => {
              next();
              var text_4 = text("去掉 Logo");
              append($$anchor4, text_4);
            },
            $$slots: { default: true }
          });
          delegated("change", input_1, uploadSysLogo);
          append($$anchor3, fragment_1);
        };
        if_block(node_7, ($$render) => {
          if (get(isAdmin)) $$render(consequent_1);
        });
      }
      reset(div_5);
      var div_7 = sibling(div_5, 2);
      var div_8 = child(div_7);
      var node_10 = child(div_8);
      Label(node_10, {
        for: "st-auth",
        children: ($$anchor3, $$slotProps2) => {
          next();
          var text_5 = text("登录方式");
          append($$anchor3, text_5);
        },
        $$slots: { default: true }
      });
      var node_11 = sibling(node_10, 2);
      {
        let $0 = user_derived(() => !get(isAdmin));
        Select(node_11, {
          id: "st-auth",
          get disabled() {
            return get($0);
          },
          get value() {
            return get(authMode);
          },
          set value($$value) {
            set(authMode, $$value, true);
          },
          children: ($$anchor3, $$slotProps2) => {
            var fragment_2 = root_2();
            var option = first_child(fragment_2);
            option.value = option.__value = "open";
            var option_1 = sibling(option, 2);
            option_1.value = option_1.__value = "password";
            append($$anchor3, fragment_2);
          },
          $$slots: { default: true }
        });
      }
      reset(div_8);
      var node_12 = sibling(div_8, 2);
      {
        var consequent_2 = ($$anchor3) => {
          var div_9 = root_4();
          var node_13 = child(div_9);
          Label(node_13, {
            for: "st-confirm",
            children: ($$anchor4, $$slotProps2) => {
              next();
              var text_6 = text("管理员连续登录次数");
              append($$anchor4, text_6);
            },
            $$slots: { default: true }
          });
          var node_14 = sibling(node_13, 2);
          {
            let $0 = user_derived(() => !get(isAdmin));
            Select(node_14, {
              id: "st-confirm",
              get disabled() {
                return get($0);
              },
              get value() {
                return get(adminConfirm);
              },
              set value($$value) {
                set(adminConfirm, $$value, true);
              },
              children: ($$anchor4, $$slotProps2) => {
                var fragment_3 = comment();
                var node_15 = first_child(fragment_3);
                each(node_15, 16, () => [1, 2, 3, 4, 5], (n) => n, ($$anchor5, n) => {
                  var option_2 = root_3();
                  var text_7 = only_child(option_2);
                  var option_2_value = {};
                  template_effect(
                    ($02) => {
                      set_text(text_7, `${n ?? ""} 次`);
                      if (option_2_value !== (option_2_value = $02)) {
                        option_2.value = (option_2.__value = option_2_value) ?? "";
                      }
                    },
                    [() => String(n)]
                  );
                  append($$anchor5, option_2);
                });
                append($$anchor4, fragment_3);
              },
              $$slots: { default: true }
            });
          }
          reset(div_9);
          append($$anchor3, div_9);
        };
        var consequent_3 = ($$anchor3) => {
          var div_10 = root_4();
          var node_16 = child(div_10);
          Label(node_16, {
            for: "st-pwd",
            children: ($$anchor4, $$slotProps2) => {
              next();
              var text_8 = text("管理员密码（改成密码登录时必填）");
              append($$anchor4, text_8);
            },
            $$slots: { default: true }
          });
          var node_17 = sibling(node_16, 2);
          Input(node_17, {
            id: "st-pwd",
            type: "password",
            maxlength: "64",
            autocomplete: "new-password",
            placeholder: "至少 4 位",
            get value() {
              return get(authPwd);
            },
            set value($$value) {
              set(authPwd, $$value, true);
            }
          });
          reset(div_10);
          append($$anchor3, div_10);
        };
        if_block(node_12, ($$render) => {
          if (get(openMode)) $$render(consequent_2);
          else if (!get(hasPassword)) $$render(consequent_3, 1);
        });
      }
      reset(div_7);
      var p_1 = sibling(div_7, 2);
      var node_18 = child(p_1);
      {
        var consequent_4 = ($$anchor3) => {
          var text_9 = text();
          template_effect(() => set_text(text_9, get(authError)));
          append($$anchor3, text_9);
        };
        var consequent_5 = ($$anchor3) => {
          var text_10 = text("免密登录：普通用户输 1 次用户名就进；管理员按上面的次数连续输入用户名才进得去。");
          append($$anchor3, text_10);
        };
        var alternate_1 = ($$anchor3) => {
          var text_11 = text("密码登录：所有人用「用户名 + 密码」登录，管理员不再重复确认。");
          append($$anchor3, text_11);
        };
        if_block(node_18, ($$render) => {
          if (get(authError)) $$render(consequent_4);
          else if (get(openMode)) $$render(consequent_5, 1);
          else $$render(alternate_1, -1);
        });
      }
      reset(p_1);
      var node_19 = sibling(p_1, 2);
      {
        var consequent_6 = ($$anchor3) => {
          Button($$anchor3, {
            class: "mt-3",
            size: "sm",
            get disabled() {
              return get(savingSys);
            },
            onclick: saveSystem,
            children: ($$anchor4, $$slotProps2) => {
              next();
              var text_12 = text();
              template_effect(() => set_text(text_12, get(savingSys) ? "保存中…" : "保存系统信息"));
              append($$anchor4, text_12);
            },
            $$slots: { default: true }
          });
        };
        if_block(node_19, ($$render) => {
          if (get(isAdmin)) $$render(consequent_6);
        });
      }
      reset(div_1);
      template_effect(() => set_class(p_1, 1, `mt-2.5 text-[11.5px] leading-relaxed ${get(authError) ? "text-destructive" : "text-muted-foreground"}`));
      append($$anchor2, fragment);
    },
    $$slots: { default: true }
  });
  var node_20 = sibling(node_1, 2);
  {
    var consequent_17 = ($$anchor2) => {
      Card($$anchor2, {
        padded: false,
        class: "mt-3.5",
        children: ($$anchor3, $$slotProps) => {
          var fragment_8 = root_14();
          var div_11 = first_child(fragment_8);
          var div_12 = child(div_11);
          var node_21 = sibling(child(div_12), 2);
          Badge(node_21, {
            variant: "secondary",
            children: ($$anchor4, $$slotProps2) => {
              next();
              var text_13 = text();
              template_effect(() => set_text(text_13, `v${get(version) ?? ""}`));
              append($$anchor4, text_13);
            },
            $$slots: { default: true }
          });
          reset(div_12);
          next(2);
          reset(div_11);
          var div_13 = sibling(div_11, 2);
          var div_14 = child(div_13);
          var node_22 = child(div_14);
          {
            let $0 = user_derived(() => !get(updInfo) ? "secondary" : get(updInfo).has_error ? "danger" : get(updInfo).has_update ? "warning" : "success");
            Badge(node_22, {
              get variant() {
                return get($0);
              },
              dot: true,
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_14 = text();
                template_effect(() => set_text(text_14, get(updStateText)));
                append($$anchor4, text_14);
              },
              $$slots: { default: true }
            });
          }
          var span = sibling(node_22, 2);
          var text_15 = only_child(span, true);
          var node_23 = sibling(span, 2);
          Button(node_23, {
            variant: "outline",
            size: "sm",
            get disabled() {
              return get(updBusy);
            },
            onclick: () => runCheck(true),
            children: ($$anchor4, $$slotProps2) => {
              next();
              var text_16 = text();
              template_effect(() => set_text(text_16, get(updCheckLabel)));
              append($$anchor4, text_16);
            },
            $$slots: { default: true }
          });
          reset(div_14);
          var node_24 = sibling(div_14, 2);
          {
            var consequent_7 = ($$anchor4) => {
              var p_2 = root_6();
              var text_17 = only_child(p_2, true);
              template_effect(() => {
                set_class(p_2, 1, `mt-2 text-[11.5px] leading-relaxed ${get(updLastOk) ? "text-success" : "text-destructive"}`);
                set_text(text_17, get(updLastLine));
              });
              append($$anchor4, p_2);
            };
            if_block(node_24, ($$render) => {
              if (get(updLastLine)) $$render(consequent_7);
            });
          }
          var div_15 = sibling(node_24, 2);
          var node_25 = child(div_15);
          {
            var consequent_8 = ($$anchor4) => {
              var div_16 = root_7();
              var text_18 = only_child(div_16, true);
              template_effect(() => set_text(text_18, get(updApplying)));
              append($$anchor4, div_16);
            };
            var consequent_9 = ($$anchor4) => {
              var span_1 = root_8();
              var text_19 = only_child(span_1, true);
              template_effect(() => set_text(text_19, get(updInfo).error || "检查失败"));
              append($$anchor4, span_1);
            };
            var consequent_14 = ($$anchor4) => {
              var fragment_12 = root_10();
              var div_17 = first_child(fragment_12);
              var b_1 = sibling(child(div_17));
              var text_20 = only_child(b_1);
              var text_21 = sibling(b_1, 1, true);
              reset(div_17);
              var div_18 = sibling(div_17, 2);
              var node_26 = child(div_18);
              {
                var consequent_10 = ($$anchor5) => {
                  Button($$anchor5, {
                    size: "sm",
                    onclick: doApply,
                    children: ($$anchor6, $$slotProps2) => {
                      next();
                      var text_22 = text();
                      template_effect(() => set_text(text_22, `直接更新到 v${get(updInfo).latest ?? ""}（${get(zipText) ?? ""}，不用安装包）`));
                      append($$anchor6, text_22);
                    },
                    $$slots: { default: true }
                  });
                };
                if_block(node_26, ($$render) => {
                  if (get(updInfo).self_update && get(updInfo).update_asset) $$render(consequent_10);
                });
              }
              var node_27 = sibling(node_26, 2);
              {
                var consequent_11 = ($$anchor5) => {
                  {
                    let $0 = user_derived(() => !get(updInfo).self_update || !get(updInfo).update_asset ? "default" : "outline");
                    let $1 = user_derived(() => assetLink(get(updInfo).installer.name));
                    Button($$anchor5, {
                      get variant() {
                        return get($0);
                      },
                      size: "sm",
                      get href() {
                        return get($1);
                      },
                      children: ($$anchor6, $$slotProps2) => {
                        next();
                        var text_23 = text();
                        template_effect(($02) => set_text(text_23, `下载 Windows 安装包（${$02 ?? ""}MB）`), [
                          () => Math.round((get(updInfo).installer.size || 0) / 1024 / 1024)
                        ]);
                        append($$anchor6, text_23);
                      },
                      $$slots: { default: true }
                    });
                  }
                };
                if_block(node_27, ($$render) => {
                  if (get(updInfo).installer) $$render(consequent_11);
                });
              }
              var node_28 = sibling(node_27, 2);
              {
                var consequent_12 = ($$anchor5) => {
                  {
                    let $0 = user_derived(() => assetLink(get(updInfo).offline.name));
                    Button($$anchor5, {
                      variant: "outline",
                      size: "sm",
                      get href() {
                        return get($0);
                      },
                      children: ($$anchor6, $$slotProps2) => {
                        next();
                        var text_24 = text("下载离线镜像包");
                        append($$anchor6, text_24);
                      },
                      $$slots: { default: true }
                    });
                  }
                };
                if_block(node_28, ($$render) => {
                  if (get(updInfo).offline) $$render(consequent_12);
                });
              }
              var node_29 = sibling(node_28, 2);
              {
                let $0 = user_derived(() => get(updInfo).html_url || "");
                Button(node_29, {
                  variant: "outline",
                  size: "sm",
                  get href() {
                    return get($0);
                  },
                  children: ($$anchor5, $$slotProps2) => {
                    next();
                    var text_25 = text("打开 Release 页");
                    append($$anchor5, text_25);
                  },
                  $$slots: { default: true }
                });
              }
              reset(div_18);
              var p_3 = sibling(div_18, 2);
              var text_26 = only_child(p_3, true);
              var node_30 = sibling(p_3, 2);
              {
                var consequent_13 = ($$anchor5) => {
                  var details = root_9();
                  var div_19 = sibling(child(details), 2);
                  var text_27 = only_child(div_19, true);
                  reset(details);
                  template_effect(() => set_text(text_27, get(updInfo).notes));
                  append($$anchor5, details);
                };
                if_block(node_30, ($$render) => {
                  if (get(updInfo).notes) $$render(consequent_13);
                });
              }
              template_effect(
                ($0) => {
                  set_text(text_20, `v${get(updInfo).latest ?? ""}`);
                  set_text(text_21, $0);
                  set_text(text_26, get(updInfo).self_update ? "直接更新只换 server.js / src / web 这些代码文件，data 目录不动，旧代码备份到 data\\update-backup；更新后服务自动重启，起不来会自动回滚。" : "当前部署（Docker / Linux）不支持直接更新，请下载安装包或切换镜像。");
                },
                [
                  () => get(updInfo).published_at ? ` · 发布于 ${String(get(updInfo).published_at).slice(0, 10)}` : ""
                ]
              );
              append($$anchor4, fragment_12);
            };
            var consequent_15 = ($$anchor4) => {
              var text_28 = text();
              template_effect(() => set_text(text_28, get(updNoUpdateText)));
              append($$anchor4, text_28);
            };
            if_block(node_25, ($$render) => {
              if (get(updApplying)) $$render(consequent_8);
              else if (get(updInfo) && get(updInfo).has_error) $$render(consequent_9, 1);
              else if (get(updInfo) && get(updInfo).has_update) $$render(consequent_14, 2);
              else if (get(updNoUpdateText)) $$render(consequent_15, 3);
            });
          }
          reset(div_15);
          var div_20 = sibling(div_15, 2);
          var div_21 = child(div_20);
          var node_31 = child(div_21);
          Label(node_31, {
            for: "upd-ch",
            children: ($$anchor4, $$slotProps2) => {
              next();
              var text_29 = text("下载线路");
              append($$anchor4, text_29);
            },
            $$slots: { default: true }
          });
          var node_32 = sibling(node_31, 2);
          Select(node_32, {
            id: "upd-ch",
            get value() {
              return get(updChannel);
            },
            set value($$value) {
              set(updChannel, $$value, true);
            },
            children: ($$anchor4, $$slotProps2) => {
              var fragment_19 = root_11();
              var option_3 = first_child(fragment_19);
              option_3.value = option_3.__value = "auto";
              var option_4 = sibling(option_3, 2);
              option_4.value = option_4.__value = "github";
              var option_5 = sibling(option_4, 2);
              option_5.value = option_5.__value = "proxy";
              append($$anchor4, fragment_19);
            },
            $$slots: { default: true }
          });
          reset(div_21);
          var div_22 = sibling(div_21, 2);
          var node_33 = child(div_22);
          Label(node_33, {
            for: "upd-proxy",
            children: ($$anchor4, $$slotProps2) => {
              next();
              var text_30 = text("加速代理");
              append($$anchor4, text_30);
            },
            $$slots: { default: true }
          });
          var node_34 = sibling(node_33, 2);
          Select(node_34, {
            id: "upd-proxy",
            get value() {
              return get(updProxy);
            },
            set value($$value) {
              set(updProxy, $$value, true);
            },
            children: ($$anchor4, $$slotProps2) => {
              var fragment_20 = root_12();
              var node_35 = first_child(fragment_20);
              each(node_35, 16, () => UPD_PROXIES, (p) => p, ($$anchor5, p) => {
                var option_6 = root_3();
                var text_31 = only_child(option_6, true);
                var option_6_value = {};
                template_effect(() => {
                  set_text(text_31, p);
                  if (option_6_value !== (option_6_value = p)) {
                    option_6.value = (option_6.__value = option_6_value) ?? "";
                  }
                });
                append($$anchor5, option_6);
              });
              var option_7 = sibling(node_35, 2);
              option_7.value = option_7.__value = "__custom";
              append($$anchor4, fragment_20);
            },
            $$slots: { default: true }
          });
          reset(div_22);
          var node_36 = sibling(div_22, 2);
          {
            var consequent_16 = ($$anchor4) => {
              var div_23 = root_4();
              var node_37 = child(div_23);
              Label(node_37, {
                for: "upd-custom",
                children: ($$anchor5, $$slotProps2) => {
                  next();
                  var text_32 = text("自定义代理域名");
                  append($$anchor5, text_32);
                },
                $$slots: { default: true }
              });
              var node_38 = sibling(node_37, 2);
              Input(node_38, {
                id: "upd-custom",
                placeholder: "例如 gh-proxy.com",
                get value() {
                  return get(updProxyCustom);
                },
                set value($$value) {
                  set(updProxyCustom, $$value, true);
                }
              });
              reset(div_23);
              append($$anchor4, div_23);
            };
            if_block(node_36, ($$render) => {
              if (get(updProxy) === "__custom") $$render(consequent_16);
            });
          }
          var div_24 = sibling(node_36, 2);
          var node_39 = child(div_24);
          Label(node_39, {
            for: "upd-auto",
            children: ($$anchor4, $$slotProps2) => {
              next();
              var text_33 = text("自动检查");
              append($$anchor4, text_33);
            },
            $$slots: { default: true }
          });
          var node_40 = sibling(node_39, 2);
          Select(node_40, {
            id: "upd-auto",
            get value() {
              return get(updAuto);
            },
            set value($$value) {
              set(updAuto, $$value, true);
            },
            children: ($$anchor4, $$slotProps2) => {
              var fragment_21 = root_13();
              var option_8 = first_child(fragment_21);
              option_8.value = option_8.__value = "1";
              var option_9 = sibling(option_8, 2);
              option_9.value = option_9.__value = "0";
              append($$anchor4, fragment_21);
            },
            $$slots: { default: true }
          });
          reset(div_24);
          reset(div_20);
          var node_41 = sibling(div_20, 4);
          Button(node_41, {
            class: "mt-3",
            size: "sm",
            onclick: saveUpdSettings,
            children: ($$anchor4, $$slotProps2) => {
              next();
              var text_34 = text("保存更新设置");
              append($$anchor4, text_34);
            },
            $$slots: { default: true }
          });
          reset(div_13);
          template_effect(() => set_text(text_15, get(updMetaText)));
          append($$anchor3, fragment_8);
        },
        $$slots: { default: true }
      });
    };
    if_block(node_20, ($$render) => {
      if (get(isAdmin)) $$render(consequent_17);
    });
  }
  var node_42 = sibling(node_20, 2);
  Card(node_42, {
    padded: false,
    class: "mt-3.5",
    children: ($$anchor2, $$slotProps) => {
      var fragment_22 = root_24();
      var div_25 = first_child(fragment_22);
      var node_43 = sibling(child(div_25), 2);
      {
        var consequent_18 = ($$anchor3) => {
          Button($$anchor3, {
            size: "sm",
            onclick: () => set(addOpen, true),
            children: ($$anchor4, $$slotProps2) => {
              next();
              var text_35 = text("新增公司抬头");
              append($$anchor4, text_35);
            },
            $$slots: { default: true }
          });
        };
        if_block(node_43, ($$render) => {
          if (get(isAdmin)) $$render(consequent_18);
        });
      }
      reset(div_25);
      var div_26 = sibling(div_25, 2);
      var node_44 = child(div_26);
      {
        var consequent_19 = ($$anchor3) => {
          Empty($$anchor3, { title: "还没有公司抬头", desc: "点右上角新增，编号前缀取公司代码", icon: true });
        };
        var alternate_4 = ($$anchor3) => {
          var div_27 = root_23();
          each(div_27, 21, () => get(companies), (c) => c.id, ($$anchor4, c, $$index_2) => {
            var div_28 = root_22();
            var div_29 = child(div_28);
            var div_30 = child(div_29);
            var text_36 = only_child(div_30, true);
            var div_31 = sibling(div_30, 2);
            var div_32 = child(div_31);
            var text_37 = only_child(div_32, true);
            var div_33 = sibling(div_32, 2);
            var text_38 = only_child(div_33, true);
            reset(div_31);
            reset(div_29);
            var div_34 = sibling(div_29, 2);
            var node_45 = child(div_34);
            {
              let $0 = user_derived(() => `co-name-${get(c).id}`);
              Label(node_45, {
                get for() {
                  return get($0);
                },
                children: ($$anchor5, $$slotProps2) => {
                  next();
                  var text_39 = text("公司全称");
                  append($$anchor5, text_39);
                },
                $$slots: { default: true }
              });
            }
            var node_46 = sibling(node_45, 2);
            {
              let $0 = user_derived(() => `co-name-${get(c).id}`);
              let $1 = user_derived(() => !get(isAdmin));
              Input(node_46, {
                get id() {
                  return get($0);
                },
                get disabled() {
                  return get($1);
                },
                get value() {
                  return get(c).name;
                },
                set value($$value) {
                  get(c).name = $$value;
                }
              });
            }
            reset(div_34);
            var div_35 = sibling(div_34, 2);
            var div_36 = child(div_35);
            var node_47 = child(div_36);
            {
              let $0 = user_derived(() => `co-short-${get(c).id}`);
              Label(node_47, {
                get for() {
                  return get($0);
                },
                children: ($$anchor5, $$slotProps2) => {
                  next();
                  var text_40 = text("简称");
                  append($$anchor5, text_40);
                },
                $$slots: { default: true }
              });
            }
            var node_48 = sibling(node_47, 2);
            {
              let $0 = user_derived(() => `co-short-${get(c).id}`);
              let $1 = user_derived(() => !get(isAdmin));
              Input(node_48, {
                get id() {
                  return get($0);
                },
                get disabled() {
                  return get($1);
                },
                get value() {
                  return get(c).short_name;
                },
                set value($$value) {
                  get(c).short_name = $$value;
                }
              });
            }
            reset(div_36);
            var div_37 = sibling(div_36, 2);
            var node_49 = child(div_37);
            {
              let $0 = user_derived(() => `co-rep-${get(c).id}`);
              Label(node_49, {
                get for() {
                  return get($0);
                },
                children: ($$anchor5, $$slotProps2) => {
                  next();
                  var text_41 = text("代表人");
                  append($$anchor5, text_41);
                },
                $$slots: { default: true }
              });
            }
            var node_50 = sibling(node_49, 2);
            {
              let $0 = user_derived(() => `co-rep-${get(c).id}`);
              let $1 = user_derived(() => !get(isAdmin));
              Input(node_50, {
                get id() {
                  return get($0);
                },
                get disabled() {
                  return get($1);
                },
                get value() {
                  return get(c).rep;
                },
                set value($$value) {
                  get(c).rep = $$value;
                }
              });
            }
            reset(div_37);
            var div_38 = sibling(div_37, 2);
            var node_51 = child(div_38);
            {
              let $0 = user_derived(() => `co-phone-${get(c).id}`);
              Label(node_51, {
                get for() {
                  return get($0);
                },
                children: ($$anchor5, $$slotProps2) => {
                  next();
                  var text_42 = text("电话");
                  append($$anchor5, text_42);
                },
                $$slots: { default: true }
              });
            }
            var node_52 = sibling(node_51, 2);
            {
              let $0 = user_derived(() => `co-phone-${get(c).id}`);
              let $1 = user_derived(() => !get(isAdmin));
              Input(node_52, {
                get id() {
                  return get($0);
                },
                get disabled() {
                  return get($1);
                },
                get value() {
                  return get(c).phone;
                },
                set value($$value) {
                  get(c).phone = $$value;
                }
              });
            }
            reset(div_38);
            var div_39 = sibling(div_38, 2);
            var node_53 = child(div_39);
            {
              let $0 = user_derived(() => `co-fax-${get(c).id}`);
              Label(node_53, {
                get for() {
                  return get($0);
                },
                children: ($$anchor5, $$slotProps2) => {
                  next();
                  var text_43 = text("传真");
                  append($$anchor5, text_43);
                },
                $$slots: { default: true }
              });
            }
            var node_54 = sibling(node_53, 2);
            {
              let $0 = user_derived(() => `co-fax-${get(c).id}`);
              let $1 = user_derived(() => !get(isAdmin));
              Input(node_54, {
                get id() {
                  return get($0);
                },
                get disabled() {
                  return get($1);
                },
                get value() {
                  return get(c).fax;
                },
                set value($$value) {
                  get(c).fax = $$value;
                }
              });
            }
            reset(div_39);
            var div_40 = sibling(div_39, 2);
            var node_55 = child(div_40);
            {
              let $0 = user_derived(() => `co-addr-${get(c).id}`);
              Label(node_55, {
                get for() {
                  return get($0);
                },
                children: ($$anchor5, $$slotProps2) => {
                  next();
                  var text_44 = text("地址");
                  append($$anchor5, text_44);
                },
                $$slots: { default: true }
              });
            }
            var node_56 = sibling(node_55, 2);
            {
              let $0 = user_derived(() => `co-addr-${get(c).id}`);
              let $1 = user_derived(() => !get(isAdmin));
              Input(node_56, {
                get id() {
                  return get($0);
                },
                get disabled() {
                  return get($1);
                },
                get value() {
                  return get(c).addr;
                },
                set value($$value) {
                  get(c).addr = $$value;
                }
              });
            }
            reset(div_40);
            reset(div_35);
            var div_41 = sibling(div_35, 2);
            var div_42 = child(div_41);
            var div_43 = sibling(child(div_42), 2);
            var node_57 = child(div_43);
            {
              var consequent_20 = ($$anchor5) => {
                var img_1 = root_15();
                template_effect(($0) => set_attribute(img_1, "src", $0), [() => ctx().fileUrl(get(c).logo_file_id)]);
                append($$anchor5, img_1);
              };
              var alternate_2 = ($$anchor5) => {
                var span_2 = root_16();
                append($$anchor5, span_2);
              };
              if_block(node_57, ($$render) => {
                if (get(c).logo_file_id) $$render(consequent_20);
                else $$render(alternate_2, -1);
              });
            }
            reset(div_43);
            var node_58 = sibling(div_43, 2);
            {
              var consequent_21 = ($$anchor5) => {
                var fragment_25 = root_17();
                var node_59 = first_child(fragment_25);
                Button(node_59, {
                  variant: "outline",
                  size: "xs",
                  class: "mt-1.5",
                  onclick: () => document.getElementById(`coLogo${get(c).id}`)?.click(),
                  children: ($$anchor6, $$slotProps2) => {
                    next();
                    var text_45 = text("上传 Logo");
                    append($$anchor6, text_45);
                  },
                  $$slots: { default: true }
                });
                var input_2 = sibling(node_59, 2);
                template_effect(() => set_attribute(input_2, "id", `coLogo${get(c).id}`));
                delegated("change", input_2, (e) => onPickCompanyFile(e, get(c).id, "logo"));
                append($$anchor5, fragment_25);
              };
              if_block(node_58, ($$render) => {
                if (get(isAdmin)) $$render(consequent_21);
              });
            }
            reset(div_42);
            var div_44 = sibling(div_42, 2);
            var div_45 = sibling(child(div_44), 2);
            var node_60 = child(div_45);
            {
              var consequent_22 = ($$anchor5) => {
                var img_2 = root_18();
                template_effect(($0) => set_attribute(img_2, "src", $0), [() => ctx().fileUrl(get(c).stamp_file_id)]);
                append($$anchor5, img_2);
              };
              var alternate_3 = ($$anchor5) => {
                var span_3 = root_19();
                append($$anchor5, span_3);
              };
              if_block(node_60, ($$render) => {
                if (get(c).stamp_file_id) $$render(consequent_22);
                else $$render(alternate_3, -1);
              });
            }
            reset(div_45);
            var node_61 = sibling(div_45, 2);
            {
              var consequent_24 = ($$anchor5) => {
                var div_46 = root_20();
                var node_62 = child(div_46);
                Button(node_62, {
                  variant: "outline",
                  size: "xs",
                  onclick: () => openPicker(get(c)),
                  children: ($$anchor6, $$slotProps2) => {
                    next();
                    var text_46 = text("从章库选择");
                    append($$anchor6, text_46);
                  },
                  $$slots: { default: true }
                });
                var node_63 = sibling(node_62, 2);
                Button(node_63, {
                  variant: "outline",
                  size: "xs",
                  onclick: () => document.getElementById(`coStamp${get(c).id}`)?.click(),
                  children: ($$anchor6, $$slotProps2) => {
                    next();
                    var text_47 = text("上传新章");
                    append($$anchor6, text_47);
                  },
                  $$slots: { default: true }
                });
                var input_3 = sibling(node_63, 2);
                var node_64 = sibling(input_3, 2);
                {
                  var consequent_23 = ($$anchor6) => {
                    Button($$anchor6, {
                      variant: "ghost",
                      size: "xs",
                      onclick: () => clearStamp(get(c)),
                      children: ($$anchor7, $$slotProps2) => {
                        next();
                        var text_48 = text("清除");
                        append($$anchor7, text_48);
                      },
                      $$slots: { default: true }
                    });
                  };
                  if_block(node_64, ($$render) => {
                    if (get(c).stamp_file_id) $$render(consequent_23);
                  });
                }
                reset(div_46);
                template_effect(() => set_attribute(input_3, "id", `coStamp${get(c).id}`));
                delegated("change", input_3, (e) => onPickCompanyFile(e, get(c).id, "stamp"));
                append($$anchor5, div_46);
              };
              if_block(node_61, ($$render) => {
                if (get(isAdmin)) $$render(consequent_24);
              });
            }
            reset(div_44);
            reset(div_41);
            var node_65 = sibling(div_41, 2);
            {
              var consequent_25 = ($$anchor5) => {
                var div_47 = root_21();
                var node_66 = child(div_47);
                Button(node_66, {
                  size: "xs",
                  onclick: () => saveCompany(get(c)),
                  children: ($$anchor6, $$slotProps2) => {
                    next();
                    var text_49 = text("保存");
                    append($$anchor6, text_49);
                  },
                  $$slots: { default: true }
                });
                var node_67 = sibling(node_66, 2);
                Button(node_67, {
                  variant: "ghost",
                  size: "xs",
                  class: "text-destructive hover:bg-destructive/10 hover:text-destructive",
                  onclick: () => delCompany(get(c)),
                  children: ($$anchor6, $$slotProps2) => {
                    next();
                    var text_50 = text("删除这家抬头");
                    append($$anchor6, text_50);
                  },
                  $$slots: { default: true }
                });
                reset(div_47);
                append($$anchor5, div_47);
              };
              if_block(node_65, ($$render) => {
                if (get(isAdmin)) $$render(consequent_25);
              });
            }
            reset(div_28);
            template_effect(
              ($0) => {
                set_text(text_36, $0);
                set_text(text_37, get(c).short_name || get(c).name);
                set_text(text_38, get(c).name);
              },
              [() => String(get(c).code || "").toUpperCase()]
            );
            append($$anchor4, div_28);
          });
          reset(div_27);
          append($$anchor3, div_27);
        };
        if_block(node_44, ($$render) => {
          if (!get(companies).length) $$render(consequent_19);
          else $$render(alternate_4, -1);
        });
      }
      reset(div_26);
      append($$anchor2, fragment_22);
    },
    $$slots: { default: true }
  });
  var node_68 = sibling(node_42, 2);
  Card(node_68, {
    class: "mt-3.5",
    title: "从旧工具导入数据",
    desc: "支持三个单文件工具「导出全部 / 导出备份」的 JSON：报价单（ac-quote-all）、合同（sale-contract）、送货单（records + products）。导入的客户、货品、单据归当前登录账号。",
    children: ($$anchor2, $$slotProps) => {
      var fragment_27 = root_26();
      var div_48 = first_child(fragment_27);
      var input_4 = sibling(div_48, 2);
      var node_69 = sibling(input_4, 2);
      {
        var consequent_26 = ($$anchor3) => {
          var p_4 = root_25();
          var text_51 = only_child(p_4, true);
          template_effect(() => set_text(text_51, get(impText)));
          append($$anchor3, p_4);
        };
        if_block(node_69, ($$render) => {
          if (get(impText)) $$render(consequent_26);
        });
      }
      delegated("click", div_48, () => document.getElementById("impInput")?.click());
      delegated("keydown", div_48, (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          document.getElementById("impInput")?.click();
        }
      });
      delegated("change", input_4, onImport);
      append($$anchor2, fragment_27);
    },
    $$slots: { default: true }
  });
  var node_70 = sibling(node_68, 2);
  Card(node_70, {
    class: "mt-3.5",
    title: "账号",
    children: ($$anchor2, $$slotProps) => {
      var fragment_28 = root_27();
      var div_49 = first_child(fragment_28);
      var div_50 = sibling(child(div_49), 2);
      var text_52 = only_child(div_50);
      reset(div_49);
      var details_1 = sibling(div_49, 4);
      var div_51 = sibling(child(details_1), 2);
      html(div_51, () => CHANGELOG_HTML, true);
      reset(div_51);
      reset(details_1);
      template_effect(($0) => set_text(text_52, `${(ctx().state.user?.name || ctx().state.user?.username) ?? ""}（${ctx().state.user?.username ?? ""} · ${$0 ?? ""}）`), [() => ctx().roleLabel(String(ctx().state.user?.role || ""))]);
      append($$anchor2, fragment_28);
    },
    $$slots: { default: true }
  });
  var node_71 = sibling(node_70, 2);
  Card(node_71, {
    class: "mt-3.5",
    title: "数据备份",
    desc: "数据库每天凌晨检查一次，只有单据、客户、货品、文件等业务数据有新增或修改时才生成新备份；当天没有任何改动就跳过，不占空间。上传的附件做增量镜像（同名同大小不重复复制）。数据库保留最近 14 天每天一份、12 个周份、12 个月份，附件只存一份。",
    children: ($$anchor2, $$slotProps) => {
      var fragment_29 = root_34();
      var div_52 = first_child(fragment_29);
      var node_72 = child(div_52);
      {
        var consequent_27 = ($$anchor3) => {
          var text_53 = text("自动备份由管理员在服务器端统一执行；普通账号可以用下方「导出数据 JSON」保存自己的数据。");
          append($$anchor3, text_53);
        };
        var consequent_28 = ($$anchor3) => {
          var span_4 = root_8();
          var text_54 = only_child(span_4);
          template_effect(() => set_text(text_54, `读取备份状态失败：${get(bkError) ?? ""}`));
          append($$anchor3, span_4);
        };
        var consequent_29 = ($$anchor3) => {
          var text_55 = text("读取中…");
          append($$anchor3, text_55);
        };
        var alternate_6 = ($$anchor3) => {
          var fragment_30 = root_32();
          var div_53 = first_child(fragment_30);
          var text_56 = child(div_53);
          var node_73 = sibling(text_56);
          {
            var consequent_32 = ($$anchor4) => {
              var fragment_31 = root_28();
              var span_5 = first_child(fragment_31);
              var text_57 = only_child(span_5, true);
              var node_74 = sibling(span_5, 2);
              {
                var consequent_30 = ($$anchor5) => {
                  var text_58 = text();
                  template_effect(($0) => set_text(text_58, `· 用时 ${$0 ?? ""} 秒`), [() => (get(bk).last.ms / 1e3).toFixed(1)]);
                  append($$anchor5, text_58);
                };
                if_block(node_74, ($$render) => {
                  if (get(bk).last.lastOk && get(bk).last.ms) $$render(consequent_30);
                });
              }
              var node_75 = sibling(node_74, 2);
              {
                var consequent_31 = ($$anchor5) => {
                  var text_59 = text();
                  template_effect(() => set_text(text_59, `· ${get(bk).last.trigger === "auto" ? "自动" : "手动"}`));
                  append($$anchor5, text_59);
                };
                if_block(node_75, ($$render) => {
                  if (get(bk).last.lastOk && get(bk).last.trigger) $$render(consequent_31);
                });
              }
              template_effect(() => {
                set_class(span_5, 1, clsx(get(bk).last.lastOk ? "text-success" : "text-destructive"));
                set_text(text_57, get(bk).last.lastOk ? "成功" : "失败：" + (get(bk).last.error || "未知原因"));
              });
              append($$anchor4, fragment_31);
            };
            var alternate_5 = ($$anchor4) => {
              var span_6 = root_29();
              append($$anchor4, span_6);
            };
            if_block(node_73, ($$render) => {
              if (get(bk).last && get(bk).last.lastAt) $$render(consequent_32);
              else $$render(alternate_5, -1);
            });
          }
          reset(div_53);
          var node_76 = sibling(div_53, 2);
          {
            var consequent_33 = ($$anchor4) => {
              var div_54 = root_30();
              var text_60 = child(div_54);
              next();
              reset(div_54);
              template_effect(($0) => set_text(text_60, `上次检查：${$0 ?? ""} · `), [() => ctx().dt(get(bk).last.lastCheckAt)]);
              append($$anchor4, div_54);
            };
            var consequent_34 = ($$anchor4) => {
              var div_55 = root_31();
              var text_61 = child(div_55);
              next();
              reset(div_55);
              template_effect(($0) => set_text(text_61, `上次检查：${$0 ?? ""} · `), [() => ctx().dt(get(bk).last.lastCheckAt)]);
              append($$anchor4, div_55);
            };
            if_block(node_76, ($$render) => {
              if (get(bk).last && get(bk).last.lastCheck === "skipped" && get(bk).last.lastCheckAt) $$render(consequent_33);
              else if (get(bk).last && get(bk).last.lastCheck === "failed" && get(bk).last.lastCheckAt) $$render(consequent_34, 1);
            });
          }
          var div_56 = sibling(node_76, 2);
          var b_2 = sibling(child(div_56));
          var text_62 = only_child(b_2, true);
          var text_63 = sibling(b_2);
          reset(div_56);
          var div_57 = sibling(div_56, 2);
          var b_3 = sibling(child(div_57));
          var text_64 = only_child(b_3, true);
          var text_65 = sibling(b_3);
          reset(div_57);
          var div_58 = sibling(div_57, 2);
          var text_66 = only_child(div_58);
          var div_59 = sibling(div_58, 2);
          var text_67 = only_child(div_59);
          template_effect(
            ($0, $1, $2, $3, $4, $5) => {
              set_text(text_56, `上次备份：${$0 ?? ""} · `);
              set_text(text_62, get(bk).db.count);
              set_text(text_63, ` 份 / ${$1 ?? ""}${get(bk).db.newest ? `（最新 ${get(bk).db.newest.name}）` : ""}`);
              set_text(text_64, get(bk).mirror.count);
              set_text(text_65, ` 个 / ${$2 ?? ""}${$3 ?? ""}`);
              set_text(text_66, `下次自动检查：${$4 ?? ""}（每天 ${$5 ?? ""}:00，有变化才生成备份）`);
              set_text(text_67, `备份目录：${get(bk).dir ?? ""}`);
            },
            [
              () => get(bk).last && get(bk).last.lastAt ? ctx().dt(get(bk).last.lastAt) : "—",
              () => bytes(get(bk).db.bytes),
              () => bytes(get(bk).mirror.bytes),
              () => get(bk).pre && get(bk).pre.count ? ` · 恢复前快照 ${get(bk).pre.count} 份 / ${bytes(get(bk).pre.bytes)}` : "",
              () => ctx().dt(get(bk).nextRun),
              () => String(get(bk).hour).padStart(2, "0")
            ]
          );
          append($$anchor3, fragment_30);
        };
        if_block(node_72, ($$render) => {
          if (!get(isAdmin)) $$render(consequent_27);
          else if (get(bkError)) $$render(consequent_28, 1);
          else if (!get(bk)) $$render(consequent_29, 2);
          else $$render(alternate_6, -1);
        });
      }
      reset(div_52);
      var div_60 = sibling(div_52, 2);
      var node_77 = child(div_60);
      {
        var consequent_35 = ($$anchor3) => {
          var fragment_34 = root_33();
          var node_78 = first_child(fragment_34);
          Button(node_78, {
            size: "sm",
            get disabled() {
              return get(bkBusy);
            },
            onclick: runBackup,
            children: ($$anchor4, $$slotProps2) => {
              next();
              var text_68 = text();
              template_effect(() => set_text(text_68, get(bkBusy) ? "备份中…" : "立即备份"));
              append($$anchor4, text_68);
            },
            $$slots: { default: true }
          });
          var node_79 = sibling(node_78, 2);
          Button(node_79, {
            variant: "outline",
            size: "sm",
            onclick: openBkList,
            children: ($$anchor4, $$slotProps2) => {
              next();
              var text_69 = text("备份记录");
              append($$anchor4, text_69);
            },
            $$slots: { default: true }
          });
          var node_80 = sibling(node_79, 2);
          Button(node_80, {
            variant: "outline",
            size: "sm",
            onclick: downloadLatest,
            children: ($$anchor4, $$slotProps2) => {
              next();
              var text_70 = text("下载最新备份");
              append($$anchor4, text_70);
            },
            $$slots: { default: true }
          });
          append($$anchor3, fragment_34);
        };
        if_block(node_77, ($$render) => {
          if (get(isAdmin)) $$render(consequent_35);
        });
      }
      var node_81 = sibling(node_77, 2);
      Button(node_81, {
        variant: "outline",
        size: "sm",
        onclick: exportJson,
        children: ($$anchor3, $$slotProps2) => {
          next();
          var text_71 = text("导出数据 JSON");
          append($$anchor3, text_71);
        },
        $$slots: { default: true }
      });
      reset(div_60);
      append($$anchor2, fragment_29);
    },
    $$slots: { default: true }
  });
  var node_82 = sibling(node_71, 2);
  Card(node_82, {
    class: "mt-3.5",
    title: "关于",
    children: ($$anchor2, $$slotProps) => {
      var div_61 = root_35();
      var text_72 = child(div_61);
      next(2);
      reset(div_61);
      template_effect(() => set_text(text_72, `CRM系统 v${get(version) ?? ""} · Node.js 22 + SQLite · 数据目录 data/（app.db 与 files/）`));
      append($$anchor2, div_61);
    },
    $$slots: { default: true }
  });
  var node_83 = sibling(node_82, 2);
  {
    var consequent_36 = ($$anchor2) => {
      {
        const footer = ($$anchor3) => {
          Button($$anchor3, {
            variant: "outline",
            onclick: () => set(pickFor, null),
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_73 = text("取消");
              append($$anchor4, text_73);
            },
            $$slots: { default: true }
          });
        };
        Dialog($$anchor2, {
          title: "从章库选择电子章",
          wide: true,
          onclose: () => set(pickFor, null),
          footer,
          children: ($$anchor3, $$slotProps) => {
            var fragment_38 = root_37();
            var p_5 = first_child(fragment_38);
            var text_74 = only_child(p_5);
            var div_62 = sibling(p_5, 2);
            each(div_62, 21, () => get(stampList), (s) => s.id, ($$anchor4, s) => {
              var button = root_36();
              var img_3 = child(button);
              var div_63 = sibling(img_3, 2);
              var text_75 = only_child(div_63, true);
              reset(button);
              template_effect(
                ($0) => {
                  set_attribute(img_3, "src", $0);
                  set_text(text_75, get(s).name || "电子章");
                },
                [() => ctx().fileUrl(get(s).file_id)]
              );
              delegated("click", button, () => chooseStamp(get(s)));
              append($$anchor4, button);
            });
            reset(div_62);
            template_effect(() => set_text(text_74, `点一枚章，设为「${(get(pickFor).short_name || get(pickFor).name) ?? ""}」的内置电子章；报表/合同生成器会自动用它。`));
            append($$anchor3, fragment_38);
          },
          $$slots: { footer: true, default: true }
        });
      }
    };
    if_block(node_83, ($$render) => {
      if (get(pickFor)) $$render(consequent_36);
    });
  }
  var node_84 = sibling(node_83, 2);
  {
    var consequent_37 = ($$anchor2) => {
      {
        const footer = ($$anchor3) => {
          var fragment_40 = root_38();
          var node_85 = first_child(fragment_40);
          Button(node_85, {
            variant: "outline",
            onclick: () => set(addOpen, false),
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_76 = text("取消");
              append($$anchor4, text_76);
            },
            $$slots: { default: true }
          });
          var node_86 = sibling(node_85, 2);
          Button(node_86, {
            onclick: createCompany,
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_77 = text("创建");
              append($$anchor4, text_77);
            },
            $$slots: { default: true }
          });
          append($$anchor3, fragment_40);
        };
        Dialog($$anchor2, {
          title: "新增公司抬头",
          onclose: () => set(addOpen, false),
          footer,
          children: ($$anchor3, $$slotProps) => {
            var fragment_41 = root_39();
            var div_64 = first_child(fragment_41);
            var div_65 = child(div_64);
            var node_87 = child(div_65);
            Label(node_87, {
              for: "nc-code",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_78 = text("公司代码（2–6 位大写字母）");
                append($$anchor4, text_78);
              },
              $$slots: { default: true }
            });
            var node_88 = sibling(node_87, 2);
            Input(node_88, {
              id: "nc-code",
              placeholder: "如 AC",
              get value() {
                return get(nc).code;
              },
              set value($$value) {
                get(nc).code = $$value;
              }
            });
            reset(div_65);
            var div_66 = sibling(div_65, 2);
            var node_89 = child(div_66);
            Label(node_89, {
              for: "nc-short",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_79 = text("简称");
                append($$anchor4, text_79);
              },
              $$slots: { default: true }
            });
            var node_90 = sibling(node_89, 2);
            Input(node_90, {
              id: "nc-short",
              placeholder: "如 安驰",
              get value() {
                return get(nc).short_name;
              },
              set value($$value) {
                get(nc).short_name = $$value;
              }
            });
            reset(div_66);
            var div_67 = sibling(div_66, 2);
            var node_91 = child(div_67);
            Label(node_91, {
              for: "nc-name",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_80 = text("公司全称");
                append($$anchor4, text_80);
              },
              $$slots: { default: true }
            });
            var node_92 = sibling(node_91, 2);
            Input(node_92, {
              id: "nc-name",
              placeholder: "如 苏州安驰电子科技有限公司",
              get value() {
                return get(nc).name;
              },
              set value($$value) {
                get(nc).name = $$value;
              }
            });
            reset(div_67);
            var div_68 = sibling(div_67, 2);
            var node_93 = child(div_68);
            Label(node_93, {
              for: "nc-rep",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_81 = text("代表人");
                append($$anchor4, text_81);
              },
              $$slots: { default: true }
            });
            var node_94 = sibling(node_93, 2);
            Input(node_94, {
              id: "nc-rep",
              get value() {
                return get(nc).rep;
              },
              set value($$value) {
                get(nc).rep = $$value;
              }
            });
            reset(div_68);
            var div_69 = sibling(div_68, 2);
            var node_95 = child(div_69);
            Label(node_95, {
              for: "nc-phone",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_82 = text("电话");
                append($$anchor4, text_82);
              },
              $$slots: { default: true }
            });
            var node_96 = sibling(node_95, 2);
            Input(node_96, {
              id: "nc-phone",
              get value() {
                return get(nc).phone;
              },
              set value($$value) {
                get(nc).phone = $$value;
              }
            });
            reset(div_69);
            var div_70 = sibling(div_69, 2);
            var node_97 = child(div_70);
            Label(node_97, {
              for: "nc-fax",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_83 = text("传真");
                append($$anchor4, text_83);
              },
              $$slots: { default: true }
            });
            var node_98 = sibling(node_97, 2);
            Input(node_98, {
              id: "nc-fax",
              get value() {
                return get(nc).fax;
              },
              set value($$value) {
                get(nc).fax = $$value;
              }
            });
            reset(div_70);
            var div_71 = sibling(div_70, 2);
            var node_99 = child(div_71);
            Label(node_99, {
              for: "nc-addr",
              children: ($$anchor4, $$slotProps2) => {
                next();
                var text_84 = text("地址");
                append($$anchor4, text_84);
              },
              $$slots: { default: true }
            });
            var node_100 = sibling(node_99, 2);
            Input(node_100, {
              id: "nc-addr",
              get value() {
                return get(nc).addr;
              },
              set value($$value) {
                get(nc).addr = $$value;
              }
            });
            reset(div_71);
            reset(div_64);
            next(2);
            append($$anchor3, fragment_41);
          },
          $$slots: { footer: true, default: true }
        });
      }
    };
    if_block(node_84, ($$render) => {
      if (get(addOpen)) $$render(consequent_37);
    });
  }
  var node_101 = sibling(node_84, 2);
  {
    var consequent_38 = ($$anchor2) => {
      {
        const footer = ($$anchor3) => {
          Button($$anchor3, {
            variant: "outline",
            onclick: () => set(bkListOpen, false),
            children: ($$anchor4, $$slotProps) => {
              next();
              var text_85 = text("关闭");
              append($$anchor4, text_85);
            },
            $$slots: { default: true }
          });
        };
        Dialog($$anchor2, {
          title: "备份记录",
          wide: true,
          onclose: () => set(bkListOpen, false),
          footer,
          children: ($$anchor3, $$slotProps) => {
            var fragment_44 = root_42();
            var div_72 = sibling(first_child(fragment_44), 2);
            each(
              div_72,
              21,
              () => get(bkItems),
              (it) => it.name,
              ($$anchor4, it) => {
                var div_73 = root_40();
                var div_74 = child(div_73);
                var div_75 = child(div_74);
                var text_86 = only_child(div_75, true);
                var div_76 = sibling(div_75, 2);
                var text_87 = only_child(div_76);
                reset(div_74);
                var node_102 = sibling(div_74, 2);
                Button(node_102, {
                  variant: "outline",
                  size: "xs",
                  onclick: () => bkDownload(get(it).name),
                  children: ($$anchor5, $$slotProps2) => {
                    next();
                    var text_88 = text("下载");
                    append($$anchor5, text_88);
                  },
                  $$slots: { default: true }
                });
                var node_103 = sibling(node_102, 2);
                Button(node_103, {
                  variant: "outline",
                  size: "xs",
                  onclick: () => restoreFrom(get(it).name),
                  children: ($$anchor5, $$slotProps2) => {
                    next();
                    var text_89 = text("恢复");
                    append($$anchor5, text_89);
                  },
                  $$slots: { default: true }
                });
                reset(div_73);
                template_effect(
                  ($0, $1) => {
                    set_text(text_86, $0);
                    set_text(text_87, `${get(it).name ?? ""} · ${$1 ?? ""}`);
                  },
                  [() => ctx().dt(get(it).at), () => bytes(get(it).size)]
                );
                append($$anchor4, div_73);
              },
              ($$anchor4) => {
                var p_6 = root_41();
                append($$anchor4, p_6);
              }
            );
            reset(div_72);
            append($$anchor3, fragment_44);
          },
          $$slots: { footer: true, default: true }
        });
      }
    };
    if_block(node_101, ($$render) => {
      if (get(bkListOpen)) $$render(consequent_38);
    });
  }
  reset(div);
  append($$anchor, div);
  pop();
}
delegate(["change", "click", "keydown"]);
export {
  Settings as default
};
