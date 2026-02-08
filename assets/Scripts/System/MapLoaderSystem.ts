import { MAP_BUNDLES_LIST } from "../Common/Constant";

class MapLoaderSystem {
    public mapBundleStatus: any = {};

    public initialize() {
        for (let key in MAP_BUNDLES_LIST) {
            this.mapBundleStatus[key] = false;
            cc.assetManager.loadBundle(
                key
                , null
                , (e: Error, b: cc.AssetManager.Bundle) => {
                    if (e) {
                        cc.log('加载失败');
                    } else {
                        this.mapBundleStatus[key] = true;
                    }
                }
            );
        }
    }
}


export default new MapLoaderSystem();