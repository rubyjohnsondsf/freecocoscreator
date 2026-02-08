import { STATIC_CONFIG } from "../Common/Constant";
import RunningSystem from "../System/RunningSystem";

const { ccclass, property } = cc._decorator;

@ccclass
export default class AImColliderController extends cc.Component {

    @property(cc.CircleCollider)
    collider: cc.CircleCollider = null;


    public onLoad() {
        this.collider.tag = STATIC_CONFIG.AIM_COLLIDER_TAG;
    }


    public onCollisionEnter(other: cc.Collider, self: cc.Collider): void {
        if (other.tag === STATIC_CONFIG.AIM_BLOCK_COLLIDER_TAG) {
            RunningSystem.setAimBlock(other.node);
        }
    }


    public onCollisionExit(other: cc.Collider, self: cc.Collider): void {
        if (other.tag === STATIC_CONFIG.AIM_BLOCK_COLLIDER_TAG) {
            let aimBlocks: cc.Node[] = RunningSystem.getAimBlocks();
            aimBlocks.splice(aimBlocks.indexOf(other.node), 1);
        }
    }
}
