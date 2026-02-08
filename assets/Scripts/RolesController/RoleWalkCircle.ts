import RoleCommon from "./RoleCommon";
import { ANIMATION_NUMBER, ROLE_STATUS, ROLE_TYPE } from "../Common/Constant";
import { PauseController } from "../Common/Decorators";

const { ccclass, property } = cc._decorator;


@ccclass
export default class RoleWalkCircle extends RoleCommon {

    /** 角色类型 */
    @property({ type: cc.Enum(ROLE_TYPE) })
    public roleType: number = ROLE_TYPE.ROLE_WALK_CIRCLE;

    /** 点1到点2的x距离（绝对值） */
    @property(cc.Integer)
    moveOffsetX: number = 0;

    /** 已经移动了的距离 */
    @property(cc.Integer)
    moveDistance: number = 0;


    protected _roleType = ROLE_TYPE.ROLE_WALK_CIRCLE;


    @PauseController
    lateUpdate(dt: number) {
        if (this.roleStatus === ROLE_STATUS.IS_NORMAL) {
            if (this.normalMoving) {
                this.moveDistance += this.normalSpeed;
                if (Math.abs(this.moveDistance) >= this.moveOffsetX) {
                    this.node.x -= this.moveDistance;
                    this.moveDistance = 0;
                }
            }
        }
    }


    protected __normal(): void {
        this.node.x += this.moveDistance;
        this.animationComp.play(ANIMATION_NUMBER[this.normalAniName]);
    }
}
