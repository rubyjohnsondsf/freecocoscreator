import { STATIC_CONFIG } from "../Common/Constant";

const { ccclass, property } = cc._decorator;

@ccclass
export default class AimBlockController extends cc.Component {

    @property(cc.Collider)
    collider: cc.Collider = null;


    public onLoad() {
        this.collider.tag = STATIC_CONFIG.AIM_BLOCK_COLLIDER_TAG;
    }
}
