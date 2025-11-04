import { itemConfigs } from "../config/itemConfigs";
import { PluginManager } from "./PluginManager";
import { IItemData } from "./types";

export class ItemLogic {
    /**
     * 物品数据映射表
     */
    private m_items: Map<string, IItemData> = new Map();
    
    /**
     * 物品逻辑层构造函数
     * @param items 物品数据映射表
     */
    constructor(items: Map<string, IItemData>) {
        this.m_items = items;
    }

    /**
     * 使用物品
     * @param itemData 物品数据
     * @param config 物品使用配置
     */
    useItem(itemId: string) {
        const itemData = this.m_items.get(itemId);
        if (!itemData) {
            console.warn(`物品ID${itemId}不存在`);
            return;
        }

        const config = itemConfigs[itemId];
        if (!config) {
            console.warn(`物品ID${itemId}没有使用配置`);
            return;
        }

        const plugin = PluginManager.get(config.type);
        if (!plugin) {
            console.warn(`物品类型${config.type}没有注册插件`);
            return;
        }


        if (plugin.validate && !plugin.validate(itemData, config)) {
            console.warn(`物品ID${itemId}使用配置无效`);
            return;
        }

        plugin.use(itemData, config);
        itemData.count -= 1;
        cc.game.emit("packbackItemCountUpdate", itemId);
    }
}