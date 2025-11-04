import { IItemPlugin } from "../core/IItemPlugin";
import { IItemData } from "../core/types";

export class DefensePlugin implements IItemPlugin {
    type = "defense";

    use(itemData: IItemData, config: any) {
        console.log(`使用${config.type}增加${config.defenseAmount}点防御力`);
    }
}