import { CONTENT_LIST } from "../Common/ContentList";
import Helper from "../Common/Helper";
import PlatformSystem from "../Platform/PlatformSystem";
import ArchiveSystem from "../System/ArchiveSystem";
import DataCollectSystem from "../System/DataCollectSystem";
import PageShowSystem from "../System/PageShowSystem";

const { ccclass, property } = cc._decorator;

@ccclass
export default class GunItemController extends cc.Component {
    @property(cc.Label)
    gunName: cc.Label = null;

    @property(cc.Label)
    gunDesc: cc.Label = null;

    @property(cc.Label)
    gunPrise: cc.Label = null;

    @property(cc.Node)
    buttonBuy: cc.Node = null;

    @property(cc.Node)
    buttonEquip: cc.Node = null;

    @property(cc.Node)
    equiped: cc.Node = null;

    @property(cc.Node)
    coinIcon: cc.Node = null;

    @property(cc.Node)
    mask: cc.Node = null;

    @property(cc.Sprite)
    gunIcon: cc.Sprite = null;

    @property([cc.Node])
    silenceMarks: cc.Node[] = [];

    @property([cc.Node])
    distanceWindMarks: cc.Node[] = [];

    @property([cc.SpriteFrame])
    gunSkins: cc.SpriteFrame[] = [];

    public itemInfo: IAimConfig;

    private _equipCallBack: Function;


    public onLoad() {
        this._updateItem();
    }


    public update(): void {
        this._updateItem();
    }


    private _updateItem(): void {
        const itemInfo = this.itemInfo;
        this.gunName.string = itemInfo.name;
        this.gunDesc.string = itemInfo.desc;
        this.gunPrise.string = itemInfo.prise.toString();
        this.gunIcon.spriteFrame = this.gunSkins[itemInfo.id];
        this.gunIcon.node.scale = itemInfo.scale;
        this.silenceMarks[+itemInfo.silence].active = true;
        this.distanceWindMarks[+itemInfo.distanceWind].active = true;

        const equiped: boolean = itemInfo.id === ArchiveSystem.getAimNumber();
        const received: boolean = ArchiveSystem.getAimReceived().includes(itemInfo.id);
        this.coinIcon.active = !received;
        this.gunPrise.node.active = !received;
        this.equiped.active = equiped;
        this.buttonBuy.active = !received;
        this.buttonEquip.active = received && !equiped;
    }


    public equip(): void {
        ArchiveSystem.setAimNumber(this.itemInfo.id);
        if (this._equipCallBack) {
            this._equipCallBack();
        }
        DataCollectSystem.GunShop.equip(this.itemInfo.id);
    }


    public buy(): void {
        const coinAmount: number = ArchiveSystem.getCoinAmount();
        if (coinAmount < this.itemInfo.prise) {
            PageShowSystem.showLackOfCoin();
        } else {
            ArchiveSystem.setCoinAmount(coinAmount - this.itemInfo.prise);
            ArchiveSystem.setAimReceived(this.itemInfo.id)
            PlatformSystem.showToast({
                title: Helper.getContent(CONTENT_LIST.title.getNewGun, { name: this.itemInfo.name }),
            });
        }
        DataCollectSystem.GunShop.buy(this.itemInfo.id);
    }

    public showMask(): void {
        this.mask.active = true;
    }

    public setEquipCallBack(callBack: Function): void {
        this._equipCallBack = callBack;
    }
}
