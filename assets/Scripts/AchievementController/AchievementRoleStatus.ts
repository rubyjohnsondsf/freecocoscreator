import AchievementControllerBase from "./AchievementControllerBase";
import RoleBase from "../RolesController/RoleBase";
import { ROLE_STATUS } from "../Common/Constant";

const { ccclass, property } = cc._decorator;

@ccclass
export default class AchievementRoleStatus extends AchievementControllerBase {
    @property({ type: cc.Enum(ROLE_STATUS) })
    roleStatus: ROLE_STATUS = ROLE_STATUS.IS_ALARMED;

    protected __checkComplete(r: RoleBase): void {
        if (this._achievementCompleted) return;
        if (r.roleLastStatus === this.roleStatus) {
            this.__achievementFinished();
        }
    }
}
