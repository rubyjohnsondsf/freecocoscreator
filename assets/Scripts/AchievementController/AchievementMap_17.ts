import AchievementControllerBase from "./AchievementControllerBase";
import getEventEmiter from "../Libraries/EventEmitter";
import { CUSTOM_EVENT_NAME, ACHIEVEMENT_ORDER } from "../Common/Constant";
import RoleBase from "../RolesController/RoleBase";

const { ccclass } = cc._decorator;

@ccclass
export default class AchievementMap_17 extends AchievementControllerBase {

    private _firstRight: boolean = false;

    protected __checkComplete(r: RoleBase): void {
        if (this._achievementCompleted) return;
        if (this._hitAchievementRoleNumber === 1 && r.achievementTargetOrder === ACHIEVEMENT_ORDER.first) {
            this._firstRight = true;
        } else {
            if (this._firstRight && this._hitAchievementRoleNumber === this.achievementTargetNumber) {
                this.__achievementFinished();
            }
        }
    }
}
