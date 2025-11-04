import { IItemData } from "../IItemData";

/**
 * 背包类
 */
export class BackpackUI {
    private m_list: IItemData[] = [];

    /**
     * 添加物品
     * @param item 物品数据
     */
    public addItem(item: IItemData): void {
        this.m_list.push(item);
    }

    /**
     * 获取物品
     * @param id 物品ID
     * @returns 物品数据或undefined
     */
    public getItem(id: string): IItemData | undefined {
        return this.m_list.find(item => item.id === id);
    }

    /**
     * 获取物品列表
     * @returns 物品数据列表
     */
    public getList(): IItemData[] {
        return this.m_list;
    }

    /**
     * 移除物品
     * @param id 物品ID
     */
    public removeItem(id: string): void {
        this.m_list = this.m_list.filter(item => item.id !== id);
    }

    /**
     * 清空物品列表
     */
    public clear(): void {
        this.m_list = [];
    }


    /**
     * 渲染物品列表
     */
    public render(): void {
        // 渲染物品列表的逻辑
    }

    /**
     * 点击物品
     * @param id 物品ID
     */
    public onClickItem(id: number): void {
        // 处理点击物品的逻辑
        // 触发使用物品事件
        cc.game.emit("useBackpackItem", id);
    }
}