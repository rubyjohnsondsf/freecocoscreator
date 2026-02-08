import { ONSHOW_TYPE, VIDEO_TYPE } from "../Common/Constant";

class PlatformDefault implements IPlatform {
    private _onHideTime: number = Infinity;
    private _onShowType: ONSHOW_TYPE = null;

    public initialize(): void {
        cc.log('platform initialize');
    }


    public showToast(param: { title: string, icon?: 'success' | 'loading' | 'none', image?: string, duration?: number, mask?: boolean, success?: (res?: any) => void, fail?: (res?: any) => void, complete?: (res?: any) => void }): void {
        cc.log(param);
    }

    public shareAppMessage(param: { title?: string, imageUrl?: string, query?: string, imageUrlId?: string } = {}): void {
        cc.log(param);
    }

    public vibrateShort(param: any = {}): void {
        cc.log('短震动');
    }

    public setOnShowType(t: ONSHOW_TYPE): void {
        cc.log('set onShowType', t);
    }

    public setVideoType(t: VIDEO_TYPE): void {
        cc.log('set videoType', t);
    }

    public showBannerAd(): void {
        cc.log('showBannerAd');
    }

    public hideBannerAd(): void {
        cc.log('hideBannerAd');
    }

    public refreshBannerAd(): void {
        cc.log('refreshBannerAd');
    }

    public showInterstitialAd(): void {
        cc.log('showInterstitialAd');
    }

    public showCustomAd(): void {
        cc.log('showCustomAd');
    }

    public hideCustomAd(): void {
        cc.log('hideCustomAd');
    }

}

export default new PlatformDefault();