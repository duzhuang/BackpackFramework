import {InventoryEvent } from "./EventBus";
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
            this.m_items.set(itemData.id, { ...itemData, count });
        }

        // 添加物品，抛出事件
        cc.game.emit(InventoryEvent.ITEM_USED, itemData.id);

        return true;
    }

    /**
    * 移除物品
    * @param itemId 物品ID
    * @param count 物品数量
    * @returns 是否成功移除物品
    */
    removeItem(itemId: string, count: number = 1): boolean {
        const existingItem = this.m_items.get(itemId);
        if (existingItem) {
            existingItem.count -= count;
            if (existingItem.count <= 0) {
                this.m_items.delete(itemId);
            }
            return true;
        }
        return false;
    }

    /**
     * 更新物品数量
     * @param itemId 物品ID
     * @param count 物品数量
     * @returns 是否成功更新物品数量
     */
    updateItemCount(itemId: string, count: number): boolean {
        const existingItem = this.m_items.get(itemId);
        if (existingItem) {
            existingItem.count = count;
            // 更新物品数量，抛出事件
            cc.game.emit(InventoryEvent.ITEM_COUNT_UPDATED, itemId, count);
            
            return true;
        }
        return false;
    }

    /**
     * 获取物品
     * @param itemId 物品ID
     * @returns 物品数据
     */
    findItem(itemId: string): IItemData | undefined {
        return this.m_items.get(itemId);
    }

    /**
     * 获取所有物品
     * @returns 物品数据数组
     */
    findAllItems(): IItemData[] {
        return Array.from(this.m_items.values());
    }

    /**
     * 清空所有物品
     */
    clearItems(): void {
        this.m_items.clear();
    }
}