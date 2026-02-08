import { CUSTOM_EVENT_NAME, ROLE_STATUS } from "../Common/Constant";
import getEventEmiter from "../Libraries/EventEmitter";
import RoleCommon from "./RoleCommon";

const { ccclass, property } = cc._decorator;

@ccclass
export default class RoleCarThief extends cc.Component {
    @property(RoleCommon)
    scriptCommon: RoleCommon = null;

    @property(cc.Node)
    car: cc.Node = null;

    @property(cc.Integer)
    stayTime: number = 4;

    @property(cc.Integer)
    carSpeed: number = -5;

    private _running: boolean = false;
    private _scaled: boolean = false;
    private _timeCost: number = 0;

    public update(dt: number) {
        if (this._running) {
            this.car.x += this.carSpeed;
            return;
        }
        if (this.scriptCommon.roleStatus === ROLE_STATUS.IS_ALARMED || this.scriptCommon.roleStatus === ROLE_STATUS.IS_DEAD) {
            if (!this._scaled) {
                this.node.scaleX *= 1.15;
                this.node.scaleY *= 1.15;
                this._scaled = true;
            }
            return;
        }
        this._timeCost += dt;
        if (this._timeCost >= this.stayTime) {
            this._running = true;
            this.scriptCommon.allCllider.forEach((v: cc.Node) => {
                v.active = false;
            });
            this.node.opacity = 0;
            getEventEmiter().emit(CUSTOM_EVENT_NAME.GAME_OVER, 0);
        }
    }
}
