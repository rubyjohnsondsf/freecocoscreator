import { CUSTOM_EVENT_NAME } from "../Common/Constant";
import getEventEmiter from "../Libraries/EventEmitter";
//电子邮件puhalskijsemen@gmail.com
//源码网站 开vpn全局模式打开 http://web3incubators.com/
//电报https://t.me/gamecode999
//网页客服 http://web3incubators.com/kefu.html
const { ccclass, property } = cc._decorator;

@ccclass
export default class NewClass extends cc.Component {

    @property(cc.Node)
    manGetOff: cc.Node = null;

    @property(cc.Integer)
    carSpeed: number = 0;

    @property(cc.Integer)
    carMoveDistance: number = 0;


    private _running: boolean = true;
    private _keepRunning: boolean = false;
    private _moveDistance: number = 0;


    public onLoad() {
        this.manGetOff.active = false;
        getEventEmiter().on(CUSTOM_EVENT_NAME.TAKE_A_SHOT, this.__onTakeShot, this);
    }

    public update() {
        if (!this._running) return;
        this._moveDistance += this.carSpeed;
        this.node.x += this.carSpeed;
        if (this._keepRunning) {
            if (this.node.x >= 720) {
                this._running = false;
                getEventEmiter().emit(CUSTOM_EVENT_NAME.GAME_OVER, 0);
            }
        } else {
            if (Math.abs(this._moveDistance) >= this.carMoveDistance) {
                this._running = false;
                this.manGetOff.x = this.node.x;
                this.scheduleOnce(() => {
                    this.manGetOff.active = true;
                }, 1);
            }
        }
    }

    private __onTakeShot(): void {
        if (!this._running) return;
        this.carSpeed *= 2;
        this._keepRunning = true;
    }
}
