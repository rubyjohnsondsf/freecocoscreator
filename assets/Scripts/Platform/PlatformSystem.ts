import { ONSHOW_TYPE, VIDEO_TYPE } from "../Common/Constant";
import PlatformWX from "./PlatformWX";
import PlatformDefault from "./PlatformDefault";
import RunningSystem from "../System/RunningSystem";
import PlatformTT from "./PlatformTT";

class PlatformSystem implements IPlatform {
    private _platformInstance;

    public initialize(): void {
        switch (cc.sys.platform) {
            // 微信小游戏
            case cc.sys.WECHAT_GAME: {
                this._platformInstance = PlatformWX;
            }

            // 头条系
            case cc.sys.BYTEDANCE_GAME: {
                this._platformInstance = PlatformTT;
                break;
            }

            // 测试用
            default: {
                this._platformInstance = PlatformDefault;
                break;
            }
        }
        // this._platformInstance = PlatformWX;
        this._platformInstance.initialize();
    }


    public showToast(param: { title: string, icon?: 'success' | 'loading' | 'none', image?: string, duration?: number, mask?: boolean, success?: (res?: any) => void, fail?: (res?: any) => void, complete?: (res?: any) => void }): void {
        this._platformInstance.showToast(param);
    }

    public shareAppMessage(param: { title?: string, imageUrl?: string, query?: string, imageUrlId?: string } = {}): void {
        this._platformInstance.shareAppMessage(param);
    }

    public vibrateShort(param: any = {}): void {
        this._platformInstance.vibrateShort(param);
    }

    public setOnShowType(t: ONSHOW_TYPE): void {
        this._platformInstance.setOnShowType(t);
    }

    public setVideoType(t: VIDEO_TYPE): void {
        this._platformInstance.setVideoType(t);
    }

    public showBannerAd(positionH: 'left' | 'middle' | 'right' = 'middle', positionV: 'top' | 'bottom' = 'bottom'): void {
        this._platformInstance.showBannerAd(positionH, positionV);
    }

    public hideBannerAd(recreate: boolean = false): void {
        this._platformInstance.hideBannerAd(recreate);
    }

    public refreshBannerAd(): void {
        this._platformInstance.refreshBannerAd();
    }

    public showInterstitialAd(): void {
        if (RunningSystem.getGuideStatus()) return;
        this._platformInstance.showInterstitialAd();
    }

    public showCustomAd(): void {
        this._platformInstance.showCustomAd();
    }

    public hideCustomAd(): void {
        this._platformInstance.hideCustomAd();
    }


    public encapsulatedGetEnergy(): void {
        this.setVideoType(VIDEO_TYPE.getEnergy);
        return;
        if ((RunningSystem.getGetEnergyTime() + 1) % 4 === 0) {
            this.setOnShowType(ONSHOW_TYPE.getEnergy);
        } else {
            this.setVideoType(VIDEO_TYPE.getEnergy);
        }
    }

    public encapsulatedGetCoin(): void {
        this.setVideoType(VIDEO_TYPE.getCoin);
        return;
        if ((RunningSystem.getGetCoinTime() + 1) % 4 === 0) {
            this.setOnShowType(ONSHOW_TYPE.getCoin);
        } else {
            this.setVideoType(VIDEO_TYPE.getCoin);
        }
    }

    public encapsulatedGetCoinPlus(): void {
        this.setVideoType(VIDEO_TYPE.getCoinPlus);
        return;
        if ((RunningSystem.getGetCoinTime() + 1) % 4 === 0) {
            this.setOnShowType(ONSHOW_TYPE.getCoinPlus);
        } else {
            this.setVideoType(VIDEO_TYPE.getCoinPlus);
        }
    }

    public encapsulatedUnlockEndless(): void {
        this.setVideoType(VIDEO_TYPE.unlockEndless);
    }
}


export default new PlatformSystem();