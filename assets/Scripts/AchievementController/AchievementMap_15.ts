import AchievementControllerBase from "./AchievementControllerBase";
import getEventEmiter from "../Libraries/EventEmitter";
import { CUSTOM_EVENT_NAME } from "../Common/Constant";
import RoleBase from "../RolesController/RoleBase";

const { ccclass } = cc._decorator;

@ccclass
export default class AchievementMap_15 extends AchievementControllerBase {

    protected __checkComplete(r: RoleBase): void {
        if (this._achievementCompleted) return;
        if (r.node.x <= -241) {
            r.node.active = false;
            this.__achievementFinished();
        }
    }
}
