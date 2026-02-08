import MapBaseController from "../Maps/MapBaseController";
import { CUSTOM_EVENT_NAME, SPECIAL_LEVLE_ITEM } from "../Common/Constant";
import getEventEmiter from "../Libraries/EventEmitter";
import { AUDIOS_PATH } from "../Common/AudioConfig";
import Helper from "../Common/Helper";
import AudioSystem from "../System/AudioSystem";
import RunningSystem from "../System/RunningSystem";
import PlatformSystem from "../Platform/PlatformSystem";
import PageShowSystem from "../System/PageShowSystem";
import { CONTENT_LIST } from "../Common/ContentList";
import ArchiveSystem from "../System/ArchiveSystem";
import EffectController from "./EffectController";

const { ccclass, property } = cc._decorator;

@ccclass
export default class TelescopeController extends cc.Component {

    @property(cc.Node)
    colliderNode: cc.Node = null;

    @property(cc.Node)
    guidance: cc.Node = null;

    @property(cc.Node)
    aim: cc.Node = null;

    @property(cc.Node)
    autoLines: cc.Node = null;

    @property(cc.Node)
    fireButton: cc.Node = null;

    @property(cc.Node)
    scopeButton: cc.Node = null;

    @property(cc.Node)
    bleedNode: cc.Node = null;

    @property(cc.Node)
    aimTip: cc.Node = null;

    @property(cc.Label)
    killNum: cc.Label = null;

    @property(cc.Label)
    distanceLabel: cc.Label = null;

    @property(cc.Label)
    windLabel: cc.Label = null;

    @property(cc.Sprite)
    telescope: cc.Sprite = null;

    @property([cc.SpriteFrame])
    telescopes: cc.SpriteFrame[] = [];


    // 是否在装弹
    private _isReloading: boolean = false;
    // 地图的基础控制脚本
    private _mapBaseController: MapBaseController;
    // 枪支信息
    private _aimInfo: IAimConfig;

    // 无尽模式里死亡
    private _isDead: boolean = false;
    // 是否停止响应滑动事件
    private _stopMove: boolean = false;
    // 被击中次数
    private _hitTimes: number = 0;


    public onLoad() {
        getEventEmiter().on(CUSTOM_EVENT_NAME.PLAYER_ON_HIT, this.__onHit, this);
        getEventEmiter().on(CUSTOM_EVENT_NAME.ON_AIMED, this.__onAimed, this);

        this.fireButton.on(cc.Node.EventType.TOUCH_START, this.__onFireTouchStart, this);
        this.fireButton.on(cc.Node.EventType.TOUCH_END, this.__onFireTouchEnd, this);
        this.fireButton.on(cc.Node.EventType.TOUCH_CANCEL, this.__onFireTouchCancel, this);

        this.node.on(cc.Node.EventType.TOUCH_MOVE, this.__onTouchMove, this);
        this.node.setPosition(0, 0);
        this.__startCount();
        switch (RunningSystem.getLevelSelected()) {
            case SPECIAL_LEVLE_ITEM.ENDLESS - 1: {
                this.killNum.node.active = true;
                this.__updateKillNum(0);
                getEventEmiter().on(CUSTOM_EVENT_NAME.UPDATE_KILLNUM, (n: number) => {
                    this.__updateKillNum(n);
                }, this);
                break;
            }

            default: {
                this.killNum.node.active = false;
                break;
            }
        }
        if (RunningSystem.getLevelSelected() === 1) {
            this.guidance.active = true;
            let t = cc.tween().to(1, { opacity: 180 }).to(1, { opacity: 255 });
            cc.tween(this.guidance).then(t).repeatForever().start();
        } else {
            this.guidance.active = false;
        }
        this._aimInfo = RunningSystem.getAimConfig();
        this.telescope.spriteFrame = this.telescopes[this._aimInfo.id];
        this.autoLines.active = !this._aimInfo.reload;
        switch (RunningSystem.getLevelSelected()) {
            case SPECIAL_LEVLE_ITEM.ENDLESS - 1: {
                this.onScopeButtonClick();
                break;
            }
            default: {
                this.scopeButton.active = false;
                break;
            }
        }
        if (RunningSystem.getGuideStatus()) this.fireButton.active = false;
    }


    public update() {
        this.__updateAimPos();
    }


    public init(mc: MapBaseController): void {
        this._mapBaseController = mc;
        const { distance, wind } = this._mapBaseController;
        if (distance !== 0 && wind === 0) {
            if (ArchiveSystem.getDistanceGuidance()) {
                this.aimTip.active = true;
            }
        } else if (distance === 0 && wind !== 0) {
            if (ArchiveSystem.getWindGuidance()) {
                this.aimTip.active = true;
            }
        }
        EffectController.tweenScale(this.aimTip, 2.5);
    }


    private __updateAimPos(): void {
        const { distance, wind } = this._mapBaseController;
        this.distanceLabel.string = Helper.getContent(CONTENT_LIST.label.distance, { distance: distance.toString() });
        this.windLabel.string = Helper.getContent(CONTENT_LIST.label.wind, { wind: wind.toString() });
        if (!this.distanceLabel.node.parent.active) {
            this.distanceLabel.node.parent.active = distance !== 0;
        }
        if (!this.windLabel.node.parent.active) {
            this.windLabel.node.parent.active = wind !== 0;
        }
        this.colliderNode.y = -122 / 1500 * distance;
        this.colliderNode.x = 267 / 40 * wind;
    }


    private __onTouchMove(e: cc.Event.EventTouch): void {
        if (this._isDead) return;
        if (this._stopMove) return;
        let pl: cc.Vec2 = e.getPreviousLocation();
        let cl: cc.Vec2 = e.getLocation();
        this._mapBaseController.onScopeMoving(pl, cl);
    }


    private __startCount(): void {
        // 开始倒计时
    }

    private __onFireTouchStart(): void {
        if (!RunningSystem.getAimConfig().reload) {
            this.__fire();
            this.schedule(this.__fire, 0.16);
        }
    }


    private __onFireTouchEnd(): void {
        if (RunningSystem.getAimConfig().reload) {
            this.shotAndReload();
        } else {
            this.unschedule(this.__fire);
        }
    }


    private __onFireTouchCancel(): void {
        if (!RunningSystem.getAimConfig().reload) {
            this.unschedule(this.__fire);
        }
    }


    private __fire(): void {
        this.shotAndReload();
    }


    private __onHit(): void {
        if (this._isDead) return;
        this._hitTimes += 1;
        if (this._hitTimes === this._mapBaseController.couldBeHit) {
            this._isDead = true;
            this.bleedNode.active = true;
            this.bleedNode.getComponent(cc.Animation).play();
            getEventEmiter().emit(CUSTOM_EVENT_NAME.GAME_OVER, 0);
        }
    }


    private __updateKillNum(n: number): void {
        this.killNum.string = Helper.getContent(CONTENT_LIST.label.killNum, { num: n });
    }

    private __onAimed(): void {
        if (this.guidance.active) this.guidance.active = false;
        this.fireButton.active = true;
        this._stopMove = true;
        PageShowSystem.showCommonGuidancePage({
            position: this.fireButton.convertToWorldSpaceAR(cc.v2(0, 0))
            , scale: 0.6
        });
    }


    public onScopeButtonClick(): void {
        getEventEmiter().emit(CUSTOM_EVENT_NAME.SCOPE_BUTTON_CLICK);
        this.fireButton.active = !this.fireButton.active;
        this.aim.active = !this.aim.active;
    }


    public shotAndReload(): void {
        if (this._isDead) return;
        if (this._aimInfo.reload) {
            // 单发狙击
            if (this._isReloading) return;
            // if (this.guidance.active) this.guidance.active = false;
            getEventEmiter().emit(CUSTOM_EVENT_NAME.TAKE_A_SHOT);
            AudioSystem.play(this._aimInfo.silence ? AUDIOS_PATH.silenced_sniper : AUDIOS_PATH.tiro_9_menor);
            PlatformSystem.vibrateShort();
            this._isReloading = true;
            cc.tween(this.aim)
                .to(0.2, { scale: 1.18 }, { easing: cc.easing.quadOut })
                .to(0.2, { scale: 1 })
                .delay(0.1)
                .call(() => {
                    AudioSystem.play(AUDIOS_PATH.loading_10_2);
                })
                .to(0.25, { angle: 30 })
                .to(0.25, { angle: 0 })
                .call(() => {
                    this._isReloading = false;
                    cc.log('换弹完成');
                })
                .start();
        } else {
            // 自动步枪
            getEventEmiter().emit(CUSTOM_EVENT_NAME.TAKE_A_SHOT);
            AudioSystem.play(this._aimInfo.silence ? AUDIOS_PATH.silenced_sniper : AUDIOS_PATH.tiro_9_menor);
            PlatformSystem.vibrateShort();
            cc.tween(this.aim)
                .to(0.07, { scale: 1.12 }, { easing: cc.easing.quadOut })
                .call(() => {
                    AudioSystem.play(AUDIOS_PATH.loading_10_2);
                })
                .to(0.07, { scale: 1 })
                .start();
        }
    }
}