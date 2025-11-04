import { ItemLogic } from "./core/ItemLogic";
import { PluginManager } from "./core/PluginManager";
import { IItemData } from "./core/types";
import { EquipPlugin } from "./plugins/EquipPlugin";
import { HealPlugin } from "./plugins/HealPlugin";

export class BackpackModule {

    private static m_instance: BackpackModule = null;

    public static get instance(): BackpackModule {
        if (!this.m_instance) {
            this.m_instance = new BackpackModule();
        }
        return this.m_instance;
    }

    /** 物品逻辑 */
    private m_itemLogics: ItemLogic;

    private constructor() {
        this.registerPlugins();
    }

    /** 注册插件 */
    private registerPlugins() {
        PluginManager.register(new HealPlugin());
        PluginManager.register(new EquipPlugin());
    }

    /** 初始化物品逻辑 */
    public initItemLogic(items: Map<string, IItemData>) {
        this.m_itemLogics = new ItemLogic(items);
    }

    /** 获取物品逻辑 */
    public getItemLogic(): ItemLogic {
        return this.m_itemLogics;
    }
}