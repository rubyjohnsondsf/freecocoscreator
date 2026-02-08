import ArchiveSystem from "./ArchiveSystem";
import { STATIC_CONFIG } from "../Common/Constant";

/**
 * 全局控制，比如：开启碰撞
 */
class GlobalSystem extends cc.Component {

    constructor() {
        super();
    }


    public initialize(): void {
        // 开启碰撞
        let collisionManager: cc.CollisionManager = cc.director.getCollisionManager();
        collisionManager.enabled = true;
        // collisionManager.enabledDebugDraw = true;

        // 打开游戏更新体力
        this.updateLive();
        // 检测体力
        this.schedule(this.__checkLiveLoop, 0.1);
    }

    public updateLive(): void {
        const liveLeft: number = ArchiveSystem.getLiveLeft();
        if (liveLeft < STATIC_CONFIG.LIVE_FULL_AMOUNT) {
            const currentTime: number = Date.now();
            const offset: number = currentTime - ArchiveSystem.getLiveUpdateTime();
            const liveGot: number = Math.floor(offset / STATIC_CONFIG.LIVE_REFILL_TIME);
            ArchiveSystem.setLiveLeft(liveLeft + liveGot);
            ArchiveSystem.setLiveUpdateTime(currentTime - offset % STATIC_CONFIG.LIVE_REFILL_TIME);
        }
    }

    private __checkLiveLoop(): void {
        const liveLeft: number = ArchiveSystem.getLiveLeft();
        if (liveLeft < STATIC_CONFIG.LIVE_FULL_AMOUNT) {
            const currentTime: number = Date.now();
            if (currentTime - ArchiveSystem.getLiveUpdateTime() >= STATIC_CONFIG.LIVE_REFILL_TIME) {
                ArchiveSystem.setLiveLeft(liveLeft + 1);
                ArchiveSystem.setLiveUpdateTime();
            }
        } else if (liveLeft > STATIC_CONFIG.LIVE_FULL_AMOUNT) {
            ArchiveSystem.setLiveLeft(STATIC_CONFIG.LIVE_FULL_AMOUNT);
        }
    }
}

export default new GlobalSystem();