import { IItemPlugin } from "../core/IItemPlugin";
import { IItemData } from "../core/types";

export class EquipPlugin implements IItemPlugin {
    type = "equip";

    use(itemData: IItemData, config: any) {
        console.log(`使用${itemData.count}个${itemData.type}装备`);  
    }
}