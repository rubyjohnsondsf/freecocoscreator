import { ANIMATION_NUMBER } from "../Common/Constant";
import RoleCommon from "./RoleCommon";

const { ccclass, property } = cc._decorator;

@ccclass
export default class WalkingKiller extends RoleCommon {
    /** 开枪动画名 */
    @property({ type: cc.Enum(ANIMATION_NUMBER) })
    shootAniName: ANIMATION_NUMBER = ANIMATION_NUMBER.defaultNull;

    @property(cc.Integer)
    moveDistance: number = 0;

    @property
    shootScale: boolean = false;

    private _stoped: boolean = false;
    private _startPosX: number;


    protected __init(): void {
        // 配置一些初始化参数
        this.failPosLeft = this.failPosLeft || -this.node.parent.width / 2 - 100;
        this.failPosRight = this.failPosRight || this.node.parent.width / 2 + 100;
        this._startPosX = this.node.x;
    }

    public lateUpdate() {
        if (this._stoped) return;
        if (this.node.x - this._startPosX >= this.moveDistance) {
            this.normalMoving = false;
            this._stoped = true;
            this.__shoot();
        }
    }

    private __shoot(): void {
        if (this.shootScale) this.node.scaleX *= -1;
        this.animationComp.play(ANIMATION_NUMBER[this.shootAniName]);
        this.animationComp.once(cc.Animation.EventType.FINISHED, () => {
            this.animationComp.play(ANIMATION_NUMBER[this.alarmedAniPreName]);
            this.animationComp.once(cc.Animation.EventType.FINISHED, () => {
                this.animationComp.play(ANIMATION_NUMBER[this.alarmedAniName], 3);
                this.normalMoving = true;
                this.normalSpeed = -5;
                this.ndScale = true;
                this.withReaction = false;
            }, this);
        }, this);
    }
}
