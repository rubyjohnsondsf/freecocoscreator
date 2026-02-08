import { ANIMATION_NUMBER, ROLE_STATUS, ROLE_TYPE } from "../Common/Constant";
import RoleBase from "./RoleBase";

const { ccclass, property } = cc._decorator;

@ccclass
export default class RoleSniper extends RoleBase {
    /** 杀手standing循环动画名 */
    @property({ type: cc.Enum(ANIMATION_NUMBER) })
    standingAniName: ANIMATION_NUMBER = ANIMATION_NUMBER.defaultNull;

    /** 杀手shooting循环动画名 */
    @property({ type: cc.Enum(ANIMATION_NUMBER) })
    shootingAniName: ANIMATION_NUMBER = ANIMATION_NUMBER.defaultNull;

    /** dead动画 */
    @property({ type: cc.Enum(ANIMATION_NUMBER) })
    deadAniName: ANIMATION_NUMBER = ANIMATION_NUMBER.defaultNull;


    @property(cc.Integer)
    standingTimesMin: number = 3;

    @property(cc.Integer)
    standingTimesMax: number = 3;

    private _standingTimes: number = 3;

    private _loopTimes: number = 0;


    protected _roleType = ROLE_TYPE.ROLE_SNIPER;

    /** 状态切换时执行的方法 */
    protected _roleStatusChange: IRoleStatusChange = {
        '1': () => {
            this.roleLastStatus = ROLE_STATUS.IS_NORMAL;
            this.__alarmed();
        },
        '3': () => {
            this.roleLastStatus = ROLE_STATUS.IS_NORMAL;
            this.__dead();
        },
        '2': () => {
            this.roleLastStatus = ROLE_STATUS.IS_ALARMED;
            this.__dead();
        },
    }

    protected __init(): void {

    }

    protected __normal(): void {
        this._loopTimes = 0;
        this.__getStandingTimes();
        this.animationComp.once(cc.Animation.EventType.FINISHED, this.__afterOneStanding, this);
        this.animationComp.play(ANIMATION_NUMBER[this.standingAniName]);
    }

    protected __alarmed(): void {
        cc.log("杀手被惊吓，呆住");
    }

    protected __dead(): void {
        this.animationComp.targetOff(this);
        this.roleStatus = ROLE_STATUS.IS_DEAD;
        this.__onDead(false);
        this.__cleanColliders();
        this.animationComp.play(ANIMATION_NUMBER[this.deadAniName]);
    }

    private __getStandingTimes(): void {
        const min = this.standingTimesMin;
        const max = this.standingTimesMax;
        this._standingTimes = min + Math.floor(Math.random() * (max - min + 1));
    }

    private __afterOneStanding() {
        this._loopTimes += 1;
        if (this._loopTimes === this._standingTimes) {
            this.animationComp.once(cc.Animation.EventType.FINISHED, this.__normal, this);
            this.animationComp.play(ANIMATION_NUMBER[this.shootingAniName]);
        } else {
            this.animationComp.once(cc.Animation.EventType.FINISHED, this.__afterOneStanding, this);
            this.animationComp.play(ANIMATION_NUMBER[this.standingAniName]);
        }
    }
}
