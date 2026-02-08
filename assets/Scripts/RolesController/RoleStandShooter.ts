import { ANIMATION_NUMBER, ROLE_STATUS, ROLE_TYPE } from "../Common/Constant";
import RoleCommon from "./RoleCommon";

const { ccclass, property } = cc._decorator;

@ccclass
export default class RoleStandShooter extends RoleCommon {
    /** 射击动画 */
    @property({ type: cc.Enum(ANIMATION_NUMBER) })
    shootAniName: ANIMATION_NUMBER = ANIMATION_NUMBER.defaultNull;

    /** 掏枪延迟 */
    @property(cc.Integer)
    shootDelay: number = 2;


    protected _roleType = ROLE_TYPE.ROLE_STAND_SHOOTER;

    protected __normal(): void {
        if (this.normalAniName !== ANIMATION_NUMBER.defaultNull) {
            this.animationComp.play(ANIMATION_NUMBER[this.normalAniName]);
        }

        this.scheduleOnce(this.__shooting, this.shootDelay);
    }

    private __shooting(): void {
        if (this.roleStatus !== ROLE_STATUS.IS_NORMAL) return;
        this.animationComp.on(cc.Animation.EventType.FINISHED, this.__runaway, this);
        this.animationComp.play(ANIMATION_NUMBER[this.shootAniName]);
    }

    protected __runaway(): void {
        this.animationComp.play(ANIMATION_NUMBER[this.alarmedAniPreName]);
        this.animationComp.once(cc.Animation.EventType.FINISHED, () => {
            this.animationComp.play(ANIMATION_NUMBER[this.alarmedAniName], 3);
            this.normalMoving = true;
        }, this);
    }
}
