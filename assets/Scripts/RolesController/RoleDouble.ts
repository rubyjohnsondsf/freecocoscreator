import RoleBase from "./RoleBase";
import { ROLE_STATUS, ROLE_TYPE, ANIMATION_NUMBER, ROLE_INNER_EVENT_NAME, CUSTOM_EVENT_NAME, ROLE_TAG_TYPE } from "../Common/Constant";
import getEventEmiter from "../Libraries/EventEmitter";

const { ccclass, property } = cc._decorator;


/**
 * 最普通角色模板
 * normal:单一动作循环播放
 * alarmed:过度动作->逃跑/趴下
 * dead:死亡动画 
 */
@ccclass
export default class RoleDouble extends RoleBase {

    /** normal动画名 */
    @property({ type: cc.Enum(ANIMATION_NUMBER) })
    normalAniName: ANIMATION_NUMBER = ANIMATION_NUMBER.defaultNull;

    /** 目标射杀人质动画名 */
    @property({ type: cc.Enum(ANIMATION_NUMBER) })
    killingAniName: ANIMATION_NUMBER = ANIMATION_NUMBER.defaultNull;

    /** 目标被射杀动画 */
    @property({ type: cc.Enum(ANIMATION_NUMBER) })
    targetDieAniName: ANIMATION_NUMBER = ANIMATION_NUMBER.defaultNull;

    /** 人质被射杀动画 */
    @property({ type: cc.Enum(ANIMATION_NUMBER) })
    hostageDieAniName: ANIMATION_NUMBER = ANIMATION_NUMBER.defaultNull;

    /** 目标和人质被射杀动画 */
    @property({ type: cc.Enum(ANIMATION_NUMBER) })
    targetHostageDieAniName: ANIMATION_NUMBER = ANIMATION_NUMBER.defaultNull;


    protected _roleType = ROLE_TYPE.ROLE_DOUBLE;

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
        // 配置一些初始化参数
        this.node.on(ROLE_INNER_EVENT_NAME.KILLED_SELF, this.__targetKilling, this);
        getEventEmiter().off(CUSTOM_EVENT_NAME.HIT_A_ROLE, this.__onHitARole, this);
    }


    protected __normal(): void {
        this.animationComp.play(ANIMATION_NUMBER[this.normalAniName]);
    }


    protected __alarmed(): void {
        if (this.withReaction) {
            this.__cleanColliders();
            this.animationComp.play(ANIMATION_NUMBER[this.killingAniName]);
            this.roleStatus = ROLE_STATUS.IS_ALARMED;
        }
    }


    protected __dead(): void {
        this.__onDead();
        switch (this.aimStatus) {
            case ROLE_TAG_TYPE.TARGET: {
                this.animationComp.play(ANIMATION_NUMBER[this.targetDieAniName]);
                getEventEmiter().emit(CUSTOM_EVENT_NAME.GAME_OVER, 1);
                break;
            }

            case ROLE_TAG_TYPE.HOSTAGE: {
                this.animationComp.play(ANIMATION_NUMBER[this.hostageDieAniName]);
                getEventEmiter().emit(CUSTOM_EVENT_NAME.GAME_OVER, 0);
                break;
            }

            case ROLE_TAG_TYPE.TARGET | ROLE_TAG_TYPE.HOSTAGE: {
                this.animationComp.play(ANIMATION_NUMBER[this.targetHostageDieAniName]);
                getEventEmiter().emit(CUSTOM_EVENT_NAME.GAME_OVER, 0);
                break;
            }
        }
        this.roleStatus = ROLE_STATUS.IS_DEAD;
    }

    private __targetKilling(): void {
        this.animationComp.play(ANIMATION_NUMBER[this.killingAniName]);
        this.__cleanColliders();
    }
}