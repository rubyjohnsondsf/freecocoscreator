import { AIM_CONFIG } from "../Common/AimConfig";
import PlatformSystem from "../Platform/PlatformSystem";
import ArchiveSystem from "../System/ArchiveSystem";
import DataCollectSystem from "../System/DataCollectSystem";
import PageShowSystem from "../System/PageShowSystem";

const { ccclass, property } = cc._decorator;

@ccclass
export default class NewGunItem extends cc.Component {

    @property(cc.Label)
    gunName: cc.Label = null;

    @property(cc.Label)
    gunDesc: cc.Label = null;

    @property(cc.Label)
    gunPrise: cc.Label = null;

    @property(cc.Sprite)
    gunIcon: cc.Sprite = null;

    @property([cc.Node])
    silenceMarks: cc.Node[] = [];

    @property([cc.Node])
    distanceWindMarks: cc.Node[] = [];

    @property([cc.SpriteFrame])
    gunSkins: cc.SpriteFrame[] = [];


    public setGunID(ids: number[]): void {
        // const id: number = ids[Math.floor(Math.random() * ids.length)];
        const id: number = ids.filter((v: number) => {
            return !ArchiveSystem.getAimReceived().includes(v);
        }).sort((a, b) => {
            return Math.random() < 0.5 ? 1 : -1;
        })[0];
        if (!id) {
            this.node.active = false;
            return;
        } else {
            PlatformSystem.hideBannerAd(true);
        }

        const itemInfo: IAimConfig = AIM_CONFIG.filter((v: IAimConfig) => {
            return v.id === id;
        })[0];

        this.gunName.string = itemInfo.name;
        this.gunDesc.string = itemInfo.desc;
        this.gunPrise.string = itemInfo.prise.toString();
        this.gunIcon.spriteFrame = this.gunSkins[itemInfo.id];
        this.gunIcon.node.scale *= itemInfo.scale;
        this.silenceMarks[+itemInfo.silence].active = true;
        this.distanceWindMarks[+itemInfo.distanceWind].active = true;
    }


    public goToGunShop(): void {
        PageShowSystem.showGunShop();
        DataCollectSystem.LevelFailPage.buy();
    }
}
