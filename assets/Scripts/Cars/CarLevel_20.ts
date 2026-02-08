import { CUSTOM_EVENT_NAME } from "../Common/Constant";
import getEventEmiter from "../Libraries/EventEmitter";
import RoleCommon from "../RolesController/RoleCommon";

const { ccclass, property } = cc._decorator;

@ccclass
export default class CarLevel_20 extends cc.Component {

    @property(cc.Node)
    carryingRole: cc.Node = null;

    @property(cc.Node)
    fragmention: cc.Node = null;

    @property(cc.Integer)
    carSpeed: number = 0;


    private _running: boolean = true;


    public onLoad() {
        getEventEmiter().on(CUSTOM_EVENT_NAME.HIT_A_ROLE, this.__onHitARole, this);
    }


    public update() {
        if (!this._running) return;
        this.node.x += this.carSpeed;
        this.carryingRole.x += this.carSpeed;
        if (this.node.x <= -720) {
            this._running = false;
            getEventEmiter().emit(CUSTOM_EVENT_NAME.GAME_OVER, 0);
        }
    }


    private __onHitARole(r: RoleCommon): void {
        if (r.node === this.carryingRole) {
            this._running = false;
            this.fragmention.active = true;
        }
    }
}
