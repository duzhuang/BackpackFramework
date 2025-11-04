import { IItemData } from "../IItemData";
import { IHandler } from "./IHandler";

export class WeaponHandler implements IHandler {
    handle(itemData: IItemData): void {
        console.log("逻辑层：使用武器，攻击力 +10");
        itemData.count--;
    }
}