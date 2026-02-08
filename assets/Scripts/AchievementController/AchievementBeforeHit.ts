import { CUSTOM_EVENT_NAME } from "../Common/Constant";
import getEventEmiter from "../Libraries/EventEmitter";
import RoleBase from "../RolesController/RoleBase";
import AchievementControllerBase from "./AchievementControllerBase";
//电子邮件puhalskijsemen@gmail.com
//源码网站 开vpn全局模式打开 http://web3incubators.com/
//电报https://t.me/gamecode999
//网页客服 http://web3incubators.com/kefu.html
const { ccclass, property } = cc._decorator;

@ccclass
export default class AchievementBeforeHit extends AchievementControllerBase {
    private _hit: boolean = false;

    protected __init(): void {
        getEventEmiter().on(CUSTOM_EVENT_NAME.PLAYER_ON_HIT, this.__onHit, this);
    }

    protected __checkComplete(r: RoleBase): void {
        if (this._achievementCompleted) return;
        if (!this._hit && this._hitAchievementRoleNumber === this.achievementTargetNumber) {
            this.__achievementFinished();
        }
    }

    private __onHit(): void {
        this._hit = true;
    }
}
