import { IItemData } from "./IItemData";
import { IHandler } from "./strategy/IHandler";
import { PotionHandler } from "./strategy/PotionHandler";
import { WeaponHandler } from "./strategy/WeaponHandler";

const itemHandlers: Record<string, IHandler> = {
    potion: new PotionHandler(),
    weapon: new WeaponHandler(),
};

/**
 * 道具逻辑层
 */
export class ItemLogic {
    private m_items: Map<string, IItemData> = new Map();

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
    private useBackpackItem(itemId: string) {
        const item = this.m_items.get(itemId);
        if (!item || item.count === 0) {
            return;
        }

        // 调用对应的处理器
        const handler = itemHandlers[item.type];
        if (!handler) {
            console.warn(`未找到物品类型为${item.type}的处理器`);
            return;
        }

        handler.handle(item);
        // 通知道具数量更新
        cc.game.emit("packbackItemCountUpdate", itemId);
    }

}