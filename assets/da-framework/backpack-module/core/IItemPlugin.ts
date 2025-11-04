import { IItemData } from "./types";

export interface IItemPlugin {
    /** 类型标识 */
    type: string;
    /** 使用物品 */
    use(itemData: IItemData, config: any): void;
    /** 验证物品配置(可选) */
    validate?(itemData: IItemData, config: any): boolean;
    /** UI预览描述(可选) */
    preview?(item: IItemData, config: any): string;
}