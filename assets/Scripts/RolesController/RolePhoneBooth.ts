import { CUSTOM_EVENT_NAME } from "../Common/Constant";
import getEventEmiter from "../Libraries/EventEmitter";
import RoleBase from "./RoleBase";

const { ccclass, property } = cc._decorator;

@ccclass
export default class RolePhoneBooth extends cc.Component {
    public onLoad() {
        getEventEmiter().on(CUSTOM_EVENT_NAME.HIT_A_ROLE, this.__onHitARole, this);
    }


    private __onHitARole(r: RoleBase): void {
        if (r.node === this.node) {
            if (this.node.x <= -241) {
                this.node.active = false;
            } else {
                this.node.zIndex += 6;
            }
        }
    }
}
