import { PluginManager } from "../core/PluginManager";

/**
 * 动态加载插件
 * @param path 插件路径
 */
async function loadPlugin(path: string) {
    const module = await import(path);
    const plugin = new module.default();
    PluginManager.register(plugin);
}