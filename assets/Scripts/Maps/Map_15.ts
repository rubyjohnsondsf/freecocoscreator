import { CUSTOM_EVENT_NAME, ROLE_AROUND_STATUS } from "../Common/Constant";
import getEventEmiter from "../Libraries/EventEmitter";

const { ccclass, property } = cc._decorator;

@ccclass
export default class Map_15 extends cc.Component {
    @property(cc.Animation)
    doorAnimation: cc.Animation = null;


    public onLoad() {
        getEventEmiter().on(CUSTOM_EVENT_NAME.ROLE_AROUND, this.__onRoleAround, this);
    }


    private __onRoleAround(roleStatus: string, eventType: string): void {
        if (eventType === 'phoneBoothDoor') {
            switch (roleStatus) {
                case ROLE_AROUND_STATUS.STOP_LEFT: {
                    // 关门
                    cc.log('关门');
                    this.doorAnimation.play('phoneBoothDoorClose');
                    break;
                }
                case ROLE_AROUND_STATUS.START_LEFT: {
                    // 关门
                    cc.log('开门');
                    this.doorAnimation.play('phoneBoothDoorOpen');
                    break;
                }
            }
        }
    }
}
