import { AIM_CONFIG } from "../Common/AimConfig";
import { SCENES_NAME, CUSTOM_EVENT_NAME, STATIC_CONFIG, SPECIAL_LEVLE_ITEM, REWARD_TYPE, PREFAB_NAME } from "../Common/Constant";
import getEventEmiter from "../Libraries/EventEmitter";
import RunningSystem from "../System/RunningSystem";
import GunShopController from "../Controller/GunShopController";
import ArchiveSystem from "./ArchiveSystem";
import GetEnergyCoinPageController from "../Controller/GetEnergyCoinPageController";
import FlyAniController from "../Controller/FlyAniController";
import GuidanceMaskController from "../Controller/GuidanceMaskController";
import GuidanceMask2Controller from "../Controller/GuidanceMask2Controller";

class PageShowSystem extends cc.Component {

    constructor() {
        super();
    }


    public initialize(): void {
        // 预加载一些动态预制体
        for (let k in PREFAB_NAME) {
            cc.resources.preload(PREFAB_NAME[k]);
        }

        getEventEmiter().on(CUSTOM_EVENT_NAME.GAME_START, this.startGame, this);
    }

    public getCurrentCanvas(): cc.Node {
        return cc.director.getScene().getChildByName('Canvas');
    }

    public startGame(level: number, pos: cc.Vec2): void {
        const lifeLeft: number = ArchiveSystem.getLiveLeft();
        let levelConfig: IMissionConfig;
        let aimNumber: number;
        let liveCost: number;
        switch (level) {
            case SPECIAL_LEVLE_ITEM.ENDLESS: {
                if (ArchiveSystem.getCoinAmount() < STATIC_CONFIG.COIN_COST_ONCE_ENDLESS) {
                    this.showLackOfCoin();
                    return;
                } else {
                    ArchiveSystem.setCoinAmount(ArchiveSystem.getCoinAmount() - STATIC_CONFIG.COIN_COST_ONCE_ENDLESS);
                }
                liveCost = STATIC_CONFIG.LIVE_COST_ONCE_ENDLESS;
                break;
            }
            default: {
                liveCost = STATIC_CONFIG.LIVE_COST_ONCE;
                break;
            }
        }
        if (lifeLeft >= liveCost) {
            if (lifeLeft === STATIC_CONFIG.LIVE_FULL_AMOUNT) {
                ArchiveSystem.setLiveUpdateTime();
            }
            ArchiveSystem.setLiveLeft(lifeLeft - liveCost);

            RunningSystem.setLevelSelected(level);
            levelConfig = RunningSystem.getMissionConfig();
            aimNumber = levelConfig.freeAim;
            if (aimNumber >= 0) {
                startMission.call(this);
            } else {
                aimNumber = ArchiveSystem.getAimNumber();
                const currentAimInfo: IAimConfig = AIM_CONFIG[aimNumber];
                if (+currentAimInfo.silence >= +levelConfig.silence && +currentAimInfo.distanceWind >= +levelConfig.distanceWind) {
                    startMission.call(this);
                } else {
                    this.showGunShop({
                        silence: levelConfig.silence
                        , distanceWind: levelConfig.distanceWind
                        , callBack: () => {
                            aimNumber = ArchiveSystem.getAimNumber();
                            startMission.call(this);
                        }
                    });
                }
            }
        } else {
            this.showLackOfEnergy();
        }

        function startMission(): void {
            this.getCurrentCanvas().pauseSystemEvents(true);
            FlyAniController.showTiliAni(
                liveCost
                , pos
                , () => {
                    RunningSystem.resetData({ levelSelected: level, aimNumber: aimNumber });
                    cc.director.loadScene(SCENES_NAME.MissionDescribeScene);
                }
            );
        };
    }


    public showGunShop({ silence = false, distanceWind = false, callBack = null }: { silence?: boolean; distanceWind?: boolean, callBack?: Function } = {}): void {
        cc.resources.load(PREFAB_NAME.GunShop, cc.Prefab, (err: Error, res: cc.Prefab) => {
            const page: cc.Node = cc.instantiate(res);
            const pageController: GunShopController = page.getComponent(GunShopController);
            this.getCurrentCanvas().addChild(page);
            pageController.setNeedTip(silence, distanceWind, callBack);
        });
    }


    // public showEndlessUnlockPage(): void {
    //     this.__showPage(PREFAB_NAME.EndlessUnlock);
    // }

    public async showCommonGuidancePage(param: IGuidanceMask) {
        if (RunningSystem.getGuideStatus()) {
            // 显示引导遮罩
            const page: cc.Node = await this.__showPage(PREFAB_NAME.GuidanceMask) as cc.Node;
            page.getComponent(GuidanceMaskController).init(param);
        }
    }

    public async showCommonGuidancePage2(param: IGuidanceMask2, n: number = 0, forcecShow: boolean = false) {
        if (RunningSystem.getGuideStatus() || forcecShow) {
            // 显示引导遮罩
            const page: cc.Node = await this.__showPage(PREFAB_NAME.GuidanceMask2) as cc.Node;
            page.getComponent(GuidanceMask2Controller).init(param, n);
        }
    }


    public async showLackOfEnergy() {
        const page: cc.Node = await this.__showPage(PREFAB_NAME.LackOfEnergyCoin) as cc.Node;
        page.getComponent(GetEnergyCoinPageController).rewardType = REWARD_TYPE.energy;
    }

    public async showLackOfCoin() {
        const page: cc.Node = await this.__showPage(PREFAB_NAME.LackOfEnergyCoin) as cc.Node;
        page.getComponent(GetEnergyCoinPageController).rewardType = REWARD_TYPE.coin;
    }


    private __showPage(pageName: string) {
        return new Promise((resolve: Function, reject: Function) => {
            cc.resources.load(pageName, cc.Prefab, (err: Error, res: cc.Prefab) => {
                const page: cc.Node = cc.instantiate(res);
                this.getCurrentCanvas().addChild(page);
                resolve(page);
            });
        });
    }
}

export default new PageShowSystem();
