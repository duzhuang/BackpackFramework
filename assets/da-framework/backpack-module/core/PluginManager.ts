import { IItemPlugin } from "./IItemPlugin";

/**
 * 背包插件管理器
 */
export class PluginManager {
    private static m_plugins: Map<string, IItemPlugin> = new Map();

    /**
     * 注册物品插件
     * @param plugin 物品插件实例
     */
    static register(plugin: IItemPlugin) {
        if (this.m_plugins.has(plugin.type)) {
            console.warn(`插件类型${plugin.type}已注册`);
            return;
        }
        this.m_plugins.set(plugin.type, plugin);
    }

    /**
     * 获取物品插件实例
     * @param type 物品插件类型
     * @returns 物品插件实例或undefined
     */
    static get(type: string): IItemPlugin | undefined {
        return this.m_plugins.get(type);
    }

    /**
     * 获取所有注册的物品插件类型
     * @returns 物品插件类型数组
     */
    static listTypes(): string[] {
        return Array.from(this.m_plugins.keys());
    }
}
