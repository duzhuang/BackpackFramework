import { IItemPlugin } from "../core/IItemPlugin";
import { IItemData } from "../core/types";

export class HealPlugin implements IItemPlugin {

    type = "heal";

    use(itemData: IItemData, config: any) {
        // 具体使用的逻辑，这里只是简单的控制台输出
        console.log(`使用${itemData.count}个${config.type}回复${config.value}点生命值`);        
    }

    validate(itemData: IItemData, config: any) {
        return config.type === this.type;
    }

    preview(itemData: IItemData, config: any) {
        return `回复${config.healAmount}点生命值`;
    }

}