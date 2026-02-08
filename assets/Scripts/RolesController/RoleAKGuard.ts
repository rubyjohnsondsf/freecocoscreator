import { CUSTOM_EVENT_NAME, ROLE_STATUS } from "../Common/Constant";
import getEventEmiter from "../Libraries/EventEmitter";
import RoleCommon from "./RoleCommon";

const { ccclass, property } = cc._decorator;

@ccclass
export default class RoleAKGuard extends RoleCommon {
    @property(cc.Prefab)
    exclamationMark: cc.Prefab = null;

    /** 状态切换时执行的方法 */
    protected _roleStatusChange: IRoleStatusChange = {
        '1': () => {
            this.node.scaleX *= this.naScale ? -1 : 1;
            this.roleLastStatus = ROLE_STATUS.IS_NORMAL;
            this.__alarmed();
        },
        '3': () => {
            this.node.scaleX *= this.ndScale ? -1 : 1;
            this.roleLastStatus = ROLE_STATUS.IS_NORMAL;
            this.__dead();
        },
        '2': () => {
            this.node.scaleX *= this.adScale ? -1 : 1;
            this.roleLastStatus = ROLE_STATUS.IS_ALARMED;
            this.__dead();
        },
    }

    protected __alarmed(): void {
        this.scheduleOnce(() => {
            let markNode: cc.Node = cc.instantiate(this.exclamationMark);
            this.node.addChild(markNode);
            markNode.scale = 0.5;
            markNode.setPosition(0, 85);
            getEventEmiter().emit(CUSTOM_EVENT_NAME.GAME_OVER, 0);
        });
    }
}
