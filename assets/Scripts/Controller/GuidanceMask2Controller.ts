import { CUSTOM_EVENT_NAME } from "../Common/Constant";
import getEventEmiter from "../Libraries/EventEmitter";
import ArchiveSystem from "../System/ArchiveSystem";

const { ccclass, property } = cc._decorator;

@ccclass
export default class GuidanceMask2Controller extends cc.Component {

    @property(cc.Node)
    Mask: cc.Node = null;

    @property([cc.Node])
    confirmBtns: cc.Node[] = [];

    @property([cc.Node])
    showNodes: cc.Node[] = [];


    public onLoad() {
        this.confirmBtns.forEach((v: cc.Node) => {
            v.active = false;
        });
        this.scheduleOnce(() => {
            this.confirmBtns.forEach((v: cc.Node) => {
                v.active = true;
            });
        }, 0.6);
        getEventEmiter().on(CUSTOM_EVENT_NAME.SHOW_FINAL_PAGE, this.confirm3, this);
        getEventEmiter().on(CUSTOM_EVENT_NAME.GUNSHOP_GUIDANCE_CLICK, this.confirm3, this);
    }

    public init(p: IGuidanceMask2, n: number): void {
        const pos: cc.Vec2 = this.node.parent.convertToNodeSpaceAR(p.position);
        this.node.setPosition(pos);
        this.Mask.setContentSize(p.size);
        this.showNodes[n].active = true;
    }

    public confirm1(): void {
        this.node.destroy();
        getEventEmiter().emit(CUSTOM_EVENT_NAME.SHOW_GUIDANCE_2);
    }

    public confirm2(): void {
        this.node.destroy();
        getEventEmiter().emit(CUSTOM_EVENT_NAME.SHOW_GUIDANCE_5);
    }

    public confirm3(): void {
        this.node.destroy();
    }

    public confirm5(): void {
        this.node.destroy();
        getEventEmiter().emit(CUSTOM_EVENT_NAME.MISSION_START_GUIDANCE);
    }

    public confirm6(): void {
        this.node.destroy();
        ArchiveSystem.setFailGuidance(false);
    }
}
