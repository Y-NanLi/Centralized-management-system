/**
 * 全局宽松类型：历史页面里的 DOM 查询结果。
 *
 * 这些页面是「原生写法 + 字符串模板」一点点堆起来的，同一个查询结果可能当 input、
 * select 或 form 用。迁移初期统一用 El，既保留 HTMLElement 的全部成员（classList /
 * innerHTML / dataset / style），又允许直接读写表单属性，不必为每一处写断言。
 *
 * 后面逐个页面收紧类型时，把该页的 El 换成 HTMLInputElement / HTMLSelectElement 等精确类型。
 */
type El = HTMLElement & {
  src: string;
  alt: string;
  naturalWidth: number;
  naturalHeight: number;
  currentSrc: string;
  select(): void;
  value: string;
  valueAsNumber: number;
  checked: boolean;
  files: FileList;
  disabled: boolean;
  readOnly: boolean;
  placeholder: string;
  type: string;
  name: string;
  selectedIndex: number;
  options: HTMLOptionsCollection;
  requestSubmit(form?: HTMLFormElement): void;
  reset(): void;
  submit(): void;
};

/** 成本表页用浏览器版 SheetJS（index.html 里按需加载） */
interface Window {
  XLSX?: any;
}
