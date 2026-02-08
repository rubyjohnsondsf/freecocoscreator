import { PROJECT_CONFIG } from "./ProjectConfig";
import { STATIC_CONFIG } from "./Constant";
//电子邮件puhalskijsemen@gmail.com
//源码网站 开vpn全局模式打开 http://web3incubators.com/
//电报https://t.me/gamecode999
//网页客服 http://web3incubators.com/kefu.html
const GAME_INFO_DEFAULT: IGameInfo = {
    dataVersion: STATIC_CONFIG.DATA_VERSION,
    music: true,
    sound: true,
    lastLoginTime: 0,
    aimNumber: 0,
    coinAmount: 0,
    liveLeft: STATIC_CONFIG.LIVE_FULL_AMOUNT,
    liveUpdateTime: 0,
    aimReceived: [0],
    levelStarInfo: {},
    achievementsInfo: [],
    specialLevelInfo: [],
    chapterUnlockInfo: { 1: 0 },
    endlessStars: 0,
    needFailGuide: true,
    needWindGuide: true,
    needDistanceGuide: true,
};

class Archive {
    public createUserID(): string {
        let userID = cc.sys.localStorage.getItem(`${PROJECT_CONFIG.appID}_userID`);
        if (!userID) {
            let fullString: string = `0123456789abcdef`;
            userID = '';
            for (let i: number = 0; i < 16; i++) {
                userID += fullString[Math.floor(Math.random() * fullString.length)];
            }
            cc.sys.localStorage.setItem(`${PROJECT_CONFIG.appID}_userID`, userID);
        }
        return userID;
    }


    public createGameInfo(userID: string): IGameInfo {
        let gameInfoArchive: string = cc.sys.localStorage.getItem(`${PROJECT_CONFIG.appID}_${userID}_gameInfo`);
        if (!gameInfoArchive || !gameInfoArchive.includes('dataVersion')) {
            return GAME_INFO_DEFAULT;
        } else {
            return Object.assign(GAME_INFO_DEFAULT, JSON.parse(gameInfoArchive));
        }
    }
}

export default new Archive();
