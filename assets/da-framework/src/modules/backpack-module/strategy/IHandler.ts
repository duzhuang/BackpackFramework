import { IItemData } from "../IItemData";

export interface IHandler {
    handle(itemData: IItemData): void;
}