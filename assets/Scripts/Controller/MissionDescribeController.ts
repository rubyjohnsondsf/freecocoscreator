import getEventEmiter from "../Libraries/EventEmitter";
import { CUSTOM_EVENT_NAME, MAP_BUNDLES_LIST, SCENES_NAME } from "../Common/Constant";
import RunningSystem from "../System/RunningSystem";
import ArchiveSystem from "../System/ArchiveSystem";
import PlatformSystem from "../Platform/PlatformSystem";
import MapLoaderSystem from "../System/MapLoaderSystem";
import DataCollectSystem from "../System/DataCollectSystem";
import Helper from "../Common/Helper";
import AudioSystem from "../System/AudioSystem";
import { AUDIOS_PATH } from "../Common/AudioConfig";
import PageShowSystem from "../System/PageShowSystem";
import GameContainerController from "./GameContainerController";
import EffectController from "./EffectController";

const { ccclass, property } = cc._decorator;

const mapPreString: string = `MapLevel_`;


@ccclass
export default class MissionDescribeController extends cc.Component {

    @property(cc.Node)
    missionStartBtn: cc.Node = null;

    @property(cc.Node)
    achievementStar: cc.Node = null;

    @property(cc.Node)
    achievementNode: cc.Node = null;

    @property(cc.Node)
    timeLimitNode: cc.Node = null;

    @property(cc.Node)
    maskNode: cc.Node = null;

    @property(cc.Node)
    targetNode: cc.Node = null;

    @property(cc.Node)
    infoNode: cc.Node = null;

    @property(cc.Node)
    aimNode: cc.Node = null;

    @property(cc.ProgressBar)
    mapLoadProgressBar: cc.ProgressBar = null;

    @property(cc.Label)
    missionName: cc.Label = null;

    @property(cc.Label)
    targetTitle: cc.Label = null;

    @property(cc.Label)
    targetLabel: cc.Label = null;

    @property(cc.Label)
    infoTitle: cc.Label = null;

    @property(cc.Label)
    infoLabel: cc.Label = null;

    @property(cc.Label)
    aimTitle: cc.Label = null;

    @property(cc.Label)
    aimLabel: cc.Label = null;

    @property(cc.Label)
    coinNumLabel: cc.Label = null;

    @property(cc.Label)
    achievementLabel: cc.Label = null;

    @property(cc.Label)
    timeLimitLabel: cc.Label = null;


    private _mapPrefab: cc.Prefab;

    private _level: number;

    private _mapBundleKey: string;

    public onLoad() {
        getEventEmiter().on(CUSTOM_EVENT_NAME.MISSION_START_GUIDANCE, () => {
            PageShowSystem.showCommonGuidancePage({
                position: this.missionStartBtn.convertToWorldSpaceAR(cc.v2(0, 0))
                , scale: 0.65
            });
        }, this);
        getEventEmiter().on(CUSTOM_EVENT_NAME.SHOW_GUIDANCE_2, this.showGuidance2, this);
        getEventEmiter().on(CUSTOM_EVENT_NAME.SHOW_GUIDANCE_5, this.showGuidance5, this);
        this.missionStartBtn.active = false;
        this.init();
        this.__loadMap();
    }

    public start() {
        AudioSystem.stopMusic();
        PlatformSystem.showBannerAd('left');
        DataCollectSystem.MissionDescribePage.enter();
    }

    public onDisable() {
        PlatformSystem.hideBannerAd(true);
    }

    public async init() {
        const missionInfo: IMissionConfig = RunningSystem.getMissionConfig();
        const achievementInfo: IAchievementConfig = RunningSystem.getAchievementConfig();
        this.missionName.string = missionInfo.missionName;
        // this.targetLabel.string = missionInfo.missionTarget;
        // this.infoLabel.string = missionInfo.missionInfo;
        // this.aimLabel.string = missionInfo.missionAim;

        this.targetTitle.string = '';
        this.targetLabel.string = '';
        this.infoTitle.string = '';
        this.infoLabel.string = '';
        this.aimTitle.string = '';
        this.aimLabel.string = '';

        if (achievementInfo) {
            this.coinNumLabel.string = achievementInfo.coinReward.toString();
            this.achievementLabel.string = achievementInfo.desc;
            this.achievementStar.active = ArchiveSystem.getAchievementsInfo().includes(achievementInfo.id);
        } else {
            this.achievementNode.active = false;
        }

        if (missionInfo.timeLimit === 0) {
            this.timeLimitNode.active = false;
        } else {
            this.timeLimitLabel.string = `${missionInfo.timeLimit.toString()}秒`
        }

        const t: number = RunningSystem.getLevelSelected() === 1 ? undefined : 0.01;
        AudioSystem.play(AUDIOS_PATH.keyBoardSound, true);
        await Helper.labelVerbatim(this.targetTitle, '目标', t);
        await Helper.labelVerbatim(this.targetLabel, missionInfo.missionTarget, t);
        await Helper.labelVerbatim(this.infoTitle, '情报', t);
        await Helper.labelVerbatim(this.infoLabel, missionInfo.missionInfo, t);
        await Helper.labelVerbatim(this.aimTitle, '目的', t);
        await Helper.labelVerbatim(this.aimLabel, missionInfo.missionAim);
        AudioSystem.stop(AUDIOS_PATH.keyBoardSound);

        const delay: number = 0.5, duration: number = 0.4;
        cc.tween(this.targetNode)
            .delay(delay)
            .to(duration, { x: 0, y: 0, scale: 1 }, { easing: 'sineIn' })
            .start();
        cc.tween(this.infoNode)
            .delay(delay + duration / 2)
            .to(duration, { x: 0, y: 0, scale: 1 }, { easing: 'sineIn' })
            .start();
        cc.tween(this.aimNode)
            .delay(delay + duration)
            .to(duration, { x: 0, y: 0, scale: 1 }, { easing: 'sineIn' })
            .start();
        cc.tween(this.maskNode)
            .delay(delay)
            .to(duration * 2, { opacity: 0 })
            .call(() => {
                this.maskNode.active = false;
                PageShowSystem.showCommonGuidancePage2({
                    position: this.aimLabel.node.convertToWorldSpaceAR(cc.v2(194, 4))
                    , size: cc.size(432, 120)
                });
                EffectController.tweenScale(this.missionStartBtn);
            })
            .start();
    }

    public showGuidance2(): void {
        PageShowSystem.showCommonGuidancePage2({
            position: this.achievementLabel.node.convertToWorldSpaceAR(cc.v2(140, 4))
            , size: cc.size(432, 120)
        }, 1);
    }

    public showGuidance5(): void {
        PageShowSystem.showCommonGuidancePage2({
            position: this.timeLimitLabel.node.convertToWorldSpaceAR(cc.v2(100, 4))
            , size: cc.size(432, 70)
        }, 4);
    }

    public missionStart(): void {
        DataCollectSystem.MissionDescribePage.start();
        const p: cc.Prefab = this._mapPrefab;
        cc.director.loadScene(
            SCENES_NAME.GameScene
            , () => {
                PageShowSystem.getCurrentCanvas().getComponent(GameContainerController).startGame(p);
            }
        );
    }

    private _checkLoaded(): void {
        this.__waitLoadMap(this._level, this._mapBundleKey)
    }

    private __loadMap(): void {
        this._level = RunningSystem.getLevelSelected();
        for (let k in MAP_BUNDLES_LIST) {
            if (MAP_BUNDLES_LIST[k].includes(this._level)) {
                this._mapBundleKey = k;
                break;
            }
        }
        this.schedule(this._checkLoaded, 0.05);
    }

    private async __waitLoadMap(level: number, mapBundleKey: string) {
        if (MapLoaderSystem.mapBundleStatus[mapBundleKey]) {
            this.unschedule(this._checkLoaded);
            const loadPromise = new Promise((resolve: Function, reject: Function) => {
                cc.assetManager.getBundle(mapBundleKey).load(
                    `${mapPreString}${level.toString()}`
                    , cc.Prefab
                    , (fn: number, tn: number) => {
                        this.mapLoadProgressBar.progress = fn / tn;
                    },
                    (err: Error, res: cc.Prefab) => {
                        if (err) {
                            reject(err);
                        } else {
                            resolve(res);
                        }
                    }
                );
            });
            this._mapPrefab = await loadPromise as cc.Prefab;
            this.mapLoadProgressBar.node.active = false;
            this.missionStartBtn.active = true;
        } else {
            if (this.mapLoadProgressBar.progress < 0.8) this.mapLoadProgressBar.progress += 0.003;
        }
    }
}
