import { SCENES_NAME, MAP_BUNDLES_LIST, SPECIAL_LEVLE_ITEM, CUSTOM_EVENT_NAME } from "../Common/Constant";
import LevelItemController from "./LevelItemController";
import PageShowSystem from "../System/PageShowSystem";
import ArchiveSystem from "../System/ArchiveSystem";
import PlatformSystem from "../Platform/PlatformSystem";
import DataCollectSystem from "../System/DataCollectSystem";
import getEventEmiter from "../Libraries/EventEmitter";
import RunningSystem from "../System/RunningSystem";
import AudioSystem from "../System/AudioSystem";
import ListController from "./ListController";
import { ChapterConfig } from "../Common/ChapterConfig";
import ChapterItemController from "./ChapterItemController";

const { ccclass, property } = cc._decorator;
enum PAGE {
    chapter,
    level,
}

@ccclass
export default class LevelSelectController extends cc.Component {
    @property(ListController)
    levelList: ListController = null;

    @property(ListController)
    chapterList: ListController = null;

    @property(cc.Node)
    gunShopBtn: cc.Node = null;


    private _currentPage: number = PAGE.chapter;
    private _levelListScale: number;
    private _levelListPosition: cc.Vec2;
    private _isSwitching: boolean = false;

    public onLoad() {
        this._levelListScale = this.levelList.node.scale;
        this._levelListPosition = this.levelList.node.getPosition();
        getEventEmiter().on(CUSTOM_EVENT_NAME.CHAPTER_SELECTED, this.__toLevel, this);
    }

    public start() {
        AudioSystem.playMusic();
        this.__setChapterList();
        // if (ArchiveSystem.getChapterUnlockInfo(1) > 0 && RunningSystem.getGuideStatus()) {
        //     this.__buyGunGuidance();
        // }
    }


    public onEnable() {
        PlatformSystem.showCustomAd();
        // PlatformSystem.showInterstitialAd();
        DataCollectSystem.LevelSelectScene.enter();
    }

    public onDisable() {
        PlatformSystem.hideCustomAd();
    }


    private __setChapterList(): void {
        this.chapterList.setData(ChapterConfig, ChapterItemController);
    }


    // private __buyGunGuidance(): void {
    //     PageShowSystem.showCommonGuidancePage2({
    //         position: this.gunShopBtn.convertToWorldSpaceAR(cc.v2(0, 0))
    //         , size: cc.size(this.gunShopBtn.width + 30, this.gunShopBtn.height + 20)
    //     }, 3);
    //     RunningSystem.setGuideStatus(false);
    // }


    private __toChapter(): void {
        if (this._isSwitching) return;
        this._isSwitching = true;
        this._currentPage = PAGE.chapter;
        const t: number = 0.15;
        const ln: cc.Node = this.levelList.node;
        ln.pauseSystemEvents(true);
        cc.tween(ln)
            .to(t, { opacity: 0 })
            .call(() => {
                ln.active = false;
                ln.opacity = 255;
            })
            .start();

        const cn: cc.Node = this.chapterList.node;
        cn.pauseSystemEvents(true);
        cn.opacity = 0;
        cn.active = true;
        cc.tween(cn)
            .to(t, { opacity: 255, })
            .call(() => {
                cn.resumeSystemEvents(true);
                this._isSwitching = false;
            })
            .start();
    }

    private __toLevel(pos: cc.Vec2): void {
        if (this._isSwitching) return;
        this._isSwitching = true;
        this._currentPage = PAGE.level;
        this.levelList.resetData(
            RunningSystem.getChapterConfig(RunningSystem.getChapterSelected()).chapterLevels
            , LevelItemController
        );
        const t: number = 0.15;
        const ln: cc.Node = this.levelList.node;
        ln.setPosition(ln.parent.convertToNodeSpaceAR(pos));
        ln.scale = 0;
        ln.active = true;
        ln.pauseSystemEvents(true);
        cc.tween(ln)
            .to(t, { scale: this._levelListScale, x: this._levelListPosition.x, y: this._levelListPosition.y })
            .call(() => {
                ln.resumeSystemEvents(true)
            })
            .start();

        const cn: cc.Node = this.chapterList.node;
        cn.pauseSystemEvents(true);
        cc.tween(cn)
            .to(t, { opacity: 0, })
            .call(() => {
                cn.active = false;
                cn.opacity = 255;
                this._isSwitching = false;
                getEventEmiter().emit(CUSTOM_EVENT_NAME.SHOW_LEVEL_GUIDANCE);
            })
            .start();
    }

    public back(): void {
        switch (this._currentPage) {
            case PAGE.chapter: {
                cc.director.loadScene(SCENES_NAME.MainScene);
                DataCollectSystem.LevelSelectScene.back();
                break;
            }

            case PAGE.level: {
                this.__toChapter();
                break;
            }
        }
    }


    public showGunShop(): void {
        PageShowSystem.showGunShop();
        getEventEmiter().emit(CUSTOM_EVENT_NAME.GUNSHOP_GUIDANCE_CLICK);
        DataCollectSystem.LevelSelectScene.gunShop();
    }
}
