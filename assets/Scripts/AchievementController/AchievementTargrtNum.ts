import AchievementControllerBase from "./AchievementControllerBase";
import RoleBase from "../RolesController/RoleBase";

const { ccclass, property } = cc._decorator;

@ccclass
export default class AchievementTargrtNum extends AchievementControllerBase {
    protected __checkComplete(r: RoleBase): void {
        if (this._achievementCompleted) return;
        if (this._hitAchievementRoleNumber >= this.achievementTargetNumber) {
            this.__achievementFinished();
        }
    }
}
