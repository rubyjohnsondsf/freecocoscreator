import { STATIC_CONFIG } from "../Common/Constant";
import { CONTENT_LIST } from "../Common/ContentList";
import Helper from "../Common/Helper";
import PlatformSystem from "../Platform/PlatformSystem";
import ArchiveSystem from "../System/ArchiveSystem";
import DataCollectSystem from "../System/DataCollectSystem";
import PageShowSystem from "../System/PageShowSystem";
import FlyAniController from "./FlyAniController";

const { ccclass, property } = cc._decorator;

@ccclass
export default class EnergyShowController extends cc.Component {

    @property(cc.Prefab)
    tiliPrefab: cc.Prefab = null;

    @property(cc.Node)
    tiliIcon: cc.Node = null;

    @property(cc.Label)
    labelEnergyAmount: cc.Label = null;

    @property(cc.Label)
    labelTimer: cc.Label = null;

    public start() {
        FlyAniController.setLevelPageTili(this.tiliIcon.convertToWorldSpaceAR(cc.v2(0, 0)), this.tiliPrefab);
    }

    public getMoreEnergy(): void {
        if (ArchiveSystem.getLiveLeft() < STATIC_CONFIG.LIVE_FULL_AMOUNT) {
            // PlatformSystem.encapsulatedGetEnergy();
            PageShowSystem.showLackOfEnergy();
        } else {
            PlatformSystem.showToast({
                title: Helper.getContent(CONTENT_LIST.title.getEnergyFull)
            });
        }
        DataCollectSystem.LevelSelectScene.energyPlus();
    }

    public update() {
        this.__updateDynamicNode();
    }

    private __updateDynamicNode(): void {
        this.labelEnergyAmount.string = `${ArchiveSystem.getLiveLeft().toString()}/${STATIC_CONFIG.LIVE_FULL_AMOUNT.toString()}`;
        if (ArchiveSystem.getLiveLeft() < STATIC_CONFIG.LIVE_FULL_AMOUNT) {
            const timeOffset: number = Math.ceil((STATIC_CONFIG.LIVE_REFILL_TIME - Date.now() + ArchiveSystem.getLiveUpdateTime()) / 1000);
            this.labelTimer.string = Helper.timeFormat(timeOffset);
            this.labelTimer.node.active = true;
        } else {
            this.labelTimer.node.active = false;
        }
    }

}
