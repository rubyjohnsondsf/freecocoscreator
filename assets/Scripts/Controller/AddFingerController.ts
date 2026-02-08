import { CUSTOM_EVENT_NAME } from "../Common/Constant";
import getEventEmiter from "../Libraries/EventEmitter";

const { ccclass, property } = cc._decorator;

@ccclass
export default class AddFingerController extends cc.Component {
    public onLoad(): void {
        this.node.zIndex = 900;
        this.node.on(cc.Node.EventType.TOUCH_END, this.__setActiveFalse, this);
    }

    public start() {
        const t: number = 0.3;
        cc.tween(this.node)
            .then(
                cc.tween().by(t, { x: 30 })
                    .by(t, { x: -30 })
                    .by(t, { x: 30 })
                    .by(t, { x: -30 })
                    .delay(0.5)
            )
            .repeatForever()
            .start();
    }


    private __setActiveFalse(): void {
        this.node.active = false;
    }
}
