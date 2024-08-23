// 定义单选框中选项
interface SelectOption {
  /**
   * @description 选中后绑定的值
   */
  value: any;
  /**
   * @description 选项展示的文本
   */
  label: string;
  /**
   * @description 选项是否可用
   * @default false
   */
  disabled?: boolean;
  /**
   * @description 是否是子选项
   * @default false
   */
  isLeaf?: boolean;
  /**
   * @description 提供给cascader的子树
   */
  children?: Array<SelectOption>;
}

export { SelectOption };
