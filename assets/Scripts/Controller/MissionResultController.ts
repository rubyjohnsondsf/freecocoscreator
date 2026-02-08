import getEventEmiter from "../Libraries/EventEmitter";
import { CUSTOM_EVENT_NAME, SCENES_NAME, LEVEL_RESULT_STATUS, MAP_BUNDLES_LIST } from "../Common/Constant";
import { HIT_WRONG_DESC } from "../Common/LevelConfig";
import { AUDIOS_PATH } from "../Common/AudioConfig";
import Helper from "../Common/Helper";
import AudioSystem from "../System/AudioSystem";
import RunningSystem from "../System/RunningSystem";
import PlatformSystem from "../Platform/PlatformSystem";
import ArchiveSystem from "../System/ArchiveSystem";
import DataCollectSystem from "../System/DataCollectSystem";
import PageShowSystem from "../System/PageShowSystem";
import NewGunItem from "./NewGunItem";
import Archive from "../Common/Archive";
import { CONTENT_LIST } from "../Common/ContentList";
import EffectController from "./EffectController";
import PlatformTT from "../Platform/PlatformTT";

const { ccclass, property } = cc._decorator;

const DESC_COLOR: cc.Color[] = [cc.color(56, 153, 189), cc.color(255, 186, 0)];

@ccclass
export default class MissionResultController extends cc.Component {
    @property(NewGunItem)
    newGunItem: NewGunItem = null;

    @property(cc.Sprite)
    topPic: cc.Sprite = null;

    @property(cc.Sprite)
    bottomPic: cc.Sprite = null;

    @property(cc.Sprite)
    resultTitle: cc.Sprite = null;

    @property(cc.Label)
    resultDesc: cc.Label = null;

    @property(cc.Label)
    resultTip: cc.Label = null;

    @property(cc.Label)
    timeLimitDesc: cc.Label = null;

    @property(cc.Label)
    achievementDesc: cc.Label = null;

    @property(cc.Node)
    nextBtn: cc.Node = null;

    @property(cc.Node)
    retrySuccessBtn: cc.Node = null;

    @property(cc.Node)
    backBtn: cc.Node = null;

    @property(cc.Node)
    retryFailBtn: cc.Node = null;

    @property(cc.Node)
    blackCover: cc.Node = null;

    @property(cc.Node)
    starTimeLimit: cc.Node = null;

    @property(cc.Node)
    starAchievement: cc.Node = null;

    /** 0 保存失败   1 保存成功 */
    @property([cc.SpriteFrame])
    topPics: cc.SpriteFrame[] = [];

    /** 0 保存失败   1 保存成功 */
    @property([cc.SpriteFrame])
    bottomPics: cc.SpriteFrame[] = [];

    /** 0 保存失败   1 保存成功 */
    @property([cc.SpriteFrame])
    resultTitles: cc.SpriteFrame[] = [];


    private _achievementGot: boolean = false;
    private _result: boolean = false;


    public onLoad() {
        this._achievementGot = ArchiveSystem.getAchievementsInfo().includes(RunningSystem.getMissionConfig().id);
        PlatformTT.gameRecorderStop();
    }


    public onEnable() {
        PlatformSystem.showCustomAd();
        PlatformSystem.showBannerAd();
        EffectController.tweenScale(this.nextBtn);
        EffectController.tweenScale(this.retryFailBtn);
        if (Math.random() < 0.5) PlatformSystem.showInterstitialAd();
    }


    public onDisable() {
        PlatformSystem.hideCustomAd();
        PlatformSystem.hideBannerAd(true);
    }


    public showFinalPage(result: boolean = false, timeLimit: boolean = false, achievement: boolean = false): void {
        // if (RunningSystem.getGuideStatus()) {
        //     this.scheduleOnce(() => {
        //         PageShowSystem.showCommonGuidancePage({
        //             position: this.backBtn.convertToWorldSpaceAR(cc.v2(0, 0))
        //             , scale: 0.5
        //         });
        //     }, 1)
        // }

        if (RunningSystem.getGuideStatus()) {
            RunningSystem.setGuideStatus(false);
        }

        this._result = result;
        const missionInfo: IMissionConfig = RunningSystem.getMissionConfig();
        if (this._achievementGot) {
            this.starAchievement.color = cc.Color.WHITE;
        } else if (achievement) {
            this.starAchievement.color = cc.Color.WHITE;
            cc.tween(this.starAchievement)
                .delay(0.5)
                .to(0.3, { scale: this.starAchievement.scale * 2 })
                .to(0.3, { scale: this.starAchievement.scale })
                .start();
        }
        if (ArchiveSystem.getLevelInfo(RunningSystem.getLevelSelected()) & LEVEL_RESULT_STATUS.TIME_LIMIT) {
            this.starTimeLimit.color = cc.Color.WHITE;
        } else if (timeLimit) {
            this.starTimeLimit.color = cc.Color.WHITE;
            cc.tween(this.starTimeLimit)
                .delay(0.5)
                .to(0.3, { scale: this.starTimeLimit.scale * 2 })
                .to(0.3, { scale: this.starTimeLimit.scale })
                .start();
        }
        const resultNumber: number = +result;
        if (result) {
            // 过关0100  满足时间0010  完成成就0001
            ArchiveSystem.setLevelInfo(
                (result ? LEVEL_RESULT_STATUS.PASS : 0)
                | (timeLimit ? LEVEL_RESULT_STATUS.TIME_LIMIT : 0)
                | (achievement ? LEVEL_RESULT_STATUS.ACHIEVEMENT_COMPLETED : 0)
            );
            AudioSystem.play(AUDIOS_PATH.mission_accom_alto);
            ArchiveSystem.setChapterUnlockInfo(RunningSystem.getLevelIndex() + 1);
        } else {
            AudioSystem.play(AUDIOS_PATH.mission_fail_alto);
        }
        this.topPic.spriteFrame = this.topPics[resultNumber];
        this.bottomPic.spriteFrame = this.bottomPics[resultNumber];
        this.resultTitle.spriteFrame = this.resultTitles[resultNumber];
        this.nextBtn.active = result;
        this.retrySuccessBtn.active = result;
        this.retryFailBtn.active = !result;

        this.resultDesc.node.color = DESC_COLOR[resultNumber];
        this.resultDesc.string = RunningSystem.getHitWrong() ? HIT_WRONG_DESC : missionInfo.missionResultDesc[resultNumber];
        this.resultTip.string = missionInfo.missionResultTip[resultNumber];
        (this.resultTip as any)._forceUpdateRenderData(true);

        this.timeLimitDesc.string = Helper.getContent(CONTENT_LIST.label.timeLimit, { time: missionInfo.timeLimit.toString() });
        this.achievementDesc.string = RunningSystem.getAchievementConfig().desc;

        this.blackCover.active = true;
        this.node.active = true;
        cc.tween(this.blackCover).to(0.5, { opacity: 0 }).start();

        const ll: number = ArchiveSystem.getLiveLeft();
        if (this._result) {
            DataCollectSystem.LevelSuccessPage.enter();
            this.newGunItem.node.active = false;
        } else {
            DataCollectSystem.LevelFailPage.enter();
            this.newGunItem.node.active = true;
            this.newGunItem.setGunID([4]);
        }

        // 首次失败引导看提示
        if (!result && ArchiveSystem.getFailGuidance()) {
            ArchiveSystem.setFailGuidance(false);
            const size: cc.Size = this.resultTip.node.getContentSize();
            const position: cc.Vec2 = this.resultTip.node.convertToWorldSpaceAR(cc.v2(0, 0));
            const realPos: cc.Vec2 = cc.v2(position.x - size.width / 2, position.y);
            PageShowSystem.showCommonGuidancePage2(
                {
                    position: realPos
                    , size: size
                }
                , 5
                , true
            );
        }
    }


    public retry(e: cc.Event.EventTouch): void {
        // if (RunningSystem.getGuideStatus()) return;
        getEventEmiter().emit(CUSTOM_EVENT_NAME.GAME_START, RunningSystem.getLevelSelected(), e.target.convertToWorldSpaceAR(cc.v2(0, 0)));
        if (this._result) {
            DataCollectSystem.LevelSuccessPage.retry();
        } else {
            DataCollectSystem.LevelFailPage.retry();
        }
    }


    public next(e: cc.Event.EventTouch): void {
        // if (RunningSystem.getGuideStatus()) return;
        const nextLevelNum: number = RunningSystem.getNextLevel();
        if (Number.isFinite(nextLevelNum)) {
            getEventEmiter().emit(CUSTOM_EVENT_NAME.GAME_START, nextLevelNum, e.target.convertToWorldSpaceAR(cc.v2(0, 0)));
        } else {
            cc.director.loadScene(SCENES_NAME.LevelScene);
        }
        DataCollectSystem.LevelSuccessPage.next();
    }


    public back(): void {
        cc.director.loadScene(SCENES_NAME.LevelScene);
        if (this._result) {
            DataCollectSystem.LevelSuccessPage.back();
        } else {
            DataCollectSystem.LevelFailPage.back();
        }
    }

    public shareVideo(): void {
        PlatformTT.shareVideo();
    }
}
