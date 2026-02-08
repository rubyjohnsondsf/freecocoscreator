import getEventEmiter from "../Libraries/EventEmitter";
import { CUSTOM_EVENT_NAME } from "../Common/Constant";
import ArchiveSystem from "../System/ArchiveSystem";
import RunningSystem from "../System/RunningSystem";
import RoleBase from "../RolesController/RoleBase";
//电子邮件puhalskijsemen@gmail.com
//源码网站 开vpn全局模式打开 http://web3incubators.com/
//电报https://t.me/gamecode999
//网页客服 http://web3incubators.com/kefu.html
const { ccclass, property } = cc._decorator;

@ccclass
export default abstract class AchievementControllerBase extends cc.Component {
    @property(cc.Integer)
    achievementTargetNumber: number = 1;

    protected _shotTime: number = 0;
    protected _hitAchievementRoleNumber: number = 0;
    protected _achievementCompleted: boolean = false;

    protected abstract __checkComplete(param?: any): void;

    protected __init(): void { }

    private __onHitARole(r: RoleBase): void {
        this.scheduleOnce(() => {
            if (r.isAchievementTarget) {
                this._hitAchievementRoleNumber += 1;
                this.__checkComplete(r);
            }
        });
    }

    public onLoad() {
        if (ArchiveSystem.getAchievementsInfo().includes(RunningSystem.getAchievementConfig().id)) return;
        getEventEmiter().on(CUSTOM_EVENT_NAME.TAKE_A_SHOT, this._onTakeAShot, this);
        getEventEmiter().on(CUSTOM_EVENT_NAME.HIT_A_ROLE, this.__onHitARole, this);
        this.__init();
    }


    protected _onTakeAShot(): void {
        this._shotTime += 1;
    }

    protected __achievementFinished(): void {
        this._achievementCompleted = true;
        const achievementConfig: IAchievementConfig = RunningSystem.getAchievementConfig();
        ArchiveSystem.setAchievement(achievementConfig);
        ArchiveSystem.setCoinAmount(ArchiveSystem.getCoinAmount() + achievementConfig.coinReward);
        getEventEmiter().emit(CUSTOM_EVENT_NAME.ACHIEVEMENT_COMPLETED);
        cc.log(achievementConfig);
    }
}
