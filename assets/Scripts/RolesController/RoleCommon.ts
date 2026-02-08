import RoleBase from "./RoleBase";
import { ANIMATION_NUMBER, ROLE_STATUS, CUSTOM_EVENT_NAME, ROLE_TYPE } from "../Common/Constant";
import getEventEmiter from "../Libraries/EventEmitter";
import { PauseController } from "../Common/Decorators";

const { ccclass, property } = cc._decorator;


/**
 * 最普通角色模板
 * normal:单一动作循环播放
 * alarmed:过度动作->逃跑/趴下
 * dead:死亡动画 
 */
@ccclass
export default class RoleCommon extends RoleBase {

    /**normal状态下的移动速度，带正负，正表示右，负表示左*/
    @property(cc.Integer)
    normalSpeed: number = 0;

    /** alarmed状态下的移动速度，带正负，正表示右，负表示左 */
    @property(cc.Integer)
    alarmedSpeed: number = 0;

    /** 向左移动到这个位置就会失败 */
    @property(cc.Integer)
    failPosLeft: number = 0;

    /** 向右移动到这个位置就会失败 */
    @property(cc.Integer)
    failPosRight: number = 0;

    /** normal循环动画名 */
    @property({ type: cc.Enum(ANIMATION_NUMBER) })
    normalAniName: ANIMATION_NUMBER = ANIMATION_NUMBER.defaultNull;

    /** alarmed准备动画名 */
    @property({ type: cc.Enum(ANIMATION_NUMBER) })
    alarmedAniPreName: ANIMATION_NUMBER = ANIMATION_NUMBER.defaultNull;

    /** alarmed循环动画名 */
    @property({ type: cc.Enum(ANIMATION_NUMBER) })
    alarmedAniName: ANIMATION_NUMBER = ANIMATION_NUMBER.defaultNull;

    /** dead动画 */
    @property({ type: cc.Enum(ANIMATION_NUMBER) })
    deadAniName: ANIMATION_NUMBER = ANIMATION_NUMBER.defaultNull;

    /** 剧情死亡动画（没有则播放正常死亡动画） */
    @property({ type: cc.Enum(ANIMATION_NUMBER) })
    deadAutoAniName: ANIMATION_NUMBER = ANIMATION_NUMBER.defaultNull;

    /**是否有正常状态移动 */
    @property
    normalMoving: boolean = false;



    protected _roleType = ROLE_TYPE.ROLE_COMMON;

    /** 状态切换时执行的方法 */
    protected _roleStatusChange: IRoleStatusChange = {
        '1': () => {
            this.node.scaleX *= this.naScale ? -1 : 1;
            this.roleLastStatus = ROLE_STATUS.IS_NORMAL;
            this.__alarmed();
        },
        '3': () => {
            this.node.scaleX *= this.ndScale ? -1 : 1;
            this.roleLastStatus = ROLE_STATUS.IS_NORMAL;
            this.__dead();
        },
        '2': () => {
            this.node.scaleX *= this.adScale ? -1 : 1;
            this.roleLastStatus = ROLE_STATUS.IS_ALARMED;
            this.__dead();
        },
    }


    /**是否有惊动后移动 */
    private _alarmedMoving: boolean = false;


    @PauseController
    update(dt: number) {
        let realOffset: number;
        if (this.roleStatus === ROLE_STATUS.IS_NORMAL && this.normalMoving) {
            realOffset = this.normalSpeed;
        } else if (this.roleStatus === ROLE_STATUS.IS_ALARMED && this._alarmedMoving) {
            realOffset = this.alarmedSpeed;
        } else {
            return;
        }
        if (realOffset === 0) {
            return;
        }

        this.node.x += realOffset;
        if (
            (realOffset > 0 && this.node.x > this.failPosRight)
            || (realOffset < 0 && this.node.x < this.failPosLeft)
        ) {
            if (this.normalMoving && (this._roleType === ROLE_TYPE.ROLE_COMMON || this._roleType === ROLE_TYPE.ROLE_STAND_SHOOTER)) {
                this.animationComp.stop();
                this.normalMoving = false;
                if (this.isTarget) {
                    cc.log('normal 出去一个');
                    getEventEmiter().emit(CUSTOM_EVENT_NAME.GAME_OVER, 0);
                }
            } else if (this._alarmedMoving) {
                this.animationComp.stop();
                this._alarmedMoving = false;
                if (this.isTarget) {
                    cc.log('alarmed 出去一个');
                    getEventEmiter().emit(CUSTOM_EVENT_NAME.GAME_OVER, 0);
                }
            }
        }
    }


    protected __init(): void {
        // 配置一些初始化参数
        this.failPosLeft = this.failPosLeft || -this.node.parent.width / 2 - 100;
        this.failPosRight = this.failPosRight || this.node.parent.width / 2 + 100;
    }


    protected __normal(): void {
        if (this.normalAniName !== ANIMATION_NUMBER.defaultNull) {
            this.animationComp.play(ANIMATION_NUMBER[this.normalAniName]);
        }
    }


    protected __alarmed(): void {
        if (this.withReaction) {
            this.normalMoving = false;
            this.animationComp.play(ANIMATION_NUMBER[this.alarmedAniPreName]);
            this.animationComp.once(cc.Animation.EventType.FINISHED, () => {
                this.animationComp.play(ANIMATION_NUMBER[this.alarmedAniName], 3);
                this._alarmedMoving = true;
            }, this);
            this.roleStatus = ROLE_STATUS.IS_ALARMED;
        }
    }


    protected __dead(): void {
        const preStatus: ROLE_STATUS = this.roleStatus;
        this.roleStatus = ROLE_STATUS.IS_DEAD;
        const onGround: boolean = preStatus === ROLE_STATUS.IS_ALARMED && this.alarmedSpeed === 0;
        this.__onDead(!onGround);
        this._alarmedMoving = false;
        this.__cleanColliders();
        if (onGround) {
            this.animationComp.stop();
        } else {
            if (this.deadAutoAniName === ANIMATION_NUMBER.defaultNull || this._isHitByPlayer) {
                this.animationComp.play(ANIMATION_NUMBER[this.deadAniName]);
            } else {
                this.animationComp.play(ANIMATION_NUMBER[this.deadAutoAniName]);
            }
        }
    }
}