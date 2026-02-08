const { ccclass, property } = cc._decorator;
const big: number = 1.06;

@ccclass
export default class ScenePublicController extends cc.Component {
    public onLoad() {
        this.node.opacity = 0;
        this.node.scale = big;
    }

    public start() {
        cc.tween(this.node).to(0.2, { opacity: 255, scale: 1 }).start();
    }

    public closeEffect() {
        cc.tween(this.node)
            .to(0.2, { opacity: 0, scale: big })
            .call(() => {
                this.node.destroy();
            })
            .start();
    }
}
