import { CUSTOM_EVENT_NAME, REWARD_TYPE } from "../Common/Constant";
import Helper from "../Common/Helper";
import getEventEmiter from "../Libraries/EventEmitter";
import PlatformSystem from "../Platform/PlatformSystem";
import { WX_CONFIG } from "../Platform/wxConfig";
import DataCollectSystem from "../System/DataCollectSystem";
import RunningSystem from "../System/RunningSystem";

const { ccclass, property } = cc._decorator;

@ccclass
export default class GetEnergyCoinPageController extends cc.Component {
    @property([cc.Node])
    activeNodes: cc.Node[] = [];

    @property(cc.Label)
    energyAmountLabel: cc.Label = null;

    @property(cc.Label)
    coinAmountLabel: cc.Label = null;


    /** 0-体力  1-金币 */
    private _rewardType: number = REWARD_TYPE.energy;
    public get rewardType(): number {
        return this._rewardType;
    }
    public set rewardType(v: number) {
        this._rewardType = v;
        this.activeNodes[v].active = true;
        switch (this._rewardType) {
            case REWARD_TYPE.energy: {
                DataCollectSystem.LackOfEnergyDialog.enter();
                break;
            }

            case REWARD_TYPE.coin: {
                DataCollectSystem.LackOfCoinDialog.enter();
                break;
            }
        }
    }


    public onLoad() {
        getEventEmiter().on(CUSTOM_EVENT_NAME.SHARE_SUCCESS_ENERGY, this.onClose, this);
        getEventEmiter().on(CUSTOM_EVENT_NAME.VIDEO_SUCCESS_ENERGY, this.onClose, this);
        getEventEmiter().on(CUSTOM_EVENT_NAME.SHARE_SUCCESS_COIN, this.onClose, this);
        getEventEmiter().on(CUSTOM_EVENT_NAME.VIDEO_SUCCESS_COIN, this.onClose, this);
        getEventEmiter().on(CUSTOM_EVENT_NAME.VIDEO_SUCCESS_ENERGYFULL, this.onClose, this);
        this.energyAmountLabel.string = `+${WX_CONFIG.REWARD_AMOUNT.getEnergy.toString()}`;
        this.coinAmountLabel.string = `+${WX_CONFIG.REWARD_AMOUNT.getCoin.toString()}`;
    }

    public start() {
        PlatformSystem.showBannerAd();
    }

    public onDisable() {
        PlatformSystem.hideBannerAd(true);
    }

    public closePage(e?: cc.Event.EventTouch): void {
        this.node.destroy();
        if (e) {
            switch (this._rewardType) {
                case REWARD_TYPE.energy: {
                    DataCollectSystem.LackOfEnergyDialog.onClose();
                    break;
                }

                case REWARD_TYPE.coin: {
                    DataCollectSystem.LackOfCoinDialog.onClose();
                    break;
                }
            }
        }
    }


    public onClose(): void {
        switch (this.rewardType) {
            case REWARD_TYPE.energy: {
                RunningSystem.setGetEnergyTime(RunningSystem.getGetEnergyTime() + 1);
                break;
            }
            case REWARD_TYPE.coin: {
                RunningSystem.setGetCoinTime(RunningSystem.getGetCoinTime() + 1);
                break;
            }
        }
        this.closePage();
    }

    public onGetReward(): void {
        switch (this.rewardType) {
            case REWARD_TYPE.energy: {
                PlatformSystem.encapsulatedGetEnergy();
                break;
            }
            case REWARD_TYPE.coin: {
                PlatformSystem.encapsulatedGetCoin();
                break;
            }
        }
        switch (this._rewardType) {
            case REWARD_TYPE.energy: {
                DataCollectSystem.LackOfEnergyDialog.onShowVideo();
                break;
            }

            case REWARD_TYPE.coin: {
                DataCollectSystem.LackOfCoinDialog.onShowVideo();
                break;
            }
        }
    }
}
