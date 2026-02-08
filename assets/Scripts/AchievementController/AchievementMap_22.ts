import AchievementControllerBase from "./AchievementControllerBase";
import RoleBase from "../RolesController/RoleBase";
import getEventEmiter from "../Libraries/EventEmitter";
import { CUSTOM_EVENT_NAME } from "../Common/Constant";

const { ccclass, property } = cc._decorator;

@ccclass
export default class AchievementMap_22 extends AchievementControllerBase {

    private _isShot: boolean = false;

    protected __init(): void {
        getEventEmiter().on(CUSTOM_EVENT_NAME.STAND_SHOOT, () => {
            this._isShot = true;
        }, this);
    }

    protected __checkComplete(r: RoleBase): void {
        if (this._achievementCompleted) return;
        if (this._isShot && this._hitAchievementRoleNumber >= this.achievementTargetNumber) {
            this.__achievementFinished();
        }
    }
}
