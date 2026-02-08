import getEventEmiter from "../Libraries/EventEmitter";
import { CUSTOM_EVENT_NAME, LEVEL_RESULT_STATUS, ROLE_TAG_TYPE } from "../Common/Constant";
import { AUDIOS_ENUM } from "../Common/AudioConfig";
import AudioSystem from "../System/AudioSystem";
import RunningSystem from "../System/RunningSystem";
import ArchiveSystem from "../System/ArchiveSystem";
import { PauseController } from "../Common/Decorators";

const { ccclass, property } = cc._decorator;

@ccclass
export default class MapBaseController extends cc.Component {

    @property({ type: cc.Enum(AUDIOS_ENUM) })
    audioOnStart: number = 0;

    @property(cc.Integer)
    targetNum: number = 0;

    @property(cc.Integer)
    distance: number = 0;

    @property(cc.Integer)
    wind: number = 0;

    @property(cc.Integer)
    successDelay: number = 3;

    @property(cc.Integer)
    failDelay: number = 3;

    @property(cc.Integer)
    couldBeHit: number = 0;

    @property
    audioOnStartLoop: boolean = true;

    @property
    isPlaySound: boolean = false;


    protected _playTime: number = 0;
    protected _moveRate: number = 0;


    private _isOver: boolean = false;
    private _resultStatus: boolean = true;
    private _hitTargetNum: number = 0;
    private _achievementCompleted: boolean;


    public onLoad() {
        this._achievementCompleted = ArchiveSystem.getAchievementsInfo().includes(RunningSystem.getAchievementConfig().id);
        getEventEmiter().on(CUSTOM_EVENT_NAME.HIT_A_ROLE, this.__onHitARole, this);
        getEventEmiter().on(CUSTOM_EVENT_NAME.GAME_OVER, this.__gameOver, this);
        getEventEmiter().on(CUSTOM_EVENT_NAME.ACHIEVEMENT_COMPLETED, this.__onAchievementCompleted, this);
    }

    public start() {
        this.node.scale = RunningSystem.getAimScale();
        if (this.isPlaySound) {
            AudioSystem.play(AUDIOS_ENUM[this.audioOnStart], this.audioOnStartLoop);
        }
    }

    @PauseController
    public update(dt: number) {
        this._playTime += dt;
    }

    public onDisable() {
        if (this.isPlaySound) {
            AudioSystem.stop(AUDIOS_ENUM[this.audioOnStart]);
        }
    }


    public onScopeMoving(pre: cc.Vec2, cur: cc.Vec2): void {
        let moveRate: number = this._moveRate || this.node.scale;
        let rate: number = this.node.scale;
        let nx: number = this.node.x - (cur.x - pre.x) * moveRate;
        let ny: number = this.node.y - (cur.y - pre.y) * moveRate;

        if (nx > this.node.width / 2 * rate) {
            nx = this.node.width / 2 * rate;
        } else if (nx < -this.node.width / 2 * rate) {
            nx = -this.node.width / 2 * rate;
        }

        if (ny > this.node.height / 2 * rate) {
            ny = this.node.height / 2 * rate;
        } else if (ny < -this.node.height / 2 * rate) {
            ny = -this.node.height / 2 * rate;
        }

        this.node.setPosition(nx, ny);
    }


    private __onAchievementCompleted(): void {
        this._achievementCompleted = true;
        let levelInfo: number = ArchiveSystem.getLevelInfo(RunningSystem.getLevelSelected());
        if (levelInfo) {
            levelInfo |= LEVEL_RESULT_STATUS.ACHIEVEMENT_COMPLETED;
            ArchiveSystem.setLevelInfo(levelInfo);
        }
    }

    private __onHitARole(e: any): void {
        if (e.isTarget && e.aimStatus === ROLE_TAG_TYPE.TARGET) {
            if (this._resultStatus) {
                this._hitTargetNum += 1;
                if (this._hitTargetNum === this.targetNum) {
                    // 成功
                    this.__gameOver(true);
                }
            }
        } else {
            if (this._hitTargetNum === 0) {
                // 失败了
                RunningSystem.hitWrong();
                this.__gameOver(false);
            }
        }
    }


    private __gameOver(s: boolean): void {
        if (this._isOver) return;
        this._isOver = true;
        this._resultStatus = s;
        const timeLimit: boolean = s && this._playTime < RunningSystem.getMissionConfig().timeLimit;
        this.scheduleOnce(
            () => {
                getEventEmiter().emit(CUSTOM_EVENT_NAME.SHOW_FINAL_PAGE, s, timeLimit, this._achievementCompleted);
            }
            , s ? this.successDelay : this.failDelay
        );
    }
}
