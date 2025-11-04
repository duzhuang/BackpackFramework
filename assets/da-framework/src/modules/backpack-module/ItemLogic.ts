import { IItemData } from "./IItemData";

/**
 * 道具逻辑层
 */
export class ItemLogic {
    private m_items: Map<number, IItemData> = new Map();

    constructor(initItems: IItemData[]) {
        initItems.forEach(item => {
            this.m_items.set(item.id, item);
        });

        this.registerEvent();
    }


    private registerEvent() {
        cc.game.on("useBackpackItem", this.useBackpackItem, this);
    }

    /**
     * 使用物品
     * @param itemId 物品ID
     */
    private useBackpackItem(itemId: number) {
        const item = this.m_items.get(itemId);
        if (!item || item.count === 0) {
            return;
        }

        // 具体执行逻辑
        if (item.id === 1001) {
            // 处理道具1001的逻辑
            console.log("逻辑层：使用药水，回血 +100");
        }

        // 更新道具数量
        item.count--;

        // 通知道具数量更新
        cc.game.emit("packbackItemCountUpdate", itemId);
    }
}