import { ROLE_INNER_EVENT_NAME, CUSTOM_EVENT_NAME, ROLE_STATUS, STATIC_CONFIG, ROLE_TYPE, ROLE_EVENT_NAME, ACHIEVEMENT_ORDER, PREFAB_NAME } from "../Common/Constant";
import getEventEmiter from "../Libraries/EventEmitter";
import RunningSystem from "../System/RunningSystem";

const { ccclass, property } = cc._decorator;


/**
 * 抽象类，定义角色公共属性
 */
@ccclass
export default abstract class RoleBase extends cc.Component {

    /** 帧动画组件 */
    @property(cc.Animation)
    public animationComp: cc.Animation = null;

    /** 角色拥有的所有碰撞组件 */
    @property([cc.Node])
    public allCllider: cc.Node[] = [];

    /** 角色的层级 */
    @property(cc.Integer)
    public zIndex: number = 0;

    /** 成就击杀顺序 */
    @property({ type: cc.Enum(ACHIEVEMENT_ORDER) })
    public achievementTargetOrder: ACHIEVEMENT_ORDER = ACHIEVEMENT_ORDER.first;

    /** 角色 normal->alarmed 时朝向，是否反转 */
    @property
    public naScale: boolean = false;

    /** 角色 normal->dead 时朝向，是否反转 */
    @property
    public ndScale: boolean = false;

    /** 角色 alarmed->dead 时朝向，是否反转 */
    @property
    public adScale: boolean = false;

    /** 角色是不是目标 */
    @property
    public isTarget: boolean = false;

    /** 角色是不是成就目标 */
    @property
    public isAchievementTarget: boolean = false;

    /**
     * 角色未被击中是是否执行__alarmed方法
     */
    @property
    protected withReaction: boolean = true;

    /** 被击倒后是否流血 */
    @property
    protected bleeding: boolean = true;



    /** 角色类型 */
    protected abstract _roleType: ROLE_TYPE;

    /** 状态切换时执行的方法 */
    protected abstract _roleStatusChange: IRoleStatusChange;

    /**
     * onLoad()执行时会调用一次
     */
    protected abstract __init(): void;

    /**
     * normal状态
     */
    protected abstract __normal(): void;

    /**
     * alarmed状态
     */
    protected abstract __alarmed(): void;

    /**
     * dead状态
     */
    protected abstract __dead(): void;



    /**
     * 是否是被玩家打死
     */
    protected _isHitByPlayer: boolean = true;

    /**
     * 清理所有碰撞组件（一般人物被杀死之后调用）
     */
    protected __cleanColliders(): void {
        this.allCllider.forEach((v: cc.Node) => {
            v.active = false;
        });
    }

    /**
     * 角色死亡时触发事件
     */
    protected __onDead(bleedingDelay: boolean = true): void {
        if (this._isHitByPlayer) {
            getEventEmiter().emit(CUSTOM_EVENT_NAME.HIT_A_ROLE, this);
        }
        if (this.bleeding) {
            if (bleedingDelay) {
                this.animationComp.once(cc.Animation.EventType.FINISHED, this.__bleeding, this);
            } else {
                this.__bleeding();
            }
        }
    }

    protected __bleeding(): void {
        cc.resources.load(PREFAB_NAME.bleeding, cc.Prefab, (err: Error, res: cc.Prefab) => {
            const bleed: cc.Node = cc.instantiate(res);
            bleed.zIndex = -10;
            bleed.setPosition(0, -38);
            this.node.addChild(bleed);
        });
    }


    protected __boom(): void {
        cc.resources.load(PREFAB_NAME.boom, cc.Prefab, (err: Error, res: cc.Prefab) => {
            const boom: cc.Node = cc.instantiate(res);
            boom.setPosition(0, 0);
            this.node.addChild(boom);
        });
    }

    protected __onHitARole(): void {
        if (RunningSystem.getSilenceStatus()) {
            this.__changeStatus(ROLE_STATUS.IS_ALARMED);
        }
    }




    /** 
     * 角色被瞄准的状态 
     * 1-目标  2-人质  4-xxx  8-xxx
     * 二进制，位运算或可产生多种组合
    */
    public aimStatus: number = STATIC_CONFIG.AIM_DEFAULT_STATUS;

    /**
     * 角色变为当前状态之前的状态（normal alarmed dead）
     */
    public roleLastStatus: ROLE_STATUS = ROLE_STATUS.IS_NORMAL;

    /**
     * 角色当前状态（normal alarmed dead）
     * 每个状态都由一个2的n次方表示，某两个状态值相减则可以得出唯一的值，此值作为键去索引相应的方法执行
     */
    public roleStatus: ROLE_STATUS = ROLE_STATUS.IS_NORMAL;

    public onLoad() {
        this.node.zIndex = this.zIndex;
        this.__init();
    }

    public start() {
        // 瞄准相关的事件
        this.node.on(ROLE_INNER_EVENT_NAME.UNDER_AIMED, this.__underAimed, this);
        this.node.on(ROLE_INNER_EVENT_NAME.OUT_OF_AIMED, this.__OutOfAimed, this);
        this.node.on(ROLE_INNER_EVENT_NAME.SELF_DIE, (e: Function) => {
            if (this.roleStatus !== ROLE_STATUS.IS_DEAD) {
                if (e) {
                    e();
                }
                this._isHitByPlayer = false;
                this.__changeStatus(ROLE_STATUS.IS_DEAD);
            }
        }, this);
        this.node.on(ROLE_INNER_EVENT_NAME.SELF_ALARMED, () => {
            this.__changeStatus(ROLE_STATUS.IS_ALARMED);
        });

        // 开枪事件
        getEventEmiter().on(CUSTOM_EVENT_NAME.TAKE_A_SHOT, this.__onTakeAShot, this);
        // 死亡事件
        getEventEmiter().on(CUSTOM_EVENT_NAME.HIT_A_ROLE, this.__onHitARole, this);
        this.__normal();

    }

    public onDisable() {
        getEventEmiter().targetOff(this);
    }

    /** 被瞄准（传入碰撞体的tag作为标签） */
    private __underAimed(param: any): void {
        this.aimStatus |= param.tag;
        if (RunningSystem.getGuideStatus()) getEventEmiter().emit(CUSTOM_EVENT_NAME.ON_AIMED);
        cc.log(this.aimStatus);
    }

    /** 不再瞄准（传入碰撞体的tag作为标签）*/
    private __OutOfAimed(param: any): void {
        this.aimStatus ^= param.tag;
        cc.log(this.aimStatus);
    }

    /**
     * 开枪之后调用
     */
    private __onTakeAShot(): void {
        if (RunningSystem.getSilenceStatus()) {
            if (this.aimStatus !== STATIC_CONFIG.AIM_DEFAULT_STATUS) {
                this.__changeStatus(ROLE_STATUS.IS_DEAD);
            }
        } else {
            let statusTo: number = this.aimStatus === STATIC_CONFIG.AIM_DEFAULT_STATUS ? ROLE_STATUS.IS_ALARMED : ROLE_STATUS.IS_DEAD;
            this.__changeStatus(statusTo);
        }
    };

    /**
     * 改变角色状态 normal alarmed dead
     */
    private __changeStatus(statusTo: number): void {
        if (statusTo === ROLE_STATUS.IS_DEAD) {
            if (this._isHitByPlayer) {
                let flag: boolean = RunningSystem.getAimBlocks().some((v: cc.Node) => {
                    return v.zIndex > this.zIndex;
                });
                if (flag) {
                    statusTo = ROLE_STATUS.IS_ALARMED;
                }
            }
        } else if (statusTo === ROLE_STATUS.IS_ALARMED) {
            if (!this.withReaction) return;
        }
        let method = this._roleStatusChange[(statusTo - this.roleStatus).toString()];
        if (method) {
            this.animationComp.targetOff(this);
            method();
        }
    }
}