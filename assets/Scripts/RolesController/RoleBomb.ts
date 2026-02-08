import { ANIMATION_NUMBER, PREFAB_NAME, ROLE_STATUS, ROLE_TYPE } from "../Common/Constant";
import { PauseController } from "../Common/Decorators";
import RoleCommon from "./RoleCommon";
import RolePlot from "./RolePlot";

const { ccclass, property } = cc._decorator;

@ccclass
export default class RoleBomb extends RoleCommon {
    /** 节点1动画 */
    @property({ type: cc.Enum(ANIMATION_NUMBER) })
    plot1AniName: number = 0;

    /** 点1到点2的x距离（绝对值） */
    @property(cc.Integer)
    moveOffsetX: number = 0;

    /** 已经移动了的距离 */
    @property(cc.Integer)
    moveDistance: number = 0;


    protected _roleType = ROLE_TYPE.ROLE_BOMB;

    @PauseController
    lateUpdate(dt: number) {
        if (this.roleStatus === ROLE_STATUS.IS_NORMAL) {
            if (this.normalMoving) {
                this.moveDistance += this.normalSpeed;
                if (Math.abs(this.moveDistance) >= this.moveOffsetX) {
                    this.normalMoving = false;
                    this.__cleanColliders();
                    this.animationComp.play(ANIMATION_NUMBER[this.plot1AniName]);
                    this.animationComp.once(cc.Animation.EventType.FINISHED, () => {
                        cc.tween(this.node.getChildByName('man'))
                            .to(0.2, { opacity: 0 })
                            .start();
                    }, this);
                }
            }
        }
    }


    public boomSelf(): void {
        this.__boom();
    }
}
