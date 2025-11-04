import { BackpackModule, IItemData } from "../da-framework/backpack-module/index";

const { ccclass, property } = cc._decorator;

@ccclass
export default class main extends cc.Component {


    @property({ type: cc.Label, tooltip: '' })
    lblHp: cc.Label = null;

    @property({ type: cc.Label, tooltip: '' })
    lblAttack: cc.Label = null;

    @property({ type: cc.Label, tooltip: '' })
    lblDefense: cc.Label = null;

    @property({ type: cc.Node, tooltip: '' })
    bagItemList: cc.Node[] = [];

    private m_defaultHp = 100;
    private m_defaultAttack = 30;
    private m_defaultDefense = 56;

    private m_itemList: IItemData[] = [
        {
            id: "1001",
            type: "heal",
            count: 11,
            icon: "icon/spr_red",
        },
        {
            id: "1002",
            type: "attack",
            count: 1,
            icon: "icon/spr_green",
        },
        {
            id: "1003",
            type: "defense",
            count: 7,
            icon: "icon/spr_blue",
        }
    ];

    protected onLoad(): void {
        this.lblHp.string = this.m_defaultHp.toString();
        this.lblAttack.string = this.m_defaultAttack.toString();
        this.lblDefense.string = this.m_defaultDefense.toString();

        cc.game.on("packbackItemCountUpdate", this.onItemCountUpdate, this);
    }

    onItemCountUpdate(itemId:string) {
        for (let idx = 0; idx < this.m_itemList.length; idx++) {
            const item = this.m_itemList[idx];
            if (item.id === itemId) {
                this.initBagItem(this.bagItemList[idx], item);
            }
        }
    }

    protected start(): void {
        this.initGame();
        this.initBagList();
    }



    private initBagList() {
        for (let idx = 0; idx < this.bagItemList.length; idx++) {
            const bagItem = this.bagItemList[idx];
            this.initBagItem(bagItem, this.m_itemList[idx]);
        }
    }

    private initBagItem(bagItem: cc.Node, itemData: any) {
        let sprIcon: cc.Sprite = bagItem.getChildByName("sprIcon").getComponent(cc.Sprite);
        let lblCount: cc.Label = bagItem.getChildByName("lblCount").getComponent(cc.Label);
        let btnUse: cc.Button = bagItem.getChildByName("btnUse").getComponent(cc.Button);    


        btnUse.node.targetOff(this);
        //按钮点击
        btnUse.node.on(cc.Node.EventType.TOUCH_END, () => {
            console.log("点击使用物品", itemData);
            const itemLogic = BackpackModule.instance.getItemLogic();
            itemLogic.useItem(itemData.id);
        }, this);

        // 加载图标
        cc.resources.load<cc.SpriteFrame>(itemData.icon, cc.SpriteFrame, (err, spriteFrame) => {
            if (err) {
                console.error(err);
                return;
            }
            sprIcon.spriteFrame = spriteFrame;
        });

        // 设置数量
        lblCount.string = "数量：" + itemData.count.toString();
    }

    initGame() {
        const itemMap: Map<string, IItemData> = new Map();
        for (const item of this.m_itemList) {
            itemMap.set(item.id, item);
        }

        // 初始化物品逻辑
        BackpackModule.instance.initItemLogic(itemMap);
    }
}
