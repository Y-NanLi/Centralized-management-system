/* 由 web/assets/ts 编译生成，请改 .ts 源码后执行 npm run build:web，不要直接改本文件 */
/* 系统设置 */
import { state, api, esc, today, roleLabel, fileUrl, toast, modal, confirmBox, rerender, dt } from '../core.js';
import { view } from '../shell.js';
/* ---------------- 设置 ---------------- */
async function pageSettings(q, my) {
    const v = view(`<div class="page-head"><div><h2>系统设置</h2><div class="desc">系统信息、公司主体、账号说明、旧数据导入</div></div></div>
    <div class="card"><h3>系统信息</h3>
      <div class="card-sub">登录页、侧栏和打印抬头都取这里的名称；安装向导里填过，之后随时能改。</div>
      <div class="grid2">
        <div class="field"><label>系统名称</label><input class="input" id="sysName" maxlength="40" placeholder="例如 安驰集中管理系统"></div>
        <div class="field"><label>副标题</label><input class="input" id="sysSub" maxlength="60" placeholder="例如 报价 · 合同 · 送货单"></div>
      </div>
      <div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap;margin:4px 0 14px">
        <div class="sys-logo" id="sysLogoBox"></div>
        ${state.user.role === 'admin' ? '<label class="btn" for="sysLogoFile">上传 / 更换 Logo</label><input type="file" id="sysLogoFile" accept="image/*" hidden><button class="btn" id="btnLogoClear">去掉 Logo</button>' : ''}
      </div>
      <div class="grid2">
        <div class="field"><label>登录方式</label>
          <select class="input" id="authMode" ${state.user.role === 'admin' ? '' : 'disabled'}>
            <option value="open">免密码登录（输用户名就进）</option>
            <option value="password">需要密码登录</option>
          </select></div>
        <div class="field" id="confirmField"><label>管理员连续登录次数</label>
          <select class="input" id="authConfirm" ${state.user.role === 'admin' ? '' : 'disabled'}>
            ${[1, 2, 3, 4, 5].map((n) => `<option value="${n}">${n} 次</option>`).join('')}
          </select></div>
        <div class="field" id="pwdField" hidden><label>管理员密码（改成密码登录时必填）</label>
          <input class="input" type="password" id="authPwd" maxlength="64" autocomplete="new-password" placeholder="至少 4 位"></div>
      </div>
      <div class="tiny" id="authHint" style="margin-bottom:12px;line-height:1.9"></div>
      ${state.user.role === 'admin' ? '<button class="btn primary" id="btnSaveSys">保存系统信息</button>' : ''}
    </div>

    ${state.user.role === 'admin' ? `<div class="card" style="margin-top:14px"><h3>版本更新</h3>
      <div class="card-sub">当前版本 <b>v${esc((state.meta && state.meta.version) || '')}</b>，去 GitHub Release 取最新版本号比对。只做提示，不会自动下载或安装。</div>
      <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin-bottom:8px">
        <span class="pill" id="updState">未检查</span>
        <span class="tiny" id="updMeta">上次检查：—</span>
        <button class="btn primary sm" id="btnUpdCheck">检查更新</button>
      </div>
      <div id="updNotes" class="tiny" style="line-height:1.9;margin-bottom:10px"></div>
      <div class="grid2">
        <div class="field"><label>下载线路</label>
          <select class="input" id="updChannel">
            <option value="auto">自动（GitHub、官方镜像、加速代理）</option>
            <option value="github">仅连接 GitHub</option>
            <option value="proxy">仅使用加速代理</option>
          </select></div>
        <div class="field"><label>加速代理</label>
          <select class="input" id="updProxy">
            <option value="gh-proxy.com">gh-proxy.com</option>
            <option value="gh-proxy.org">gh-proxy.org</option>
            <option value="ghfast.top">ghfast.top</option>
            <option value="__custom">自定义…</option>
          </select></div>
        <div class="field" id="updCustomField" hidden><label>自定义代理域名</label>
          <input class="input" id="updProxyCustom" placeholder="例如 gh-proxy.com"></div>
        <div class="field"><label>自动检查</label>
          <select class="input" id="updAuto">
            <option value="1">打开设置页时自动检查（10 分钟缓存）</option>
            <option value="0">只在我点「检查更新」时检查</option>
          </select></div>
      </div>
      <div class="tiny" id="updHint" style="margin-bottom:10px;line-height:1.9">加速代理由第三方提供，可获知本机 IP 地址及所下载的文件；GitHub 和官方镜像均连接失败时才会依次尝试。安装包请核对版本号与 sha256。</div>
      <button class="btn primary" id="btnSaveUpd">保存更新设置</button>
    </div>` : ''}

    <div class="card" style="margin-top:14px"><div style="display:flex;align-items:center;justify-content:space-between;gap:10px">
        <h3 style="margin:0">公司抬头</h3>
        ${state.user.role === 'admin' ? '<button class="btn primary sm" id="btnAddCompany">新增公司抬头</button>' : ''}
      </div>
      <div class="card-sub">报价单、合同、送货单可分别选择主体；编号前缀取公司代码。每家抬头可单独上传 Logo，并设置「内置电子章」——既可以从共享章库挑一枚，也可以直接上传新图，制单时自动套用。</div>
      <div id="coBox" class="grid2"></div></div>

    <div class="card" style="margin-top:14px"><h3>从旧工具导入数据</h3>
      <div class="card-sub">支持三个单文件工具「导出全部 / 导出备份」的 JSON：报价单（ac-quote-all）、合同（sale-contract）、送货单（records + products）。导入的客户、货品、单据归当前登录账号。</div>
      <div class="drop" id="impBox">点击选择备份 JSON 文件</div>
      <input type="file" id="impInput" accept=".json,application/json" hidden>
      <div id="impResult" class="tiny" style="margin-top:10px"></div>
    </div>

    <div class="card" style="margin-top:14px"><h3>账号</h3>
      <div class="kv"><div><div class="k">当前账号</div><div class="v">${esc(state.user.name || state.user.username)}（${esc(state.user.username)} · ${esc(roleLabel(state.user.role))}）</div></div></div>
      <div class="tiny" style="margin-top:10px;line-height:1.9">登录方式见上方「系统信息」，可随时在免密与密码之间切换。用户名支持中文、字母、数字、下划线、点或短横；新用户可在登录页自助注册。<br>
      普通账号只能看到自己的工作台、客户、货品、单据和文件；管理员可查看全部成员，并在工作台按成员切换。</div>
      <details class="verlog">
        <summary>版本说明（v1.8 起逐条）</summary>
        <div class="tiny" style="margin-top:8px;line-height:1.9">
      v1.91.5 稳定性与首屏体积。① 修一个能把整个服务打挂的坑：静态资源那条路没有兜底，浏览器或扫描脚本请求一个畸形编码的地址（例如 /%E0%A4%A）会抛错并让进程直接退出，现在回 400 并记一条日志，进程本身也加了兜底，单个请求出错不再牵连整站；顺带把「找不到的资源」老实回 404（以前一律回落成整页 HTML，浏览器会报 Unexpected token &lt;）。② 老页面改成按需加载：21 个路由都走组件之后，500 多 KB 的老页面代码只在这一页真的回退时才下载，首访从约 320KB / 31 个请求降到约 140KB / 17 个请求。③ 单据编辑器里的生成器不再每次打开都拼随机参数强刷，同一张单再打开走 304，省掉一次 300KB 级下载。④ 系统日志与单据日期补了索引，工作台和个人统计里的「本月」条件改成日期区间，查询走索引而不是全表扫。界面与业务逻辑不变。<br>
      v1.91.4 去掉数字输入框里浏览器自带的上下小箭头（成本表的数量 / 单价、税点、加点百分比等）：箭头又窄又容易误点，还会把窄列里的数字挤掉，这类数值直接手打更快。只影响外观，输入、校验与保存逻辑不变。<br>
      v1.91.3 修「单据保存失败：单据编号已存在」。页面开着不关时，单号还是当初算出来的那一个，中途这个号可能已经被别的单据占掉（多开标签页、老页面没刷新），保存就被后端挡下，一整单填的东西全白填。现在新建单据保存时如果撞号，自动取该主体当天下一个可用编号再存一次，并把新号写回单号框、提示一句「原编号已被占用，已改用 …」；手填的不规则编号不动，照实报错。<br>
      v1.91.2 修「从单据详情点编辑，客户信息全空、主体变成别的公司」：以前只有「本地草稿自动保存」开着，打开编辑页才会把当前单据的数据灌进生成器；关着（默认就是关）时生成器退回上次的本地草稿或空白默认值，客户栏空着、主体停在默认抬头，一保存就把这张单的客户和供货主体写坏。现在每次打开都注入当前单据数据；客户栏被写坏时按单据行上的客户档案补回来；服务端加护栏，客户栏传空而单据仍挂着客户档案时保留原客户，不让一次保存把客户写没。顺带把已被写坏的 AC-20261210001（客户鹿鸣机器人 / 主体安驰）和一张销售合同的客户名恢复回去。<br>
      v1.91.1 传输与首屏优化：静态资源加 ETag 与 gzip（文本类按「路径 + 大小 + 修改时间」缓存压缩结果），刷新时文件没变就回 304，不再每次重下几百 KB；接口返回的 JSON 超过 1KB 也按需压缩；index.html 预先拉取外壳与登录页所在的试点包入口；进系统时的基础数据（系统信息 / 公司 / 客户 / 货品 / 电子章 / 成员）从串行请求改成并行，少等几个来回；顺带删掉两个早已没人引用的老组件（Modal / PageHead），单据关联图的节点支持 Tab 选中 + 回车打开，手机端换页后自动收起侧栏。界面与业务逻辑没有变化。<br>
      v1.91.0 外壳和登录页也搬进组件：侧栏（品牌、导航、可折叠分组、头像与退出）、顶栏（面包屑、自动收起）、登录页（登录 / 注册 / 管理员二次确认 / 游客入口）原先都是手写 innerHTML 拼字符串，现在改由 Svelte 组件渲染，主界面 21 个路由至此全部组件化。侧栏与顶栏的 DOM 结构和 class 原样保留，毛玻璃质感、分组折叠记忆、手机端汉堡、游客受限页提示、退出后的提示条照旧；登录页改用同一套输入框 / 按钮组件重排，间距与控件高度有细微调整。老代码只换了驱动方式：高亮项、面包屑、顶栏收起、用户信息走一份共享状态，页面写 #view 的方式和 21 个页面的逻辑一行没改；组件加载失败仍自动退回原实现。<br>
      v1.90.0 界面改成毛玻璃质感：新增 web/assets/design-v3.css，页面底层铺一层固定的品牌色光斑（滚动时不动），侧栏、顶栏、卡片、弹窗、登录页和安装向导统一换成半透明白 + 背景模糊，描边改高光白、顶部加一条内高光；不支持模糊的浏览器自动退回实心白，打印时一律实心白。同时修上一版引入的变量撞名：Tailwind 的 --muted / --accent / --ring 盖住了老样式表里的同名变量（分别是次要文字色、合同金色、focus 投影），导致登录页副标题和一堆说明文字发白看不清，现在 Tailwind 侧改用 --ui-muted / --ui-accent / --ui-ring，老变量恢复原义。<br>
      v1.89.0 前端换成组件化 UI（shadcn-svelte + Tailwind v4）：web-next 引进 Tailwind v4 和 16 个自带组件（按钮、卡片、输入框、下拉、徽标、统计卡、分段切换、弹窗、空态、骨架屏等），20 个页面从手写 class 全部重写成「组件 + 工具类」；颜色仍挂在原有 CSS 变量上，蓝 / 红 / 金 / 绿 / 紫五套皮肤照旧即时切换。为不影响尚未迁移的登录页，Tailwind 不引全局 reset，盒模型与边框重置只在新界面作用域内生效。成本表编辑页和安装向导是本轮最后两页，至此除登录页外全部页面改完。功能与数据逻辑一行没改：单据生成、A4 打印、盖章、备份、在线更新、向导校验全部照旧。<br>
      v1.88.1 修「送货单打不开、一直转圈」：编辑器外壳把「加载模块 / 准备单据数据 / 读公司主体」三步都加了 8–12 秒超时，哪一步卡住就直接说明原因（多半是浏览器还在用旧页面缓存，按 Ctrl+F5 一次），并给「重新加载」「返回单据列表」两个按钮；iframe 12 秒没回 ready 也照样提示，不再无限转圈。正常打开、保存、草稿恢复的路径一行没改。<br>
      v1.88.0 界面重新设计：新增 web/assets/design-v2.css 视觉覆盖层，原有样式表、类名、打印与 A4 纸面一律不动——浅灰底 + 纯白卡片、12px 圆角与极轻投影，关掉旧版玻璃拟态的卡片底纹、背景径向渐变与毛玻璃；侧栏 236px 白底、选中态改到右侧圆点、二级项加竖线；顶栏 56px 半透明白 + 12px 模糊；按钮与输入统一 34px 高、8px 圆角与聚焦环；表格表头吸顶、行距收紧、金额等宽，徽标与空态重做；统计卡数字 28px、底部 2px 渐变条；登录页、安装向导、个人中心、单据编辑器外壳一并重排；蓝 / 红 / 金 / 绿 / 紫五套皮肤照旧，颜色全走原变量，切换即时生效；1180 / 900 两档断点，动画尊重系统「减少动态效果」。另修单据编号撞号：模板种子把中央单号写进 meta，报价 / 合同 / 送货单新建时优先取，独立打开模板页仍走本地序号。<br>
      v1.87.0 安装向导换成 Svelte，前端迁移收口（21 个路由全部迁完）：五步（系统信息 / 登录方式 / 管理员账户 / 数据库 / 公司抬头）与全部校验、Logo 上传后压到 256px、MySQL 端口探测、公司抬头增删、装好后的汇总页逐项还原；首次打开时旧外壳直接把整页交给新向导，拿不到组件仍退回原实现，重装判定与后端一致。<br>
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
      v1.69.0 新增 Windows 安装程序：双击后可以选解压位置、勾选创建桌面快捷方式，包内自带 Node 运行环境，装好桌面双击即用；同一个包也能直接覆盖升级（data 目录不动）。发新版后跑 tools\installer\build.ps1 即可重新生成安装包。<br>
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
      v1.29.0 新增「后台启动.vbs」，双击即可无窗口后台运行，日志写入 data\logs。<br>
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
      v1.8 新增“仓库”角色：业务员可把送货单交仓库，仓库接收后编辑、打印、完成；删除的单据和文件进入回收站保留 30 天，到期自动永久删除。<br>
      </details>
    </div>

    <div class="card" style="margin-top:14px"><h3>数据备份</h3>
      <div class="card-sub">数据库每天凌晨检查一次，只有单据、客户、货品、文件等业务数据有新增或修改时才生成新备份；当天没有任何改动就跳过，不占空间。上传的附件做增量镜像（同名同大小不重复复制）。数据库保留最近 14 天每天一份、12 个周份、12 个月份，附件只存一份。</div>
      <div id="bkBox" class="tiny" style="line-height:2;margin:10px 0;min-height:22px">读取中…</div>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        ${state.user.role === 'admin' ? `<button class="btn primary" id="btnBkRun">立即备份</button>
        <button class="btn" id="btnBkList">备份记录</button>
        <button class="btn" id="btnBkDownload">下载最新备份</button>` : ''}
        <button class="btn" id="btnExportData">导出数据 JSON</button>
      </div>
    </div>

    <div class="card" style="margin-top:14px"><h3>关于</h3>
      <div class="tiny" style="line-height:2">CRM系统 v${esc((state.meta && state.meta.version) || '1.48.1')} · Node.js 22 + SQLite · 数据目录 data/（app.db 与 files/）<br>
      建议每天备份 data 目录；部署到 NAS 用 Docker 挂载 /app/data 即可。</div>
    </div>`, 'settings', '系统设置');
    const isAdmin = state.user.role === 'admin';
    /* ---------- 系统信息（名称 / Logo / 登录方式） ---------- */
    const sysNameInp = v.querySelector('#sysName');
    const sysSubInp = v.querySelector('#sysSub');
    const authModeSel = v.querySelector('#authMode');
    const authConfirmSel = v.querySelector('#authConfirm');
    const pwdField = v.querySelector('#pwdField');
    const confirmField = v.querySelector('#confirmField');
    const authHint = v.querySelector('#authHint');
    let sysInfo = { has_password: false };
    const paintLogo = (url) => {
        const box = v.querySelector('#sysLogoBox');
        if (!box)
            return;
        box.innerHTML = url ? `<img src="${esc(url)}" alt="">` : '<span>Logo</span>';
    };
    const paintAuth = () => {
        const open = authModeSel.value === 'open';
        confirmField.hidden = !open;
        pwdField.hidden = open || !!sysInfo.has_password;
        authHint.textContent = open
            ? '免密登录：普通用户输 1 次用户名就进；管理员按上面的次数连续输入用户名才进得去。'
            : '密码登录：所有人用「用户名 + 密码」登录，管理员不再重复确认。';
    };
    try {
        const s = await api('/system/settings');
        sysInfo = s || {};
        sysNameInp.value = s.sys_name || '';
        sysSubInp.value = s.sys_sub || '';
        authModeSel.value = s.auth_mode === 'password' ? 'password' : 'open';
        authConfirmSel.value = String(s.admin_confirm || 2);
        paintLogo(s.sys_logo || '');
        paintAuth();
    }
    catch (e) {
        if (authHint)
            authHint.textContent = '系统信息读取失败：' + e.message;
    }
    if (authModeSel)
        authModeSel.addEventListener('change', paintAuth);
    const logoFile = v.querySelector('#sysLogoFile');
    if (logoFile)
        logoFile.addEventListener('change', async () => {
            if (!logoFile.files || !logoFile.files[0])
                return;
            const fd = new FormData();
            fd.append('file', logoFile.files[0]);
            try {
                const r = await api('/system/logo', { method: 'POST', body: fd });
                paintLogo(r.sys_logo || '');
                toast('Logo 已更新，刷新后侧栏生效');
            }
            catch (e) {
                toast(e.message, true);
            }
        });
    const logoClear = v.querySelector('#btnLogoClear');
    if (logoClear)
        logoClear.addEventListener('click', async () => {
            try {
                await api('/system/logo', { method: 'DELETE' });
                paintLogo('');
                toast('已去掉 Logo');
            }
            catch (e) {
                toast(e.message, true);
            }
        });
    const sysSave = v.querySelector('#btnSaveSys');
    if (sysSave)
        sysSave.addEventListener('click', async () => {
            const name = String(sysNameInp.value || '').trim();
            if (!name) {
                toast('系统名称不能空', true);
                return;
            }
            sysSave.disabled = true;
            try {
                await api('/system/brand', { method: 'PUT', body: { sys_name: name, sys_sub: String(sysSubInp.value || '').trim() } });
                const auth = await api('/system/auth', {
                    method: 'PUT',
                    body: {
                        auth_mode: authModeSel.value,
                        admin_confirm: Number(authConfirmSel.value) || 2,
                        password: pwdField && !pwdField.hidden ? String((v.querySelector('#authPwd') || {}).value || '') : '',
                    },
                });
                sysInfo.has_password = auth.auth_mode === 'password' ? true : sysInfo.has_password;
                toast('已保存，刷新页面后侧栏与登录页生效');
                setTimeout(() => location.reload(), 700);
            }
            catch (e) {
                toast(e.message, true);
            }
            finally {
                sysSave.disabled = false;
            }
        });
    /* ---------- 版本更新：检查 + 下载线路设置 ---------- */
    const UPD_REPO = 'Y-NanLi/Centralized-management-system';
    const UPD_PROXIES = ['gh-proxy.com', 'gh-proxy.org', 'ghfast.top'];
    const updState = v.querySelector('#updState');
    const updMeta = v.querySelector('#updMeta');
    const updNotes = v.querySelector('#updNotes');
    const updChannel = v.querySelector('#updChannel');
    const updProxy = v.querySelector('#updProxy');
    const updCustomField = v.querySelector('#updCustomField');
    const updProxyCustom = v.querySelector('#updProxyCustom');
    const updAuto = v.querySelector('#updAuto');
    const btnUpdCheck = v.querySelector('#btnUpdCheck');
    const btnSaveUpd = v.querySelector('#btnSaveUpd');
    let updInfo = null;
    if (updState) {
        const when = (iso) => {
            if (!iso)
                return '—';
            const d = new Date(iso);
            if (Number.isNaN(d.getTime()))
                return '—';
            const p = (n) => String(n).padStart(2, '0');
            return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
        };
        const proxyNow = () => {
            const sel = updProxy.value;
            const host = sel === '__custom' ? String(updProxyCustom.value || '').trim() : sel;
            return String(host || UPD_PROXIES[0]).replace(/^https?:\/\//i, '').replace(/\/+$/, '');
        };
        const paintProxyField = () => {
            updCustomField.hidden = updProxy.value !== '__custom';
        };
        /* 下载链接按当前线路拼：仅 GitHub 用原地址，其余走加速代理前缀 */
        const downloadUrl = (rawUrl) => {
            if (!rawUrl)
                return '';
            return updChannel.value === 'github' ? rawUrl : `https://${proxyNow()}/${rawUrl}`;
        };
        const paint = (r) => {
            updInfo = r;
            if (!r) {
                updState.textContent = '未检查';
                updState.className = 'pill';
                return;
            }
            if (r.has_error) {
                updState.textContent = '检查失败';
                updState.className = 'pill';
                updState.style.color = '#c0392b';
            }
            else if (r.has_update) {
                updState.textContent = `有新版本 v${r.latest}`;
                updState.className = 'pill';
                updState.style.color = '#c0392b';
            }
            else {
                updState.textContent = `已是最新 v${r.current}`;
                updState.className = 'pill';
                updState.style.color = '#1f8a4c';
            }
            updMeta.textContent = `上次检查：${when(r.checked_at)}${r.source ? ' · ' + r.source : ''}${r.cached ? ' · 缓存' : ''}`;
            if (r.has_error) {
                updNotes.innerHTML = `<span style="color:#c0392b">${esc(r.error || '检查失败')}</span>`;
                return;
            }
            if (!r.has_update) {
                const cmp = (() => {
                    const a = String(r.current || '').split('.').map((x) => parseInt(x, 10) || 0);
                    const b = String(r.latest || '').split('.').map((x) => parseInt(x, 10) || 0);
                    for (let i = 0; i < Math.max(a.length, b.length); i++) {
                        if ((a[i] || 0) !== (b[i] || 0))
                            return (a[i] || 0) > (b[i] || 0) ? 1 : -1;
                    }
                    return 0;
                })();
                updNotes.textContent = !r.latest
                    ? ''
                    : cmp > 0
                        ? `线上最新 v${r.latest}，本机 v${r.current} 比它新（开发版或预发布），不用升级。`
                        : `最新版本 v${r.latest}，和当前版本一致，不用升级。`;
                return;
            }
            const tag = r.tag || ('v' + r.latest);
            const exe = r.installer;
            const tar = r.offline;
            const zip = r.update_asset;
            const link = (name) => downloadUrl(`https://github.com/${UPD_REPO}/releases/download/${tag}/${name}`);
            const bits = [];
            bits.push(`<div style="margin-bottom:6px">最新版本 <b>v${esc(r.latest)}</b>${r.published_at ? ` · 发布于 ${esc(String(r.published_at).slice(0, 10))}` : ''}</div>`);
            bits.push('<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px;align-items:center">');
            if (r.self_update && zip) {
                const kb = Math.round((zip.size || 0) / 1024);
                bits.push(`<button class="btn sm primary" data-upd-apply="1">直接更新到 v${esc(r.latest)}（${kb < 1024 ? kb + 'KB' : (kb / 1024).toFixed(1) + 'MB'}，不用安装包）</button>`);
            }
            if (exe)
                bits.push(`<a class="btn sm${r.self_update && zip ? '' : ' primary'}" href="${esc(link(exe.name))}" target="_blank" rel="noreferrer">下载 Windows 安装包（${Math.round((exe.size || 0) / 1024 / 1024)}MB）</a>`);
            if (tar)
                bits.push(`<a class="btn sm" href="${esc(link(tar.name))}" target="_blank" rel="noreferrer">下载离线镜像包</a>`);
            bits.push(`<a class="btn sm" href="${esc(r.html_url || '')}" target="_blank" rel="noreferrer">打开 Release 页</a>`);
            bits.push('</div>');
            bits.push(`<div class="tiny" style="margin-bottom:6px;color:#7b889b">${r.self_update
                ? '直接更新只换 server.js / src / web 这些代码文件，data 目录不动，旧代码备份到 data\\update-backup；更新后服务自动重启，起不来会自动回滚。'
                : '当前部署（Docker / Linux）不支持直接更新，请下载安装包或切换镜像。'}</div>`);
            if (r.notes) {
                bits.push(`<details style="margin-top:4px"><summary style="cursor:pointer">更新内容</summary><div style="white-space:pre-wrap;margin-top:6px;color:#54637a">${esc(r.notes)}</div></details>`);
            }
            updNotes.innerHTML = bits.join('');
        };
        const runCheck = async (force) => {
            btnUpdCheck.disabled = true;
            const old = btnUpdCheck.textContent;
            btnUpdCheck.textContent = '检查中…';
            try {
                const r = await api('/system/update' + (force ? '?force=1' : ''), { timeout: 40000 });
                paint(r);
                if (force)
                    toast(r.has_update ? `发现新版本 v${r.latest}` : '已是最新版本');
            }
            catch (e) {
                paint({ has_error: true, error: e.message, current: (state.meta && state.meta.version) || '', checked_at: new Date().toISOString() });
                if (force)
                    toast(e.message, true);
            }
            finally {
                btnUpdCheck.disabled = false;
                btnUpdCheck.textContent = old;
            }
        };
        updProxy.addEventListener('change', paintProxyField);
        updChannel.addEventListener('change', () => { if (updInfo && !updInfo.has_error)
            paint(updInfo); });
        updProxy.addEventListener('change', () => { if (updInfo && !updInfo.has_error)
            paint(updInfo); });
        updProxyCustom.addEventListener('input', () => { if (updInfo && !updInfo.has_error)
            paint(updInfo); });
        btnUpdCheck.addEventListener('click', () => runCheck(true));
        /* 直接更新：点按钮 → 二次确认 → 后端下载增量包并覆盖 → 等服务重启后刷新页面 */
        const waitRestart = async (target) => {
            const t0 = Date.now();
            while (Date.now() - t0 < 180000) {
                await new Promise((r) => setTimeout(r, 2500));
                try {
                    const r = await fetch('/api/public/bootstrap?_=' + Date.now(), { cache: 'no-store' });
                    if (r.ok) {
                        const j = await r.json();
                        if (j && j.ok) {
                            location.reload();
                            return;
                        }
                    }
                }
                catch { /* 服务还在重启，接着等 */ }
            }
            updNotes.innerHTML = '<span style="color:#c0392b">等了 3 分钟服务还没起来，可能已自动回滚。请刷新页面看「上次更新结果」，或到 data\\logs 看启动日志。</span>';
        };
        const doApply = async () => {
            if (!updInfo || !updInfo.has_update)
                return;
            const kb = Math.round(((updInfo.update_asset && updInfo.update_asset.size) || 0) / 1024);
            const ok = await confirmBox(`将从 GitHub 下载 v${updInfo.latest} 的增量更新包（约 ${kb < 1024 ? kb + 'KB' : (kb / 1024).toFixed(1) + 'MB'}），校验后覆盖 server.js / src / web，然后自动重启服务。\n`
                + 'data 目录（数据库、附件、备份）不会动；旧代码会备份到 data\\update-backup，启动失败会自动回滚。\n'
                + '更新期间页面会短暂打不开，不要重复点。', '开始更新');
            if (!ok)
                return;
            btnUpdCheck.disabled = true;
            updState.textContent = '正在更新…';
            updState.className = 'pill';
            updState.style.color = '#c8890a';
            updNotes.innerHTML = `<div style="line-height:1.9">正在下载并校验 v${esc(updInfo.latest)} 更新包，完成后服务会自动重启，页面会自动刷新…</div>`;
            try {
                const r = await api('/system/update/apply', { method: 'POST', timeout: 300000 });
                updNotes.innerHTML = `<div style="line-height:1.9">已换上 v${esc(r.to)} 的代码（${Math.round((r.ms || 0) / 1000)} 秒），正在重启服务…</div>`;
                waitRestart(r.to);
            }
            catch (e) {
                /* 连不上多半是服务正在重启（请求被掐断），不是失败，继续等它起来 */
                updNotes.innerHTML = `<div style="line-height:1.9">服务正在重启（${esc(e.message)}），页面会在起来后自动刷新…</div>`;
                waitRestart(updInfo.latest);
            }
        };
        updNotes.addEventListener('click', (e) => {
            const btn = e.target.closest('[data-upd-apply]');
            if (btn)
                doApply();
        });
        btnSaveUpd.addEventListener('click', async () => {
            btnSaveUpd.disabled = true;
            try {
                await api('/system/update/settings', {
                    method: 'PUT',
                    body: { channel: updChannel.value, proxy: proxyNow(), auto: updAuto.value },
                });
                toast('更新设置已保存');
                if (updInfo && !updInfo.has_error)
                    paint(updInfo);
            }
            catch (e) {
                toast(e.message, true);
            }
            finally {
                btnSaveUpd.disabled = false;
            }
        });
        try {
            const s = await api('/system/update/settings');
            updChannel.value = s.channel || 'auto';
            if (UPD_PROXIES.includes(s.proxy)) {
                updProxy.value = s.proxy;
            }
            else {
                updProxy.value = '__custom';
                updProxyCustom.value = s.proxy || '';
            }
            updAuto.value = s.auto === '0' ? '0' : '1';
            paintProxyField();
            if (s.last) {
                paint({ current: s.current, latest: s.last.latest, has_update: s.last.has_update, checked_at: s.last.at, source: '', cached: true });
            }
            /* 上次「直接更新」的结果：成功 / 已回滚，都给一行说明 */
            try {
                const lr = await api('/system/update/last');
                if (lr && lr.ok !== null) {
                    const when = lr.at ? String(lr.at).replace('T', ' ').slice(0, 16) : '';
                    const txt = lr.ok
                        ? `上次直接更新成功：${lr.from || '?'} → v${lr.to || '?'}${when ? '（' + when + '）' : ''}`
                        : `上次直接更新失败${lr.rolled_back ? '，已自动回滚到 ' + lr.from : ''}${when ? '（' + when + '）' : ''}，可到 data\\logs 看启动日志`;
                    const line = document.createElement('div');
                    line.className = 'tiny';
                    line.style.cssText = 'margin:2px 0 8px;color:' + (lr.ok ? '#1f8a4c' : '#c0392b');
                    line.textContent = txt;
                    updNotes.parentNode.insertBefore(line, updNotes);
                }
            }
            catch { /* 没有结果文件就不显示 */ }
            if (updAuto.value === '1')
                runCheck(false);
        }
        catch (e) {
            updMeta.textContent = '更新设置读取失败：' + e.message;
        }
    }
    const coBox = v.querySelector('#coBox');
    const reloadCompanies = async () => { state.companies = await api('/companies'); rerender(); };
    const coCard = (c) => {
        const logo = c.logo_file_id
            ? `<img src="${fileUrl(c.logo_file_id)}" style="height:38px;max-width:120px;object-fit:contain">`
            : '<span class="tiny">未上传</span>';
        const stamp = c.stamp_file_id
            ? `<img src="${fileUrl(c.stamp_file_id)}" style="height:64px;width:64px;object-fit:contain;border:1px solid #e5ebf3;border-radius:8px;background:#fff">`
            : '<span class="tiny" style="color:#c8890a">未设置</span>';
        const dis = isAdmin ? '' : 'disabled';
        return `<div class="card" style="box-shadow:none" data-cid="${c.id}">
      <div style="display:flex;gap:12px;align-items:center">
        <div style="width:46px;height:46px;border-radius:9px;background:#eef4ff;display:flex;align-items:center;justify-content:center;font-weight:700;color:#1e4b8f">${esc(String(c.code || '').toUpperCase())}</div>
        <div style="flex:1"><b>${esc(c.short_name || c.name)}</b><div class="tiny">${esc(c.name)}</div></div>
      </div>
      <div class="field" style="margin-top:12px"><label>公司全称</label><input class="input" data-co="${c.id}" data-k="name" value="${esc(c.name)}" ${dis}></div>
      <div class="grid2">
        <div class="field"><label>简称</label><input class="input" data-co="${c.id}" data-k="short_name" value="${esc(c.short_name)}" ${dis}></div>
        <div class="field"><label>代表人</label><input class="input" data-co="${c.id}" data-k="rep" value="${esc(c.rep)}" ${dis}></div>
        <div class="field"><label>电话</label><input class="input" data-co="${c.id}" data-k="phone" value="${esc(c.phone)}" ${dis}></div>
        <div class="field"><label>传真</label><input class="input" data-co="${c.id}" data-k="fax" value="${esc(c.fax)}" ${dis}></div>
        <div class="field" style="grid-column:1/-1"><label>地址</label><input class="input" data-co="${c.id}" data-k="addr" value="${esc(c.addr)}" ${dis}></div>
      </div>
      <div style="display:flex;gap:22px;margin-top:12px;flex-wrap:wrap;align-items:flex-start">
        <div><div class="tiny">抬头 Logo</div><div style="height:44px;display:flex;align-items:center;margin-top:4px">${logo}</div>
          ${isAdmin ? `<button class="btn sm" data-act="logo" data-id="${c.id}" style="margin-top:6px">上传 Logo</button>` : ''}</div>
        <div><div class="tiny">内置电子章</div><div style="height:68px;display:flex;align-items:center;margin-top:4px">${stamp}</div>
          ${isAdmin ? `<div style="display:flex;gap:6px;margin-top:6px;flex-wrap:wrap">
            <button class="btn sm" data-act="pick" data-id="${c.id}">从章库选择</button>
            <button class="btn sm" data-act="stampUp" data-id="${c.id}">上传新章</button>
            ${c.stamp_file_id ? `<button class="btn sm" data-act="stampClear" data-id="${c.id}">清除</button>` : ''}
          </div>` : ''}</div>
      </div>
      ${isAdmin ? `<div style="display:flex;gap:8px;margin-top:12px;flex-wrap:wrap">
        <button class="btn sm primary" data-act="save" data-id="${c.id}">保存</button>
        <button class="btn sm" data-act="del" data-id="${c.id}" style="color:#d94a3d">删除这家抬头</button>
      </div>` : ''}
    </div>`;
    };
    const renderCompanies = () => {
        coBox.innerHTML = (state.companies || []).map(coCard).join('') || '<div class="tiny">还没有公司抬头</div>';
    };
    renderCompanies();
    /* 上传的章图先在前端去白底、裁成正方形，再按 PNG 上传，盖出来和章库一致 */
    const processStampFile = (file) => new Promise((resolve, reject) => {
        const url = URL.createObjectURL(file);
        const im = new Image();
        im.onerror = () => { URL.revokeObjectURL(url); reject(new Error('这张图打不开，换 PNG 或 JPG')); };
        im.onload = () => {
            try {
                const W = im.naturalWidth, H = im.naturalHeight;
                const c1 = document.createElement('canvas');
                c1.width = W;
                c1.height = H;
                const g1 = c1.getContext('2d');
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
                        if (x < minX)
                            minX = x;
                        if (x > maxX)
                            maxX = x;
                        if (y < minY)
                            minY = y;
                        if (y > maxY)
                            maxY = y;
                    }
                }
                URL.revokeObjectURL(url);
                if (maxX < minX || maxY < minY) {
                    reject(new Error('图里没找到章，整张是白的？'));
                    return;
                }
                g1.putImageData(d, 0, 0);
                const side = Math.max(maxX - minX + 1, maxY - minY + 1);
                const cx = (minX + maxX + 1) / 2, cy = (minY + maxY + 1) / 2;
                const outW = Math.min(1024, Math.round(side));
                const c2 = document.createElement('canvas');
                c2.width = outW;
                c2.height = outW;
                const g2 = c2.getContext('2d');
                g2.imageSmoothingQuality = 'high';
                g2.drawImage(c1, cx - side / 2, cy - side / 2, side, side, 0, 0, outW, outW);
                c2.toBlob((blob) => (blob ? resolve(blob) : reject(new Error('章图处理失败'))), 'image/png');
            }
            catch (e) {
                URL.revokeObjectURL(url);
                reject(e);
            }
        };
        im.src = url;
    });
    const uploadCompanyAsset = (id, kind) => {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'image/*';
        document.body.appendChild(input);
        input.onchange = async () => {
            const f = input.files && input.files[0];
            if (!f) {
                input.remove();
                return;
            }
            try {
                let blob = f;
                if (kind === 'stamp') {
                    try {
                        blob = await processStampFile(f);
                    }
                    catch (e) {
                        toast(e.message, true);
                        input.remove();
                        return;
                    }
                }
                const fd = new FormData();
                fd.append('file', blob, kind === 'stamp' ? 'stamp.png' : (f.name || 'logo.png'));
                await api(`/companies/${id}/${kind}`, { method: 'POST', body: fd });
                toast(kind === 'stamp' ? '电子章已上传，制单时会自动套用' : 'Logo 已上传');
                await reloadCompanies();
            }
            catch (e) {
                toast(e.message, true);
            }
            input.remove();
        };
        input.click();
    };
    const pickStampFor = async (c) => {
        let list = [];
        try {
            list = await api('/stamps');
        }
        catch (e) {
            toast(e.message, true);
            return;
        }
        if (!Array.isArray(list) || !list.length) {
            toast('章库还没有电子章，可以直接上传一张');
            return;
        }
        const body = `<div class="tiny" style="margin-bottom:10px">点一枚章，设为「${esc(c.short_name || c.name)}」的内置电子章；报表/合同生成器会自动用它。</div>
      <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(118px,1fr));gap:10px;max-height:420px;overflow:auto">
      ${list.map((s) => `<div class="stampPick" data-fid="${s.file_id}" style="border:1px solid #e2e8f2;border-radius:10px;padding:8px;text-align:center;cursor:pointer;background:#fff">
        <img src="${fileUrl(s.file_id)}" style="width:72px;height:72px;object-fit:contain">
        <div class="tiny" style="margin-top:6px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(s.name || '电子章')}</div>
      </div>`).join('')}</div>`;
        const m = modal({ title: '从章库选择电子章', body, wide: true, footer: '<button class="btn" data-close>取消</button>' });
        m.root.querySelectorAll('.stampPick').forEach((el) => {
            el.onclick = async () => {
                try {
                    await api(`/companies/${c.id}/stamp-pick`, { method: 'POST', body: { file_id: Number(el.dataset.fid) } });
                    m.close();
                    toast('已设为内置电子章');
                    await reloadCompanies();
                }
                catch (e) {
                    toast(e.message, true);
                }
            };
        });
    };
    coBox.addEventListener('click', async (e) => {
        const b = e.target.closest('[data-act]');
        if (!b)
            return;
        const id = Number(b.dataset.id);
        const c = (state.companies || []).find((x) => Number(x.id) === id);
        const act = b.dataset.act;
        if (!c)
            return;
        if (act === 'logo' || act === 'stampUp') {
            uploadCompanyAsset(id, act === 'logo' ? 'logo' : 'stamp');
            return;
        }
        if (act === 'pick') {
            pickStampFor(c);
            return;
        }
        if (act === 'stampClear') {
            try {
                await api(`/companies/${id}/stamp`, { method: 'DELETE' });
                toast('已清除内置电子章');
                await reloadCompanies();
            }
            catch (err) {
                toast(err.message, true);
            }
            return;
        }
        if (act === 'save') {
            const body = {};
            coBox.querySelectorAll(`[data-co="${id}"]`).forEach((inp) => { body[inp.dataset.k] = inp.value; });
            try {
                await api('/companies/' + id, { method: 'PUT', body });
                toast('已保存');
                await reloadCompanies();
            }
            catch (err) {
                toast(err.message, true);
            }
            return;
        }
        if (act === 'del') {
            const ok = await confirmBox(`删除「${c.short_name || c.name}」这家抬头？有单据或成本表在用就不能删。`, '删除');
            if (!ok)
                return;
            try {
                await api('/companies/' + id, { method: 'DELETE' });
                toast('已删除');
                await reloadCompanies();
            }
            catch (err) {
                toast(err.message, true);
            }
        }
    });
    const addBtn = v.querySelector('#btnAddCompany');
    if (addBtn)
        addBtn.onclick = () => {
            const m = modal({
                title: '新增公司抬头',
                body: `<div class="grid2">
        <div class="field"><label>公司代码（2–6 位大写字母）</label><input class="input" id="ncCode" placeholder="如 AC"></div>
        <div class="field"><label>简称</label><input class="input" id="ncShort" placeholder="如 安驰"></div>
        <div class="field" style="grid-column:1/-1"><label>公司全称</label><input class="input" id="ncName" placeholder="如 苏州安驰电子科技有限公司"></div>
        <div class="field"><label>代表人</label><input class="input" id="ncRep"></div>
        <div class="field"><label>电话</label><input class="input" id="ncPhone"></div>
        <div class="field"><label>传真</label><input class="input" id="ncFax"></div>
        <div class="field" style="grid-column:1/-1"><label>地址</label><input class="input" id="ncAddr"></div>
      </div>
      <div class="tiny" style="margin-top:10px">创建后在卡片里上传 Logo、设置内置电子章。</div>`,
                footer: '<button class="btn" data-close>取消</button><button class="btn primary" id="ncSave">创建</button>',
            });
            m.root.querySelector('#ncSave').onclick = async () => {
                const val = (sel) => { const el = m.root.querySelector(sel); return el ? el.value.trim() : ''; };
                const body = {
                    code: val('#ncCode'), short_name: val('#ncShort'), name: val('#ncName'),
                    rep: val('#ncRep'), phone: val('#ncPhone'), fax: val('#ncFax'), addr: val('#ncAddr'),
                };
                if (!body.code || !body.name) {
                    toast('公司代码和全称要填', true);
                    return;
                }
                try {
                    await api('/companies', { method: 'POST', body });
                    m.close();
                    toast('已创建，接着传 Logo 和电子章');
                    await reloadCompanies();
                }
                catch (e) {
                    toast(e.message, true);
                }
            };
        };
    const impInput = v.querySelector('#impInput');
    v.querySelector('#impBox').onclick = () => impInput.click();
    impInput.onchange = async () => {
        if (!impInput.files[0])
            return;
        const fd = new FormData();
        fd.append('file', impInput.files[0]);
        const box = v.querySelector('#impResult');
        box.textContent = '正在导入…';
        try {
            const r = await api('/import/legacy', { method: 'POST', body: fd });
            box.innerHTML = `<b>导入完成</b>：客户 ${r.customers} 家，货品 ${r.products} 条，单据 ${r.documents} 张，跳过 ${r.skipped} 张。
        ${r.errors && r.errors.length ? '<br>提示：' + r.errors.slice(0, 5).map(esc).join('；') : ''}`;
            state.customers = await api('/customers');
            state.products = await api('/products');
            toast('导入完成');
        }
        catch (e) {
            box.textContent = '';
            toast(e.message, true);
        }
    };
    /* ---------------- 数据备份 ---------------- */
    const bkBox = v.querySelector('#bkBox');
    const bkBytes = (b) => {
        b = Number(b) || 0;
        if (b >= 1073741824)
            return (b / 1073741824).toFixed(2) + ' GB';
        if (b >= 1048576)
            return (b / 1048576).toFixed(2) + ' MB';
        if (b >= 1024)
            return Math.round(b / 1024) + ' KB';
        return b + ' B';
    };
    const dtFromName = (n) => {
        const m = /^app-(\d{4})(\d{2})(\d{2})-(\d{2})(\d{2})(\d{2})/.exec(String(n || ''));
        return m ? `${m[1]}-${m[2]}-${m[3]} ${m[4]}:${m[5]}` : String(n || '');
    };
    const loadBk = async () => {
        if (!bkBox)
            return;
        if (state.user.role !== 'admin') {
            bkBox.textContent = '自动备份由管理员在服务器端统一执行；普通账号可以用下方「导出数据 JSON」保存自己的数据。';
            return;
        }
        try {
            const s = await api('/backup/status');
            const last = s.last || {};
            const okText = last.lastAt
                ? `<span style="color:${last.lastOk ? '#1c8a5a' : '#d94a3d'}">${last.lastOk ? '成功' : '失败：' + esc(last.error || '未知原因')}</span>`
                : '<span style="color:#c8890a">还没有备份记录</span>';
            const cost = last.lastOk && last.ms ? ` · 用时 ${(last.ms / 1000).toFixed(1)} 秒` : '';
            const trg = last.lastOk && last.trigger ? ` · ${last.trigger === 'auto' ? '自动' : '手动'}` : '';
            const checkLine = last.lastCheck === 'skipped' && last.lastCheckAt
                ? `<div>上次检查：${esc(dt(last.lastCheckAt))} · <span style="color:#7b8a9d">数据没有变化，未生成新备份</span></div>`
                : (last.lastCheck === 'failed' && last.lastCheckAt
                    ? `<div>上次检查：${esc(dt(last.lastCheckAt))} · <span style="color:#d94a3d">检查失败</span></div>`
                    : '');
            bkBox.innerHTML = `
        <div>上次备份：${last.lastAt ? esc(dt(last.lastAt)) : '—'} · ${okText}${cost}${trg}</div>
        ${checkLine}
        <div>数据库备份：<b>${s.db.count}</b> 份 / ${bkBytes(s.db.bytes)}${s.db.newest ? `（最新 ${esc(s.db.newest.name)}）` : ''}</div>
        <div>附件镜像：<b>${s.mirror.count}</b> 个 / ${bkBytes(s.mirror.bytes)}${s.pre && s.pre.count ? ` · 恢复前快照 ${s.pre.count} 份 / ${bkBytes(s.pre.bytes)}` : ''}</div>
        <div>下次自动检查：${esc(dt(s.nextRun))}（每天 ${String(s.hour).padStart(2, '0')}:00，有变化才生成备份）</div>
        <div style="color:#7b8a9d">备份目录：${esc(s.dir)}</div>`;
        }
        catch (e) {
            bkBox.innerHTML = `<span style="color:#d94a3d">读取备份状态失败：${esc(e.message)}</span>`;
        }
    };
    loadBk();
    const bkDownload = (name) => {
        if (!name)
            return toast('还没有可下载的备份', true);
        window.open(`/api/backup/download?name=${encodeURIComponent(name)}&token=${encodeURIComponent(state.token)}`, '_blank');
    };
    const bkRunBtn = v.querySelector('#btnBkRun');
    if (bkRunBtn) {
        bkRunBtn.onclick = async () => {
            const oldText = bkRunBtn.textContent;
            bkRunBtn.disabled = true;
            bkRunBtn.textContent = '备份中…';
            try {
                const r = await api('/backup/run', { method: 'POST', body: {} });
                toast(`备份完成：数据库 ${bkBytes(r.db.gzBytes)}，附件新增 ${r.files.copied} 个`);
                await loadBk();
            }
            catch (e) {
                toast(e.message, true);
            }
            bkRunBtn.disabled = false;
            bkRunBtn.textContent = oldText;
        };
    }
    const bkDlBtn = v.querySelector('#btnBkDownload');
    if (bkDlBtn) {
        bkDlBtn.onclick = async () => {
            try {
                const s = await api('/backup/status');
                bkDownload(s.db.newest && s.db.newest.name);
            }
            catch (e) {
                toast(e.message, true);
            }
        };
    }
    const bkListBtn = v.querySelector('#btnBkList');
    if (bkListBtn) {
        bkListBtn.onclick = async () => {
            let data;
            try {
                data = await api('/backup/list');
            }
            catch (e) {
                return toast(e.message, true);
            }
            const rows = (data.items || []).map((it) => `<div style="display:flex;align-items:center;gap:10px;padding:8px 0;border-bottom:1px solid #eef1f5">
        <div style="flex:1"><b>${esc(dt(it.at))}</b><div class="tiny">${esc(it.name)} · ${bkBytes(it.size)}</div></div>
        <button class="btn sm" data-dl="${esc(it.name)}">下载</button>
        <button class="btn sm" data-rs="${esc(it.name)}">恢复</button>
      </div>`).join('');
            const m = modal({
                title: '备份记录',
                wide: true,
                body: `<div class="tiny" style="margin-bottom:6px">数据库保留 14 天每天一份 + 12 周 + 12 月；附件镜像是全量一份，恢复时自动补回缺失文件。</div>
          ${rows || '<div class="tiny">还没有备份</div>'}`,
                footer: '<button class="btn" data-close>关闭</button>',
            });
            m.root.querySelectorAll('[data-dl]').forEach((b) => { b.onclick = () => bkDownload(b.dataset.dl); });
            m.root.querySelectorAll('[data-rs]').forEach((b) => {
                b.onclick = async () => {
                    const ok = await confirmBox(`恢复会用这份 ${dtFromName(b.dataset.rs)} 的备份覆盖当前数据库。恢复前系统会先自动保存一份当前数据的快照，恢复完成后页面会刷新。`, '确认恢复');
                    if (!ok)
                        return;
                    const ok2 = await confirmBox('再确认一次：这份备份之后录入的单据、客户和文件记录将不再显示（原库快照仍保留在备份目录里，可以再换回来）。', '我确认恢复');
                    if (!ok2)
                        return;
                    try {
                        const r = await api('/backup/restore', { method: 'POST', body: { name: b.dataset.rs } });
                        m.close();
                        toast(`已恢复，附件补回 ${r.files.restored} 个，正在刷新…`);
                        setTimeout(() => location.reload(), 1200);
                    }
                    catch (e) {
                        toast(e.message, true);
                    }
                };
            });
        };
    }
    v.querySelector('#btnExportData').onclick = async () => {
        try {
            const data = await api('/export/backup');
            const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json;charset=utf-8' });
            const a = document.createElement('a');
            a.href = URL.createObjectURL(blob);
            a.download = 'CRM系统备份_' + today() + '.json';
            a.click();
            setTimeout(() => URL.revokeObjectURL(a.href), 1000);
            toast('已导出备份');
        }
        catch (e) {
            toast(e.message, true);
        }
    };
}
export { pageSettings };
