import { CUSTOM_EVENT_NAME } from "../Common/Constant";
import getEventEmiter from "../Libraries/EventEmitter";
import RoleCommon from "../RolesController/RoleCommon";

const { ccclass, property } = cc._decorator;

@ccclass
export default class CarLevel_45 extends cc.Component {

    @property(cc.Node)
    emperor: cc.Node = null;

    @property(cc.Node)
    driver: cc.Node = null;

    @property(cc.Node)
    carMask: cc.Node = null;

    @property(cc.Integer)
    carSpeed: number = 0;


    private _running: boolean = true;


    public onLoad() {
        getEventEmiter().on(CUSTOM_EVENT_NAME.HIT_A_ROLE, this.__onHitARole, this);
    }


    public update() {
        if (!this._running) return;
        this.node.x += this.carSpeed;
        this.carMask.x = this.node.x;
        this.emperor.x += this.carSpeed;
        this.driver.x += this.carSpeed;
        if (this.node.x <= -720) {
            this._running = false;
            getEventEmiter().emit(CUSTOM_EVENT_NAME.GAME_OVER, 0);
        }
    }


    private __onHitARole(r: RoleCommon): void {
        if (r.node === this.emperor) {
            this.carSpeed *= 1.5;
        } else if (r.node === this.driver) {
            this.carSpeed /= 1.5;
        }
    }
}
