import { SPECIAL_LEVLE_ITEM, CUSTOM_EVENT_NAME, LEVEL_RESULT_STATUS } from "../Common/Constant";
import getEventEmiter from "../Libraries/EventEmitter";
import Helper from "../Common/Helper";
import PlatformSystem from "../Platform/PlatformSystem";
import ArchiveSystem from "../System/ArchiveSystem";
import PageShowSystem from "../System/PageShowSystem";
import DataCollectSystem from "../System/DataCollectSystem";
import EffectController from "./EffectController";
import RunningSystem from "../System/RunningSystem";
import { CONTENT_LIST } from "../Common/ContentList";

const { ccclass, property } = cc._decorator;

@ccclass
export default class LevelItemController extends cc.Component {

    @property(cc.Node)
    normalBg: cc.Node = null;

    @property(cc.Node)
    lockBg: cc.Node = null;

    // @property(cc.Node)
    // comingSoonBg: cc.Node = null;

    // @property(cc.Node)
    // endlessUnlock: cc.Node = null;

    // @property(cc.Node)
    // endlessLock: cc.Node = null;

    @property(cc.Label)
    levelNum: cc.Label = null;

    @property([cc.Node])
    stars: cc.Node[] = [];

    private _levelIndex: number;
    private _levelID: number;
    public get levelID(): number {
        return this._levelID;
    }
    public set levelID(v: number) {
        this._levelID = v;
        this._levelIndex = RunningSystem.getChapterConfig(RunningSystem.getChapterSelected()).chapterLevels.indexOf(v);
        this.updateItemData();
    }

    private _oScale: number;
    private _scaling: boolean = false;
    private _scaleTween: cc.Tween;


    public onLoad() {
        this._oScale = this.node.scale;
        getEventEmiter().on(CUSTOM_EVENT_NAME.SHOW_LEVEL_GUIDANCE, () => {
            if (ArchiveSystem.getChapterUnlockInfo(1) === 0 && this.levelID === 1 && RunningSystem.getGuideStatus()) {
                PageShowSystem.showCommonGuidancePage({
                    position: this.node.convertToWorldSpaceAR(cc.v2(0, 0))
                    , scale: 0.6
                });
            }
        }, this);
    }


    public update(): void {
        switch (this.levelID) {
            case SPECIAL_LEVLE_ITEM.ENDLESS - 1: {
                const stars: number = ArchiveSystem.getEndlessStars();
                this.normalBg.active = false;
                this.lockBg.active = false;
                this.levelNum.node.active = false;
                // this.comingSoonBg.active = false;
                const si: number[] = ArchiveSystem.getSpecialLevelInfo();
                const unlock: boolean = si.includes(SPECIAL_LEVLE_ITEM.ENDLESS);
                // this.endlessUnlock.active = unlock;
                // this.endlessLock.active = !unlock;
                this.stars.forEach((v: cc.Node, i: number) => {
                    v.active = i < stars;
                });
                this.__stopScaling();
                break;
            }
        }
    }


    public init(l: number): void {
        this.levelID = l;
    }

    public hide(): void {
        this.node.active = false;
        this.__stopScaling();
    }


    public updateItemData() {
        this.node.active = true;
        this.stars.forEach((v: cc.Node) => {
            v.active = false;
        });
        this.__stopScaling();
        switch (this.levelID) {
            // case SPECIAL_LEVLE_ITEM.COMING_SOON: {
            //     this.normalBg.active = false;
            //     this.lockBg.active = false;
            //     // this.endlessLock.active = false;
            //     // this.endlessUnlock.active = false;
            //     this.levelNum.node.active = false;
            //     // this.comingSoonBg.active = true;
            //     break;
            // }
            // case SPECIAL_LEVLE_ITEM.ENDLESS: {
            //     const stars: number = ArchiveSystem.getEndlessStars();
            //     this.normalBg.active = false;
            //     this.lockBg.active = false;
            //     this.levelNum.node.active = false;
            //     this.comingSoonBg.active = false;
            //     const si: number[] = ArchiveSystem.getSpecialLevelInfo();
            //     const unlock: boolean = si.includes(SPECIAL_LEVLE_ITEM.ENDLESS);
            //     this.endlessUnlock.active = unlock;
            //     this.endlessLock.active = !unlock;
            //     this.stars.forEach((v: cc.Node, i: number) => {
            //         v.active = i < stars;
            //     });
            //     break;
            // }

            default: {
                // let normal: boolean = this.level <= ArchiveSystem.getCurrentLevel();
                let normal: boolean = this._levelIndex <= ArchiveSystem.getChapterUnlockInfo(RunningSystem.getChapterSelected());
                let stars: number = ArchiveSystem.getLevelInfo(this.levelID);
                // this.endlessLock.active = false;
                // this.endlessUnlock.active = false;
                // this.comingSoonBg.active = false;
                if (normal) {
                    this.lockBg.active = false;
                    this.normalBg.active = true;
                    this.levelNum.node.active = true;
                    this.levelNum.string = Helper.getContent(CONTENT_LIST.label.levelNum, { number: this._levelIndex + 1 });
                    if (Number.isFinite(stars)) {
                        const pass: number = Math.sign(stars & LEVEL_RESULT_STATUS.PASS);
                        const timeLimit: number = Math.sign(stars & LEVEL_RESULT_STATUS.TIME_LIMIT);
                        const achievementCompleted: number = Math.sign(stars & LEVEL_RESULT_STATUS.ACHIEVEMENT_COMPLETED);
                        for (let i = 0; i < pass + timeLimit + achievementCompleted; i++) {
                            this.stars[i].active = true;
                        }
                    } else {
                        this.__startScaling();
                    }
                } else {
                    this.lockBg.active = true;
                    this.normalBg.active = false;
                    this.levelNum.node.active = false;
                }
            }
        }
    }


    public onPlayButtonClicked(): void {
        // RunningSystem.setLevelSelected(this.level);
        getEventEmiter().emit(CUSTOM_EVENT_NAME.GAME_START, this.levelID, this.node.convertToWorldSpaceAR(cc.v2(0, 0)));
        DataCollectSystem.LevelSelectScene.levelSelect(this.levelID);
        this.__stopScaling();
    }


    public onLockButtonClicked(): void {
        PlatformSystem.showToast({
            title: Helper.getContent(CONTENT_LIST.title.notUnlock, { level: (this._levelIndex + 1).toString() })
        });
    }


    // public onComingSoonButtonClicked(): void {
    //     PlatformSystem.showToast({
    //         title: Helper.getContent(CONTENT_LIST.title.moreLevel)
    //     });
    // }


    // public onEndlessUnlockClicked(): void {
    //     getEventEmiter().emit(CUSTOM_EVENT_NAME.GAME_START, this.level, this.node.convertToWorldSpaceAR(cc.v2(0, 0)));
    //     DataCollectSystem.LevelSelectScene.levelSelect(this.level);
    // }


    // public onEndlessLockClicked(): void {
    //     PageShowSystem.showEndlessUnlockPage();
    // }


    private __startScaling(): void {
        if (this._scaling) return;
        this._scaling = true;
        if (!!this._scaleTween) {
            this._scaleTween.start();
        } else {
            this._scaleTween = EffectController.tweenScale(this.node);
        }
    }

    private __stopScaling(): void {
        if (!this._scaleTween) return;
        if (!this._scaling) return;
        this._scaling = false;
        this._scaleTween.stop();
        this.node.scale = this._oScale;
    }
}
