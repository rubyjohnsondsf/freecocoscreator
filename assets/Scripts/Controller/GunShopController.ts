import { AIM_CONFIG } from "../Common/AimConfig";
import GunItemController from "./GunItemController";
import ScenePublicController from "./ScenePublicController";
import Helper from "../Common/Helper";
import PlatformSystem from "../Platform/PlatformSystem";
import ArchiveSystem from "../System/ArchiveSystem";
import DataCollectSystem from "../System/DataCollectSystem";
import { CONTENT_LIST } from "../Common/ContentList";
import PageShowSystem from "../System/PageShowSystem";

const { ccclass, property } = cc._decorator;

@ccclass
export default class GunShopController extends cc.Component {
    @property(cc.Prefab)
    prefabGunItem: cc.Prefab = null;

    @property(cc.ScrollView)
    scrollViewGun: cc.ScrollView = null;

    @property(cc.Layout)
    layoutItemContainer: cc.Layout = null;

    @property(cc.Label)
    labelCoinAmount: cc.Label = null;


    @property(cc.Node)
    nodeSilenceNeed: cc.Node = null;

    @property(cc.Node)
    nodeDistanceNeed: cc.Node = null;

    @property(cc.Node)
    nodeBothNeed: cc.Node = null;

    private _positiveOpen: boolean = false;
    private _gunItemControllers: GunItemController[] = [];
    private _slided: boolean = false;


    public onLoad(): void {
        this.__updateDynamicNode();
        this.__setList();
    }

    public onEnable() {
        DataCollectSystem.GunShop.enter();
    }

    public update() {
        this.__updateDynamicNode();
    }

    private __setList(): void {
        AIM_CONFIG.forEach((v: IAimConfig) => {
            const item: cc.Node = cc.instantiate(this.prefabGunItem);
            const itemController: GunItemController = item.getComponent(GunItemController);
            this._gunItemControllers.push(itemController);
            itemController.itemInfo = v;
            this.layoutItemContainer.node.addChild(item);
        });

        this.layoutItemContainer.updateLayout();
    }


    private __updateDynamicNode(): void {
        this.labelCoinAmount.string = ArchiveSystem.getCoinAmount().toString();
    }


    public back(): void {
        this.node.getComponent(ScenePublicController).closeEffect();
        DataCollectSystem.GunShop.back();
    }

    public getMoreCoins(): void {
        // PlatformSystem.encapsulatedGetCoinPlus();
        // DataCollectSystem.GunShop.coinPlus();
        PageShowSystem.showLackOfCoin();
    }


    public setNeedTip(silence: boolean, distanceWind: boolean, callBack: Function): void {
        this._positiveOpen = true;
        if (silence && distanceWind) {
            this.nodeBothNeed.active = true;
            PlatformSystem.showToast({
                title: Helper.getContent(CONTENT_LIST.title.bothNeed)
            });
        } else if (silence) {
            this.nodeSilenceNeed.active = true;
            PlatformSystem.showToast({
                title: Helper.getContent(CONTENT_LIST.title.silenceNeed)
            });
        } else if (distanceWind) {
            this.nodeDistanceNeed.active = true;
            PlatformSystem.showToast({
                title: Helper.getContent(CONTENT_LIST.title.distanceWindNeed)
            });
        }
        this._gunItemControllers.forEach((v: GunItemController) => {
            if (+v.itemInfo.silence < +silence || +v.itemInfo.distanceWind < +distanceWind) {
                v.showMask();
            } else {
                v.setEquipCallBack(callBack);
                if (!this._slided) {
                    this._slided = true;
                    this.scrollViewGun.scrollToOffset(cc.v2(0, -v.node.y - v.node.height / 2), 0.5);
                }
            }
        });
    }
}
