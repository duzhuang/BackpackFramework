import { IItemData } from "./types";

/**
 * 物品容器
 */
export class Container {

    /** 物品数据映射表 */
    private m_items: Map<string, IItemData> = new Map();

    constructor(itemsList: IItemData[]) {
        itemsList.forEach(item => {
            this.m_items.set(item.id, item);
        });
    }

    /**
     * 添加物品
     * @param itemData 物品数据
     * @param count 物品数量
     * 
     */
    addItem(itemData: IItemData, count: number = 1): boolean {
        const existingItem = this.m_items.get(itemData.id);
        if (existingItem) {
            existingItem.count += count;
        } else {
            itemData.count = count;
            this.m_items.set(itemData.id, itemData);
        }
        return true;
    }

    /**
     * 获取物品
     * @param itemId 物品ID
     * @returns 物品数据
     */
    getItem(itemId: string): IItemData | undefined {
        return this.m_items.get(itemId);
    }

    /**
     * 获取所有物品
     * @returns 物品数据数组
     */
    getAllItems(): IItemData[] {
        return Array.from(this.m_items.values());
    }
}