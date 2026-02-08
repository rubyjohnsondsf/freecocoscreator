const { ccclass, property } = cc._decorator;

@ccclass
export default class NodeDelayController extends cc.Component {

    @property(cc.Integer)
    delayTime: number = 3;


    public onLoad() {
        this.node.active = false;
        this.scheduleOnce(() => {
            this.node.active = true;
        }, this.delayTime);
    }
}
