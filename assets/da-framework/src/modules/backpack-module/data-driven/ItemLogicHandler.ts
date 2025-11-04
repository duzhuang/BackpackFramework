import { IItemData } from "../IItemData";
import { itemConfigs } from "./itemConfigs";

export class ItemLogicDriver {
    private m_items: Map<string, IItemData> = new Map();

    constructor(initItems: IItemData[]) {
        initItems.forEach(item => {
            this.m_items.set(item.id, item);
        });
    }

    /**
     * 使用物品
     * @param itemId 物品ID
     */
    useBackpackItem(itemId: string) {
        const itemData = this.m_items.get(itemId);
        if (!itemData) {
            console.log("物品不存在");
            return;
        }

        const config = itemConfigs[itemData.id];
        if (!config) {
            console.warn(`未找到物品类型为${config.type}的处理器`);
            return;
        }

        switch (config.type) {
            case "heal":
                console.log(`使用 ${itemData.name}，回血 +${config.value}`);
                break;
            case "equip":
                console.log(`使用 ${itemData.name}，装备属性 +${config.attack || config.defense}`);
                break;
            default:
                console.warn(`未找到物品类型为${itemData.type}的处理器`);
                break;
        }

        // 更新数量
        itemData.count--;
        // 通知道具数量更新
        cc.game.emit("packbackItemCountUpdate", itemId);
    }
}