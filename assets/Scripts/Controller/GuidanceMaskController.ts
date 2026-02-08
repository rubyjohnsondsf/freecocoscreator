import { CUSTOM_EVENT_NAME } from "../Common/Constant";
import getEventEmiter from "../Libraries/EventEmitter";

const { ccclass, property } = cc._decorator;

@ccclass
export default class GuidanceMaskController extends cc.Component {

    @property(cc.Node)
    Mask: cc.Node = null;

    public onLoad() {
        getEventEmiter().on(CUSTOM_EVENT_NAME.CHAPTER_SELECTED, this.__destroySelf, this);
        getEventEmiter().on(CUSTOM_EVENT_NAME.TAKE_A_SHOT, this.__destroySelf, this);
    }


    public init(p: IGuidanceMask): void {
        const { x, y } = this.node.parent.convertToNodeSpaceAR(p.position);
        const t: number = 0.65;
        cc.tween(this.node)
            .to(t, { x: x, y: y, scale: p.scale }, { easing: 'sineIn' })
            .call(this.__scaling.bind(this))
            .start();
    }


    private __scaling(): void {
        const t: number = 0.3;
        const s: number = this.node.scale;
        cc.tween(this.node)
            .then(
                cc.tween().to(t, { scale: s * 1.09 })
                    .to(t, { scale: s })
                    .to(t, { scale: s * 1.09 })
                    .to(t, { scale: s })
                    .delay(0.5)
            )
            .repeatForever()
            .start();
    }


    private __destroySelf(): void {
        this.node.destroy();
    }
}
