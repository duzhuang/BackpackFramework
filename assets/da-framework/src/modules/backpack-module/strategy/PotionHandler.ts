import { IItemData } from "../IItemData";
import { IHandler } from "./IHandler";

export class PotionHandler implements IHandler {
    handle(itemData: IItemData): void {        
        console.log("逻辑层：使用药水，回血 +100");
        itemData.count--;
    }
}