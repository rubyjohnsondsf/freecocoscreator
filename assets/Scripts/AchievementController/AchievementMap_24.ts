import AchievementControllerBase from "./AchievementControllerBase";
import getEventEmiter from "../Libraries/EventEmitter";
import { CUSTOM_EVENT_NAME, ROLE_STATUS, ROLE_TAG_TYPE, ROLE_TYPE } from "../Common/Constant";
import RoleBase from "../RolesController/RoleBase";

const { ccclass } = cc._decorator;

@ccclass
export default class AchievementMap_24 extends AchievementControllerBase {

    protected __checkComplete(r: RoleBase): void {
        if (this._achievementCompleted) return;
        if (r.aimStatus === (ROLE_TAG_TYPE.TARGET | ROLE_TAG_TYPE.HOSTAGE)) {
            this.__achievementFinished();
        }
    }
}
