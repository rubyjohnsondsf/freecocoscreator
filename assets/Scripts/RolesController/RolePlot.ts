import { ROLE_TYPE, ROLE_STATUS, ANIMATION_NUMBER } from "../Common/Constant";
import RoleCommon from "./RoleCommon";
import { PauseController } from "../Common/Decorators";

const { ccclass, property } = cc._decorator;

@ccclass
export default class RolePlot extends RoleCommon {
    /** 节点1动画 */
    @property({ type: cc.Enum(ANIMATION_NUMBER) })
    plot1AniName: number = 0;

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
                    this.normalMoving = false;
                    this.animationComp.play(ANIMATION_NUMBER[this.plot1AniName]);
                }
            }
        }
    }
}
