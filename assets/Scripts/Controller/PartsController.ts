const { ccclass, property } = cc._decorator;

@ccclass
export default class PartsController extends cc.Component {

    @property(cc.Integer)
    zIndex: number = 0;


    public start() {
        this.node.zIndex = this.zIndex;
    }
}
