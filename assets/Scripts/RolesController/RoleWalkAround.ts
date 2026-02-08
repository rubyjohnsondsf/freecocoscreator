import RoleCommon from "./RoleCommon";
import { ANIMATION_NUMBER, CUSTOM_EVENT_NAME, ROLE_AROUND_STATUS, ROLE_STATUS, ROLE_TYPE } from "../Common/Constant";
import { PauseController } from "../Common/Decorators";
import getEventEmiter from "../Libraries/EventEmitter";

const { ccclass, property } = cc._decorator;

@ccclass
export default class RoleWalkAround extends RoleCommon {

    /** normal循环动画名 */
    @property({ type: cc.Enum(ANIMATION_NUMBER) })
    normalStayAniName: number = 0;

    /**第一个点的停留时长（左） */
    @property(cc.Integer)
    stayFullTime1: number = 0;

    /**第二个点的停留时长（右） */
    @property(cc.Integer)
    stayFullTime2: number = 0;

    /**点1到点2的x距离（绝对值） */
    @property(cc.Integer)
    moveOffsetX: number = 0;

    /** 运动事件 */
    @property(cc.String)
    eventOnMoveAndStop: string = '';

    /**alarmed状态是否随面朝向改变逃跑方向 */
    @property
    alarmedChangeDirection: boolean = true;


    protected _roleType = ROLE_TYPE.ROLE_WALK_AROUND;

    private _moveDistance: number = 0;

    private _stayTimeCount: number = 0;


    @PauseController
    lateUpdate(dt: number) {
        if (this.roleStatus === ROLE_STATUS.IS_NORMAL) {
            if (this.normalMoving) {
                this._moveDistance += this.normalSpeed;
                if (Math.abs(this._moveDistance) >= this.moveOffsetX) {
                    this.normalMoving = false;
                    this.animationComp.play(ANIMATION_NUMBER[this.normalStayAniName]);
                    this._stayTimeCount = 0;
                    if (!!this.eventOnMoveAndStop) {
                        if (this.normalSpeed > 0) {
                            // 停在右边
                            getEventEmiter().emit(CUSTOM_EVENT_NAME.ROLE_AROUND, ROLE_AROUND_STATUS.STOP_RIGHT, this.eventOnMoveAndStop);
                        } else if (this.normalSpeed < 0) {
                            // 停在左边
                            getEventEmiter().emit(CUSTOM_EVENT_NAME.ROLE_AROUND, ROLE_AROUND_STATUS.STOP_LEFT, this.eventOnMoveAndStop);
                        }
                    }
                }
            } else {
                this._stayTimeCount += dt;
                if (
                    // 在右边的点
                    (this.normalSpeed > 0 && this._stayTimeCount >= this.stayFullTime2)
                    // 在左边的点
                    || (this.normalSpeed < 0 && this._stayTimeCount >= this.stayFullTime1)
                ) {
                    if (!!this.eventOnMoveAndStop) {
                        if (this.normalSpeed > 0) {
                            // 从右边出发
                            getEventEmiter().emit(CUSTOM_EVENT_NAME.ROLE_AROUND, ROLE_AROUND_STATUS.START_RIGHT, this.eventOnMoveAndStop);
                        } else if (this.normalSpeed < 0) {
                            // 从左边出发
                            getEventEmiter().emit(CUSTOM_EVENT_NAME.ROLE_AROUND, ROLE_AROUND_STATUS.START_LEFT, this.eventOnMoveAndStop);
                        }
                    }
                    this.animationComp.play(ANIMATION_NUMBER[this.normalAniName]);
                    this._moveDistance = 0;
                    this.node.scaleX = -this.node.scaleX;
                    this.normalSpeed = -this.normalSpeed;
                    this.normalMoving = true;
                    if (this.alarmedChangeDirection) {
                        this.alarmedSpeed = -this.alarmedSpeed;
                    } else {
                        this.naScale = this.normalSpeed < 0;
                    }
                }
            }
        }
    }


    protected __normal(): void {
        if (!this.alarmedChangeDirection) {
            this.naScale = this.normalSpeed < 0;
        }
        this.animationComp.play(this.normalMoving ? ANIMATION_NUMBER[this.normalAniName] : ANIMATION_NUMBER[this.normalStayAniName]);
    }
}
