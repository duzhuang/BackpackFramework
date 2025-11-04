import { IItemPlugin } from "../core/IItemPlugin";
import { IItemData } from "../core/types";

export class HealPlugin implements IItemPlugin {

    type = "heal";

    use(itemData: IItemData, config: any) {
        console.log(`使用${itemData.count}个${itemData.type}回复${config.healAmount}点生命值`);        
    }

    validate(itemData: IItemData, config: any) {
        return itemData.type === this.type && config.healAmount > 0;
    }

    preview(itemData: IItemData, config: any) {
        return `回复${config.healAmount}点生命值`;
    }

}