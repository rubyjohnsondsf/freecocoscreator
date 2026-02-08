import Archive from "../Common/Archive";
import { ChapterConfig } from "../Common/ChapterConfig";
import { CUSTOM_EVENT_NAME } from "../Common/Constant";
import { CONTENT_LIST } from "../Common/ContentList";
import Helper from "../Common/Helper";
import getEventEmiter from "../Libraries/EventEmitter";
import PlatformSystem from "../Platform/PlatformSystem";
import ArchiveSystem from "../System/ArchiveSystem";
import PageShowSystem from "../System/PageShowSystem";
import RunningSystem from "../System/RunningSystem";
import EffectController from "./EffectController";
//电子邮件puhalskijsemen@gmail.com
//源码网站 开vpn全局模式打开 http://web3incubators.com/
//电报https://t.me/gamecode999
//网页客服 http://web3incubators.com/kefu.html
const { ccclass, property } = cc._decorator;

@ccclass
export default class ChapterItemController extends cc.Component {
    @property(cc.Node)
    nodeLock: cc.Node = null;

    @property(cc.Node)
    lockArea: cc.Node = null;

    @property(cc.Label)
    labelChapterNum: cc.Label = null;

    @property(cc.Label)
    labelChapterName: cc.Label = null;

    @property(cc.Label)
    labelChapterProcess: cc.Label = null;

    @property([cc.Sprite])
    spriteStars: cc.Sprite[] = [];

    private _chapterIndex: number;
    private _isUnlock: boolean = false;


    private _oScale: number;
    private _scaling: boolean = false;
    private _scaleTween: cc.Tween;


    private _chapterID: number;
    private _chapterConfig: IChapterConfig;
    public get chapterConfig(): IChapterConfig {
        return this._chapterConfig;
    }
    public set chapterConfig(v: IChapterConfig) {
        this._chapterConfig = v;
        this._chapterID = v.id
        this._isUnlock = v.id in ArchiveSystem.getChapterUnlockInfo();
        this._chapterIndex = ChapterConfig.indexOf(v);
        this.__updateItem();
    }


    public onLoad() {
        this._oScale = this.node.scale;
    }


    public start() {
        if (ArchiveSystem.getChapterUnlockInfo(1) === 0 && this._chapterID === 1 && RunningSystem.getGuideStatus()) {
            PageShowSystem.showCommonGuidancePage({
                position: this.node.convertToWorldSpaceAR(cc.v2(0, 0))
                , scale: 0.6
            });
        }
    }


    public onChapterClick(): void {
        if (this._isUnlock) {
            RunningSystem.setChapterSelected(this._chapterID);
            getEventEmiter().emit(CUSTOM_EVENT_NAME.CHAPTER_SELECTED, this.node.convertToWorldSpaceAR(cc.v2(0, 0)));
        } else {
            PlatformSystem.showToast({
                title: Helper.getContent(CONTENT_LIST.title.chapterIsLock, { chapter: ChapterConfig[this._chapterIndex - 1].chapterName }),
            });
        }
    }


    public init(config: IChapterConfig): void {
        this.chapterConfig = config;
    }

    public hide(): void {
        this.__stopScaling();
        this.node.active = false;
    }


    private __updateItem(): void {
        const chapterConfig = this._chapterConfig;
        this.labelChapterNum.string = Helper.getContent(CONTENT_LIST.label.chapterNum, { number: chapterConfig.chapterNum });
        this.labelChapterName.string = Helper.getContent(CONTENT_LIST.label.chapterName, { name: chapterConfig.chapterName });
        const c: number = ArchiveSystem.getChapterUnlockInfo(this._chapterID);
        const t: number = this._chapterConfig.chapterLevels.length;
        if (c === t) {
            this.labelChapterProcess.node.color = cc.Color.GREEN;
            this.labelChapterProcess.string = Helper.getContent(CONTENT_LIST.label.chapterComplete);
        } else {
            this.labelChapterProcess.node.color = cc.Color.WHITE;
            this.labelChapterProcess.string = Helper.getContent(
                CONTENT_LIST.label.chapterProcess
                , {
                    complete: ArchiveSystem.getChapterUnlockInfo(this._chapterID)
                    , total: this._chapterConfig.chapterLevels.length
                }
            );
        }

        // 是否解锁
        if (!this._isUnlock) {
            const lastChapter: IChapterConfig = ChapterConfig[this._chapterIndex - 1];
            const lastUnlockInfo: number = ArchiveSystem.getChapterUnlockInfo(lastChapter.id);
            if (lastUnlockInfo >= lastChapter.chapterLevels.length) {
                this._isUnlock = true;
            }
        }
        this.nodeLock.active = !this._isUnlock;
        this.lockArea.active = this._isUnlock;
        if (this._isUnlock && (
            !(this._chapterID in ArchiveSystem.getChapterUnlockInfo())
            || (ArchiveSystem.getChapterUnlockInfo(this._chapterID) < ChapterConfig[this._chapterIndex].chapterLevels.length)
        )) {
            this.__startScaling();
        } else {
            this.__stopScaling();
        }
        // 星级
        let difficulty: number = chapterConfig.chapterDifficulty;
        this.spriteStars.forEach((v: cc.Sprite) => {
            let fillRange: number = 0;
            if (difficulty > 1) {
                fillRange = 1;
            } else if (difficulty < 0) {
                fillRange = 0;
            } else {
                fillRange = difficulty
            }
            v.fillRange = fillRange;
            difficulty -= 1;
        });
    }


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