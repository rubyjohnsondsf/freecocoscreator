import RoleBase from "../RolesController/RoleBase";
import AchievementControllerBase from "./AchievementControllerBase";

const { ccclass, property } = cc._decorator;

@ccclass
export default class AchievementShotTimes extends AchievementControllerBase {
    @property(cc.Integer)
    shotTimes: number = 1;

    protected __checkComplete(r: RoleBase): void {
        if (this._achievementCompleted) return;
        if (this._hitAchievementRoleNumber === this.achievementTargetNumber && this._shotTime === this.shotTimes) {
            this.__achievementFinished();
        }
    }
}
