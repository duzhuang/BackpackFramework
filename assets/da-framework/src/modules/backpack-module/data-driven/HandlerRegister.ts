import { IItemData } from "../IItemData";
import { HandlerType, IHandler } from "./IHandler";

/**
 * 处理器注册类
 */
export class HandlerRegister {

    private static m_instance: HandlerRegister = null;
    /**
     * 获取单例实例
     */
    public static get instance(): HandlerRegister {
        if (this.m_instance === null) {
            this.m_instance = new HandlerRegister();
        }
        return this.m_instance;
    }

    private constructor() { }

    /**处理器映射表 */
    private m_handlers: Map<string, HandlerType> = new Map();

    public registerHandler(itemType: string, handler: HandlerType): void {
        if (!itemType) {
            console.error("itemType is empty");
            return;
        }

        if (!handler) {
            console.error("handler is empty");
            return;
        }

        if (this.m_handlers.has(itemType)) {
            console.error(`handler for itemType ${itemType} is already registered`);
            return;
        }

        this.m_handlers.set(itemType, handler);
    }

    /**
     * 获取物品类型的处理器
     * @param itemType 物品类型
     * @returns 处理器对象或null
     */
    public getHandler(itemType: string): HandlerType | null {
        return this.m_handlers.get(itemType) || null;
    }
}