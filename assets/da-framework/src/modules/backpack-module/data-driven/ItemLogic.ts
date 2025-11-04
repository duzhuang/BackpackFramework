import { IItemData } from "../IItemData";
import { HandlerRegister } from "./HandlerRegister";
import { itemConfigs } from "./itemConfigs";

export class ItemLogic {
    private m_items: Map<string, IItemData> = new Map();

    constructor(initItems: IItemData[]) {
        initItems.forEach(item => {
            this.m_items.set(item.id, item);
        });

        /** 治疗物品 */
        HandlerRegister.instance.registerHandler("heal", (item, config) => {
            item.count += config.count;
        });

        /** 武器物品 */
        HandlerRegister.instance.registerHandler("weapon", (item, config) => {
            item.count += config.count;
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

        const handler = HandlerRegister.instance.getHandler(config.type);
        if (!handler) {
            console.warn(`未找到物品类型为${config.type}的处理器`);
            return;
        }


        handler(itemData, config);
        cc.game.emit("ItemDataChanged", itemData);
    }
}