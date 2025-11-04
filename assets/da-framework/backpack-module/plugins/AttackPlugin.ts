import { IItemPlugin } from "../core/IItemPlugin";
import { IItemData } from "../core/types";

export class AttackPlugin implements IItemPlugin {
    type = "attack";

    use(itemData: IItemData, config: any) {
        console.log(`使用${config.type}增加${config.attackAmount}点攻击力`);
        // 发送请求使用
        // 服务器处理
        // 监听服务器返回
        // 处理服务器返回

        
    }
}