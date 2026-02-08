import { ROLE_INNER_EVENT_NAME, ROLE_TAG_TYPE, STATIC_CONFIG } from "../Common/Constant";


const { ccclass, property } = cc._decorator;


/**
 * 角色内碰撞组件控制脚本
 */
@ccclass
export default class RoleColliderBase extends cc.Component {

    /** 结点的碰撞体组件 */
    @property(cc.CircleCollider)
    colliderComp: cc.CircleCollider = null;

    /** 碰撞体类型，对应瞄准目标（杀手、人质） */
    @property({ type: cc.Enum(ROLE_TAG_TYPE) })
    tagType: number = ROLE_TAG_TYPE.TARGET;


    public start() {
        this.colliderComp.tag = this.tagType;
    }


    public onCollisionEnter(other: cc.Collider, self: cc.Collider) {
        if (other.tag === STATIC_CONFIG.AIM_COLLIDER_TAG) {
            this.node.parent.emit(ROLE_INNER_EVENT_NAME.UNDER_AIMED, { tag: self.tag });
        }
    }


    public onCollisionExit(other: cc.Collider, self: cc.Collider) {
        if (other.tag === STATIC_CONFIG.AIM_COLLIDER_TAG) {
            this.node.parent.emit(ROLE_INNER_EVENT_NAME.OUT_OF_AIMED, { tag: self.tag });
        }
    }
}
