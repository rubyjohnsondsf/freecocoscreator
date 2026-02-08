import AchievementControllerBase from "./AchievementControllerBase";
import getEventEmiter from "../Libraries/EventEmitter";
import { CUSTOM_EVENT_NAME } from "../Common/Constant";
import RoleBase from "../RolesController/RoleBase";

const { ccclass } = cc._decorator;

@ccclass
export default class AchievementMap_19 extends AchievementControllerBase {

    protected __checkComplete(r: RoleBase): void {
        if (this._achievementCompleted) return;
        if (r.node.x < -130) {
            this.__achievementFinished();
        }
    }
}
