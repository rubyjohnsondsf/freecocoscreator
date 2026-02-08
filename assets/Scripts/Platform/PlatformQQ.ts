import { ONSHOW_TYPE, CUSTOM_EVENT_NAME, VIDEO_TYPE } from "../Common/Constant";
import Helper from "../Common/Helper";
import ArchiveSystem from "../System/ArchiveSystem";
import getEventEmiter from "../Libraries/EventEmitter";
import { WX_CONFIG, QQ_CONFIG } from "./wxConfig";
import GlobalSystem from "../System/GlobalSystem";
import RunningSystem from "../System/RunningSystem";
import DataCollectSystem from "../System/DataCollectSystem";
import { CONTENT_LIST } from "../Common/ContentList";

const delayTime: number = 3600;

class PlatformQQ implements IPlatform {
    private _onHideTime: number = Infinity;
    private _onShowType: ONSHOW_TYPE = null;
    private _videoType: VIDEO_TYPE = null;

    private _rewardVideo: any = null;
    private _bannerAd: any = null;
    private _interstitialAd: any = null;

    public initialize(): void {
        qq.showShareMenu({
            withShareTicket: true,
            menus: ['shareAppMessage', 'shareTimeline']
        });
        qq.onShow((res: {
            scene: string;
            query: any;
            shareTicket: string;
            referrerInfo: qq.ReferrerInfo;
        }) => {
            // 由于onHide之后计时器会停止，所以在onShow之后需要重新检测一下
            GlobalSystem.updateLive();
            switch (this._onShowType) {
                case ONSHOW_TYPE.getEnergy: {
                    if (Date.now() - this._onHideTime < delayTime) {
                        this.showToast({
                            title: Helper.getContent(CONTENT_LIST.title.getEnergyFail)
                        });
                    } else {
                        const amount: number = WX_CONFIG.REWARD_AMOUNT.getEnergy;
                        this.showToast({
                            title: Helper.getContent(CONTENT_LIST.title.getEnergySuccess, { param: amount.toString() })
                        });
                        ArchiveSystem.setLiveLeft(ArchiveSystem.getLiveLeft() + amount);
                        getEventEmiter().emit(CUSTOM_EVENT_NAME.SHARE_SUCCESS_ENERGY);
                    }
                    break;
                }
                case ONSHOW_TYPE.getCoin: {
                    if (Date.now() - this._onHideTime < delayTime) {
                        this.showToast({
                            title: Helper.getContent(CONTENT_LIST.title.getCoinFail)
                        });
                    } else {
                        const amount: number = WX_CONFIG.REWARD_AMOUNT.getCoin;
                        this.showToast({
                            title: Helper.getContent(CONTENT_LIST.title.getCoinSuccess, { param: amount.toString() })
                        });
                        ArchiveSystem.setCoinAmount(ArchiveSystem.getCoinAmount() + amount);
                        getEventEmiter().emit(CUSTOM_EVENT_NAME.SHARE_SUCCESS_COIN);
                    }
                    break;
                }
                case ONSHOW_TYPE.getCoinPlus: {
                    if (Date.now() - this._onHideTime < delayTime) {
                        this.showToast({
                            title: Helper.getContent(CONTENT_LIST.title.getCoinFail)
                        });
                    } else {
                        const amount: number = WX_CONFIG.REWARD_AMOUNT.getCoinPlus;
                        this.showToast({
                            title: Helper.getContent(CONTENT_LIST.title.getCoinSuccess, { param: amount.toString() })
                        });
                        ArchiveSystem.setCoinAmount(ArchiveSystem.getCoinAmount() + amount);
                        RunningSystem.setGetCoinTime(RunningSystem.getGetCoinTime() + 1);
                    }
                    break;
                }
            }
            this._onShowType = null;
            this._onHideTime = Infinity;
        });

        this.__createBannerAd();
        this.__createVideoAd();
        this.__createInterstitialAd();
    }


    public showToast(param: { title: string, icon?: 'success' | 'loading' | 'none', image?: string, duration?: number, mask?: boolean, success?: (res?: any) => void, fail?: (res?: any) => void, complete?: (res?: any) => void }): void {
        let finalParam = {
            title: '',
            icon: 'none',
            duration: 2000,
        } as any;
        Object.assign(finalParam, param);
        qq.showToast(finalParam);
    }

    public shareAppMessage(param: { title?: string, imageUrl?: string, query?: string, imageUrlId?: string } = {}): void {
        qq.shareAppMessage(param);
    }

    public vibrateShort(param: any = {}): void {
        qq.vibrateShort(param);
    }

    public setOnShowType(t: ONSHOW_TYPE): void {
        this._onShowType = t;
        this._onHideTime = Date.now();
        this.shareAppMessage();
    }

    public setVideoType(t: VIDEO_TYPE): void {
        if (!this._videoType) return;
        this._videoType = t;
        this._rewardVideo
            .show()
            .then(() => {
                DataCollectSystem.VideoAbout.onShow(t + 1)
            })
            .catch(err => {
                this._rewardVideo.load()
                    .then(() => {
                        this._rewardVideo
                            .show()
                            .then(() => {
                                DataCollectSystem.VideoAbout.onShow(t + 1)
                            });
                    });
            })
    }

    public showBannerAd(positionH: 'left' | 'middle' | 'right' = 'middle', positionV: 'top' | 'bottom' = 'bottom'): void {
        if (!this._bannerAd) return;
        const [designWidth, designHeight] = [720, 1280];
        const { screenWidth, screenHeight } = qq.getSystemInfoSync();
        this._bannerAd.show()
            .then(() => {
                switch (positionH) {
                    case 'left': {
                        this._bannerAd.style.left = (screenWidth - screenHeight * (designHeight / designWidth)) / 2 + 80;
                        break;
                    }

                    case 'middle': {
                        this._bannerAd.style.left = (screenWidth - this._bannerAd.style.realWidth) / 2;
                        break;
                    }

                    case 'right': {
                        this._bannerAd.style.left = screenWidth - this._bannerAd.style.realWidth;
                        // this._bannerAd.style.left = screenWidth - this._bannerAd.style.realWidth - (screenWidth - screenHeight * (designHeight / designWidth)) / 2 - 80;
                        break;
                    }
                }
                switch (positionV) {
                    case 'top': {
                        this._bannerAd.style.top = 0;
                        break;
                    }
                    case 'bottom': {
                        this._bannerAd.style.top = screenHeight - this._bannerAd.style.realHeight;
                        break;
                    }
                }
            }).catch((e: any) => {
                console.log('banner广告显示出错', e);
            });
    }

    public hideBannerAd(recreate: boolean = false): void {
        if (!this._bannerAd) return;
        this._bannerAd.hide();
        if (recreate) {
            this.refreshBannerAd();
        }
    }

    public refreshBannerAd(): void {
        if (!this._bannerAd) return;
        this._bannerAd.destroy();
        this.__createBannerAd();
    }

    public showInterstitialAd(): void {
        if (this._interstitialAd) return;
        this._interstitialAd.show();
    }

    public showCustomAd(): void {

    }

    public hideCustomAd(): void {

    }

    private __createVideoAd(): void {
        if (!QQ_CONFIG.AD_ID.video) return;
        this._rewardVideo = qq.createRewardedVideoAd({ adUnitId: QQ_CONFIG.AD_ID.video });
        // 注册视频的onClose事件
        this._rewardVideo.onClose(res => {
            if (res && res.isEnded || res === undefined) {
                switch (this._videoType) {
                    case VIDEO_TYPE.getEnergy: {
                        const amount: number = WX_CONFIG.REWARD_AMOUNT.getEnergy;
                        this.showToast({
                            title: Helper.getContent(CONTENT_LIST.title.getEnergySuccess, { param: amount.toString() })
                        });
                        ArchiveSystem.setLiveLeft(ArchiveSystem.getLiveLeft() + amount);
                        getEventEmiter().emit(CUSTOM_EVENT_NAME.VIDEO_SUCCESS_ENERGY);
                        break;
                    }
                    case VIDEO_TYPE.getCoin: {
                        const amount: number = WX_CONFIG.REWARD_AMOUNT.getCoin;
                        this.showToast({
                            title: Helper.getContent(CONTENT_LIST.title.getCoinSuccess, { param: amount.toString() })
                        });
                        ArchiveSystem.setCoinAmount(ArchiveSystem.getCoinAmount() + amount);
                        getEventEmiter().emit(CUSTOM_EVENT_NAME.VIDEO_SUCCESS_COIN);
                        break;
                    }
                    case VIDEO_TYPE.getCoinPlus: {
                        const amount: number = WX_CONFIG.REWARD_AMOUNT.getCoinPlus;
                        this.showToast({
                            title: Helper.getContent(CONTENT_LIST.title.getCoinSuccess, { param: amount.toString() })
                        });
                        ArchiveSystem.setCoinAmount(ArchiveSystem.getCoinAmount() + amount);
                        RunningSystem.setGetCoinTime(RunningSystem.getGetCoinTime() + 1);
                        break;
                    }
                    case VIDEO_TYPE.unlockEndless: {
                        getEventEmiter().emit(CUSTOM_EVENT_NAME.VIDEO_SUCCESS_UNLOCK_ENDLESS);
                    }
                }
                DataCollectSystem.VideoAbout.onComplete(this._videoType + 1);
            } else {
                this.showToast({
                    title: Helper.getContent(CONTENT_LIST.title.videoPlayFail)
                });
            }
            this._videoType = null;
        });
        // 注册视频的onError事件
        this._rewardVideo.onError(res => {
            switch (this._videoType) {
                case VIDEO_TYPE.getEnergy: {
                    this.setOnShowType(ONSHOW_TYPE.getEnergy);
                    break;
                }
                case VIDEO_TYPE.getCoinPlus: {
                    this.setOnShowType(ONSHOW_TYPE.getCoinPlus);
                    break;
                }
            }
        });
    }

    private __createBannerAd(): void {
        if (!QQ_CONFIG.AD_ID.banner) return;
        this._bannerAd = qq.createBannerAd({
            adUnitId: QQ_CONFIG.AD_ID.banner,
            style: {
                left: 0,
                top: 0,
                width: 300,
                height: 0
            }
        });
        this._bannerAd.onError(err => {
            switch (err.errCode) {
                case 1001: {

                    break;
                }

                case 1004: {

                    break;
                }
            }
        });
        this._bannerAd.onResize(() => {

        });
    }

    private __createInterstitialAd(): void {
        if (!QQ_CONFIG.AD_ID.interstitial) return;
        this._interstitialAd = qq.createInterstitialAd({ adUnitId: QQ_CONFIG.AD_ID.interstitial });
    }
}

export default new PlatformQQ();