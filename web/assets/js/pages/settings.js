/* 系统设置 */
import { state, api, esc, today, roleLabel, fileUrl, toast, cnyUpper, seq, rerender } from '../core.js';
import { view } from '../shell.js';

/* ---------------- 设置 ---------------- */
async function pageSettings(q, my) {
  const v = view(`<div class="page-head"><div><h2>系统设置</h2><div class="desc">公司主体、账号说明、旧数据导入</div></div></div>
    <div class="card"><h3>公司主体</h3><div class="card-sub">报价单、合同、送货单可分别选择主体；编号前缀取主体代码。电子章已改为全系统共享章库，请到左侧「文件盖章」页上传和选择</div>
      <div id="coBox" class="grid3"></div></div>

    <div class="card" style="margin-top:14px"><h3>从旧工具导入数据</h3>
      <div class="card-sub">支持三个单文件工具「导出全部 / 导出备份」的 JSON：报价单（ac-quote-all）、合同（sale-contract）、送货单（records + products）。导入的客户、货品、单据归当前登录账号。</div>
      <div class="drop" id="impBox">点击选择备份 JSON 文件</div>
      <input type="file" id="impInput" accept=".json,application/json" hidden>
      <div id="impResult" class="tiny" style="margin-top:10px"></div>
    </div>

    <div class="card" style="margin-top:14px"><h3>账号</h3>
      <div class="kv"><div><div class="k">当前账号</div><div class="v">${esc(state.user.name || state.user.username)}（${esc(state.user.username)} · ${esc(roleLabel(state.user.role))}）</div></div></div>
      <div class="tiny" style="margin-top:10px;line-height:1.9">系统已改为免密码登录，凭用户名识别身份。用户名支持中文、字母、数字、下划线、点或短横；新用户可在登录页自助注册。<br>
      普通账号只能看到自己的工作台、客户、货品、单据和文件；管理员可查看全部成员，并在工作台按成员切换。<br>
      v1.8 新增“仓库”角色：业务员可把送货单交仓库，仓库接收后编辑、打印、完成；删除的单据和文件进入回收站保留 30 天，到期自动永久删除。<br>
      v1.8.1 送货单默认三联纸 214.7×139.8mm，货物明细默认 7 列：序号、存货编号、存货名称、规格型号、单位、数量、项目编号；仓库账号只显示仓库打单，业务员隐藏系统设置和用户管理，接收/编辑/完成仅仓库账号操作。<br>
      v1.8.2 增加 GitHub tag 自动构建 Docker 镜像和飞牛 Watchtower 自动更新配置。<br>
      v1.8.3 仓库可直接打印待接收送货单，打印时自动接收为“处理中”，编辑与完成权限仍仅限仓库账号。<br>
      v1.8.4 仓库可在仓库打单页直接手动新建送货单，无需接收业务员单据；保存后进入“处理中”，但仍不能新建报价单或合同。<br>
      v1.8.5 仓库打单默认进入“全部”页签，“全部”放在最左侧。<br>
      v1.8.6 系统品牌名称改为“CRM系统”。<br>
      v1.9.0 单据编号统一为“公司代码+日期+三位流水”（如 JXT-20261128001），报价、合同、送货单共用当天流水；转换单据继承原编号。<br>
      v1.9.1 侧栏品牌图标改为红色 AC 字母标识，CRM系统下方显示版本号；修复客户档案列表表头与数据错位。<br>
      v1.9.2 货品库改为全系统共享，只能修改或删除自己创建的货品；修正表头与金额右对齐。<br>
      v1.9.3 单据详情显示完整业务链，报价单、合同、送货单三个节点不再互相消失。<br>
      v1.9.4 送货单制单人随仓库流转自动变化：未交仓库显示本人，交仓库后显示“仓库”，仓库接收后显示接收人姓名；经办人显示提交人。<br>
      v1.9.5 修复客户档案“累计金额”：同一订单的报价、合同不再重复相加，每个订单只计一次，优先取合同金额。<br>
      v1.9.6 客户档案新增多行备注和客户附件，可记录付款方式、账期、成本加点，并上传付款资料、客户信息、合同扫描件。<br>
      v1.9.7 增加窄窗口与手机端适配：顶部横向导航、表格横向滑动不挤压；单据编辑器手机端上下排列，录入和预览都可正常使用。<br>
      v1.9.8 转合同/转送货单时，如果已有下游单据会提示“覆盖原单 / 另存新单”；另存自动递增编号并跳过已占用号码，详情链路改为树状结构。<br>
      v1.9.9 单据链路改为横向流程图：报价单、销售合同、送货单用圆角卡片和箭头展示，多合同、多送货单按分支排列；手机端使用紧凑卡片。<br>
      v1.9.10 报价单直转的送货单统一放到第三列；报价单转送货单时检查链路已有送货单并提示，继续生成自动使用未占用编号。<br>
      v1.10.0 单据中心按业务链分组，同一报价及合同、送货单折叠在“关联单据”标题下；组内按报价 → 合同 → 送货单排列，“关联”列显示直接上下游关系。<br>
      v1.10.1 修复单据中心每页只显示 5 张的问题，恢复为每页 20 张，关联单据通常能整组放在同一页。<br>
      v1.11.0 单据中心单击查看详情、双击进入编辑；详情流程图双击报价单或销售合同卡片也进入编辑。<br>
      v1.12.0 已生成下游单据的上游单据锁定客户、明细、金额等关键字段，只保留状态、备注和附件；列表按业务链分页，同一链不跨页；新增日期、客户和待转合同/待送货等快捷筛选。<br>
      v1.13.0 单据编辑器增加本地草稿自动暂存与恢复，按账号和单据隔离；崩溃或误关后重新打开可恢复，保存成功自动清除，14 天过期。<br>
      v1.14.0 回收站单据增加“查看”，永久删除前可只读核对客户、金额、明细、备注、附件、删除人和剩余保留天数。<br>
      v1.15.0 移除“主管”身份，只保留管理员、业务员、仓库和游客；管理员拥有全部权限，历史主管账号如存在则转为业务员。<br>
      v1.15.1 修复 Windows 双击启动：批处理改为 ASCII + CRLF，避免中文被拆成命令；启动脚本优先使用系统 Node.js 22，检测不到时自动下载官方便携版到 runtime/node，无需安装 Node；重复双击会提示已在运行并打开浏览器。<br>
      v1.16.0 电子章改为全系统共享章库：支持一次上传多张、报价/合同盖章时自行选择，章图随单据保存快照；只有上传人和管理员可重命名、换图、删除；旧公司主体单枚章自动迁移到共享章库。<br>
      v1.16.1 仓库打单列表改为单击查看、双击编辑；待接收单双击时自动接收并进入编辑；处理中单据的“完成”按钮移到“打印”之后。<br>
      v1.17.0 单据中心管理员默认只看自己的单据，右上角“显示所有成员单据”一键切到全量；成员下拉改为“我的单据 / 全部成员 / 指定成员”。<br>
      v1.17.1 登录页把“注册新账号”和“临时游客模式”改为登录按钮下方的并排按钮，注册页同一位置改为“返回登录 / 临时游客模式”。<br>
      v1.18.0 默认端口由 8099 改为 9000；每个游客分配稳定短 ID（如“游客 F84C”），在侧栏、顶部提示、成员下拉和单据制单人里显示。<br>
      v1.19.0 用户管理新增“临时游客”总览：列出全部游客 ID、状态、单据/客户/货品/文件数量和最近活动，可进入有数据游客的工作台。<br>
      v1.20.0 管理员可以修改、删除任何成员创建的货品，普通账号仍只能改自己的。<br>
      v1.21.0 管理员可把游客名下的单据、客户、货品、文件一键转移给指定账号，同名客户与同款货品自动合并。<br>
      v1.21.1 游客列表每行都有“转移数据”，没数据的游客也能一键清理身份。<br>
      v1.22.0 报价单/合同另存 PDF、导出 Word 的默认文件名改为「客户名+类型+单号」，如“新安电器报价单JXT-20261130001”“新安电器合同JXT-20261130001”。<br>
      v1.22.1 明确范围：只改导出 PDF/Word 的文件名；单据编号、单据名称、记录名和 Excel 导出名都不变。<br>
      v1.22.2 系统内的「打印 / 另存为 PDF」也自动命名：打印页和编辑器直接打印时，PDF 默认文件名是“客户名+类型+单号”。<br>
      v1.23.0 电子章页新增“合同盖章”：上传客户合同 PDF，选章盖单章或骑缝章，生成新的已盖章 PDF，可重命名、下载；文件进上传人自己的文件库。<br>
      v1.23.1 修复业务员看不到盖章入口的问题（接口没返回上传人）。<br>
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
    </div>

    <div class="card" style="margin-top:14px"><h3>数据备份</h3>
      <div class="card-sub">导出客户、货品、单据与公司主体为 JSON；普通账号只导出本人数据，管理员默认导出全部成员。上传的文件实体在服务器 data/files 目录，请一并复制备份。</div>
      <button class="btn" id="btnExportData">导出数据 JSON</button>
    </div>

    <div class="card" style="margin-top:14px"><h3>关于</h3>
      <div class="tiny" style="line-height:2">CRM系统 v1.29.2 · Node.js 22 + SQLite · 数据目录 data/（app.db 与 files/）<br>
      建议每天备份 data 目录；部署到 NAS 用 Docker 挂载 /app/data 即可。</div>
    </div>`, 'settings', '系统设置');

  const coBox = v.querySelector('#coBox');
  coBox.innerHTML = state.companies.map((c) => `<div class="card" style="box-shadow:none">
      <div style="display:flex;gap:12px;align-items:center">
        <div style="width:46px;height:46px;border-radius:9px;background:#eef4ff;display:flex;align-items:center;justify-content:center;font-weight:700;color:#1e4b8f">${esc(c.code.toUpperCase())}</div>
        <div style="flex:1"><b>${esc(c.short_name || c.name)}</b><div class="tiny">${esc(c.name)}</div></div>
      </div>
      <div class="field" style="margin-top:12px"><label>公司全称</label><input class="input" data-co="${c.id}" data-k="name" value="${esc(c.name)}"></div>
      <div class="grid2">
        <div class="field"><label>简称</label><input class="input" data-co="${c.id}" data-k="short_name" value="${esc(c.short_name)}"></div>
        <div class="field"><label>代表人</label><input class="input" data-co="${c.id}" data-k="rep" value="${esc(c.rep)}"></div>
        <div class="field"><label>电话</label><input class="input" data-co="${c.id}" data-k="phone" value="${esc(c.phone)}"></div>
        <div class="field"><label>传真</label><input class="input" data-co="${c.id}" data-k="fax" value="${esc(c.fax)}"></div>
        <div class="field" style="grid-column:1/-1"><label>地址</label><input class="input" data-co="${c.id}" data-k="addr" value="${esc(c.addr)}"></div>
      </div>
      <div style="display:flex;gap:10px;align-items:center;margin-top:4px">
        <div style="flex:1"><div class="tiny">Logo</div>${c.logo_file_id ? `<img src="${fileUrl(c.logo_file_id)}" style="height:34px;margin-top:4px">` : '<div class="tiny">未上传</div>'}</div>
      </div>
      <div style="display:flex;gap:8px;margin-top:10px;flex-wrap:wrap">
        <button class="btn sm" data-up="${c.id}" data-kind="logo">上传 Logo</button>
        <button class="btn sm primary" data-save="${c.id}">保存</button>
      </div>
    </div>`).join('');

  coBox.querySelectorAll('[data-save]').forEach((b) => b.onclick = async () => {
    const id = Number(b.dataset.save);
    const body = {};
    coBox.querySelectorAll(`[data-co="${id}"]`).forEach((inp) => { body[inp.dataset.k] = inp.value; });
    try { await api('/companies/' + id, { method: 'PUT', body }); state.companies = await api('/companies'); toast('已保存'); rerender(); } catch (e) { toast(e.message, true); }
  });
  coBox.querySelectorAll('[data-up]').forEach((b) => b.onclick = () => {
    const input = document.createElement('input'); input.type = 'file'; input.accept = 'image/*';
    document.body.appendChild(input);
    input.onchange = async () => {
      if (!input.files[0]) return;
      const fd = new FormData(); fd.append('file', input.files[0]);
      try { await api(`/companies/${b.dataset.up}/${b.dataset.kind}`, { method: 'POST', body: fd }); state.companies = await api('/companies'); toast('已上传'); rerender(); } catch (e) { toast(e.message, true); }
      input.remove();
    };
    input.click();
  });

  const impInput = v.querySelector('#impInput');
  v.querySelector('#impBox').onclick = () => impInput.click();
  impInput.onchange = async () => {
    if (!impInput.files[0]) return;
    const fd = new FormData(); fd.append('file', impInput.files[0]);
    const box = v.querySelector('#impResult');
    box.textContent = '正在导入…';
    try {
      const r = await api('/import/legacy', { method: 'POST', body: fd });
      box.innerHTML = `<b>导入完成</b>：客户 ${r.customers} 家，货品 ${r.products} 条，单据 ${r.documents} 张，跳过 ${r.skipped} 张。
        ${r.errors && r.errors.length ? '<br>提示：' + r.errors.slice(0, 5).map(esc).join('；') : ''}`;
      state.customers = await api('/customers'); state.products = await api('/products');
      toast('导入完成');
    } catch (e) { box.textContent = ''; toast(e.message, true); }
  };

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
    } catch (e) { toast(e.message, true); }
  };
}

export { pageSettings };
