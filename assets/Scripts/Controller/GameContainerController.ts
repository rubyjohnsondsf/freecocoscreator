import getEventEmiter from "../Libraries/EventEmitter";
import { CUSTOM_EVENT_NAME, SCENES_NAME, SPECIAL_LEVLE_ITEM, STATIC_CONFIG } from "../Common/Constant";
import TelescopeController from "./TelescopeController";
import MapBaseController from "../Maps/MapBaseController";
import RunningSystem from "../System/RunningSystem";
import AudioSystem from "../System/AudioSystem";
import { AUDIOS_PATH } from "../Common/AudioConfig";
import PlatformSystem from "../Platform/PlatformSystem";
import PageShowSystem from "../System/PageShowSystem";
import MissionResultController from "./MissionResultController";
import PlatformTT from "../Platform/PlatformTT";

const { ccclass, property } = cc._decorator;


@ccclass
export default class GameContainerController extends cc.Component {

    @property(cc.Prefab)
    telescope: cc.Prefab = null;

    @property(cc.Node)
    achievementBox: cc.Node = null;

    @property(cc.Node)
    backBtn: cc.Node = null;

    @property(cc.Label)
    achievementLabel: cc.Label = null;

    @property(cc.Label)
    coinNumLabel: cc.Label = null;


    /**当前地图实例 */
    private _currentMap: cc.Node;
    /**当前狙击镜实例 */
    private _currentTelescope: TelescopeController;


    public onLoad() {
        getEventEmiter().on(CUSTOM_EVENT_NAME.ACHIEVEMENT_COMPLETED, this.__onAchievementCompleted, this);
        getEventEmiter().on(CUSTOM_EVENT_NAME.SHOW_FINAL_PAGE, this.__showFinalPage, this);
    }

    public onEnable() {
        PlatformSystem.showCustomAd();
        if (RunningSystem.getLevelSelected() === SPECIAL_LEVLE_ITEM.ENDLESS - 1) {
            this.backBtn.active = true;
        }
    }

    public onDisable() {
        PlatformSystem.hideCustomAd();
    }

    public back(): void {
        cc.director.loadScene(SCENES_NAME.LevelScene);
    }

    public startGame(e: cc.Prefab): void {
        this.node.active = true;
        this._currentMap = cc.instantiate(e);
        this._currentTelescope = cc.instantiate(this.telescope).getComponent(TelescopeController);

        const mapBaseController: MapBaseController = this._currentMap.getComponent(MapBaseController);
        this._currentTelescope.init(mapBaseController);

        this.node.addChild(this._currentMap);
        this.node.addChild(this._currentTelescope.node);

        PlatformTT.gameRecorderStart();
    }


    private __onAchievementCompleted(): void {
        const achievementConfig: IAchievementConfig = RunningSystem.getAchievementConfig();
        this.achievementLabel.string = achievementConfig.desc;
        this.coinNumLabel.string = achievementConfig.coinReward.toString();
        cc.tween(this.achievementBox)
            .to(0.2, { y: this.achievementBox.y - this.achievementBox.height })
            .call(() => {
                AudioSystem.play(AUDIOS_PATH.achievement);
                if (RunningSystem.getGuideStatus()) {
                    PageShowSystem.showCommonGuidancePage2({
                        position: this.achievementBox.convertToWorldSpaceAR(cc.v2(0, 0))
                        , size: cc.size(this.achievementBox.width + 40, this.achievementBox.height + 60)
                    }, 2);
                }
            })
            .delay(3)
            .to(0.2, { y: this.achievementBox.y })
            .start();
    }

    private __showFinalPage(success: boolean, timeLimit: boolean, achievement: boolean) {
        cc.director.loadScene(
            SCENES_NAME.MissionResultScene,
            () => {
                PageShowSystem.getCurrentCanvas().getComponent(MissionResultController).showFinalPage(success, timeLimit, achievement);
            }
        );
    }
}
