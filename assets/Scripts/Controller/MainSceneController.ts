import { PREFAB_NAME, SCENES_NAME } from "../Common/Constant"
import AudioSystem from "../System/AudioSystem";
import ArchiveSystem from "../System/ArchiveSystem";
import RunningSystem from "../System/RunningSystem";
import MapLoaderSystem from "../System/MapLoaderSystem";
import GlobalSystem from "../System/GlobalSystem";
import PageShowSystem from "../System/PageShowSystem";
import PlatformSystem from "../Platform/PlatformSystem";
import DataCollectSystem from "../System/DataCollectSystem";
import Helper from "../Common/Helper";
import EffectController from "./EffectController";

const { ccclass, property } = cc._decorator;

@ccclass
export default class MainSceneController extends cc.Component {

    @property(cc.Button)
    startBtn: cc.Button = null;

    @property(cc.Node)
    optionPage: cc.Node = null;

    @property(cc.Label)
    loadingLabel: cc.Label = null;

    private _loadingDesc: string = null;
    private _currentPercent: number = 0;


    public async onLoad() {
        this.startBtn.node.active = false;
        if (!RunningSystem.getInitialzeStatus()) {
            cc.resources.preload(PREFAB_NAME.GuidanceMask);
            MapLoaderSystem.initialize();
            ArchiveSystem.initialize();
            RunningSystem.initialize();
            GlobalSystem.initialize();
            PlatformSystem.initialize();
            AudioSystem.initialize();
            this._loadingDesc = '加载中';

            cc.director.preloadScene(
                SCENES_NAME.LevelScene
                , (fn: number, tn: number) => {
                    const percent: number = fn / tn;
                    if (percent > this._currentPercent) {
                        this._currentPercent = percent;
                    } else {
                        if (this._currentPercent < 0.9) {
                            this._currentPercent += 0.0005;
                        }
                    }
                    this.loadingLabel.string = `${this._loadingDesc} ${Math.floor(this._currentPercent * 100).toString()}%`;
                }
                , () => {
                    PageShowSystem.initialize();
                    Helper.preloadScenes();
                    this.__initialize();
                }
            );
        } else {
            this.__initialize();
        }
    }

    public onEnable() {
        DataCollectSystem.MainScene.enter();
    }

    public start() {
        PlatformSystem.showBannerAd('left');
    }


    public onDisable() {
        PlatformSystem.hideBannerAd(true);
    }


    private __initialize() {
        this.startBtn.node.active = true;
        this.loadingLabel.node.active = false;
        EffectController.tweenScale(this.startBtn.node);
        PageShowSystem.showCommonGuidancePage({
            position: this.startBtn.node.convertToWorldSpaceAR(cc.v2(0, 0))
            , scale: 0.65
        });
    }


    public startGame(): void {
        cc.director.loadScene(SCENES_NAME.LevelScene);
        DataCollectSystem.MainScene.start();
    }


    public showOptionsDialog(): void {
        if (RunningSystem.getGuideStatus()) return;
        this.optionPage.active = true;
    }
}
