import { IItemData } from "../IItemData";


export interface IHandler {
    execute(item: IItemData, config: any): void;
}

export interface IHandlerVoid {
    (item: IItemData, config: any): void;
}

export type HandlerType = (item: IItemData, config: any) => void;
