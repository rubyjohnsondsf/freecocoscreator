import getEventEmiter from "../Libraries/EventEmitter";
import { CUSTOM_EVENT_NAME } from "../Common/Constant";

const { ccclass, property } = cc._decorator;

@ccclass
export default class ObserverMovingController extends cc.Component {

    @property([cc.Node])
    observing: cc.Node[] = [];

    @property(cc.Prefab)
    exclamationMark: cc.Prefab = null;


    public onLoad() {
        getEventEmiter().on(CUSTOM_EVENT_NAME.HIT_A_ROLE, this.onHitARole, this);
    }


    public onHitARole(e: any): void {
        let hitRole: cc.Node = e.node;
        if (hitRole === this.node) {
            getEventEmiter().off(CUSTOM_EVENT_NAME.HIT_A_ROLE, this.onHitARole, this);
        } else {
            if (this.observing.includes(hitRole) && ((this.node.scaleX > 0 && hitRole.x > this.node.x) || (this.node.scaleX < 0 && hitRole.x < this.node.x))) {
                let markNode: cc.Node = cc.instantiate(this.exclamationMark);
                this.node.addChild(markNode);
                markNode.scale = 0.5;
                markNode.setPosition(0, 85);
                getEventEmiter().emit(CUSTOM_EVENT_NAME.GAME_OVER, 0);
            }
        }
    }
}
