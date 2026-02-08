import { PROJECT_CONFIG } from "../Common/ProjectConfig";
import Archive from "../Common/Archive";
import RunningSystem from "./RunningSystem";
import { STATIC_CONFIG } from "../Common/Constant";

class ArchiveSystem {
    private _gameInfo: IGameInfo;

    public userID: string;
    public gameInfo: IGameInfo;

    public initialize(): void {
        this.userID = Archive.createUserID();
        this._gameInfo = Archive.createGameInfo(this.userID);
        this.__saveGameInfo();

        this.gameInfo = new Proxy(this._gameInfo, {
            set: (target: IGameInfo, key: string, value: any) => {
                target[key] = value;
                this.__saveGameInfo();
                return true;
            },
        });
        cc.log(`初始化存档数据`, this.getLastLoginTime());
    }

    public getMusicStatus(): boolean {
        return this.gameInfo.music;
    }

    public setMusicStatus(s: boolean): void {
        this.gameInfo.music = s;
    }

    public getSoundStatus(): boolean {
        return this.gameInfo.sound;
    }

    public setSoundStatus(s: boolean): void {
        this.gameInfo.sound = s;
    }

    public setLevelInfo(stars: number): void {
        const ls: number = RunningSystem.getLevelSelected();
        const starsGot: number = this.gameInfo.levelStarInfo[ls] || 0;
        this.gameInfo.levelStarInfo[ls] = stars | starsGot;
        this.gameInfo.levelStarInfo = this.gameInfo.levelStarInfo;
    }

    public getLevelInfo(level: number): number {
        return this.gameInfo.levelStarInfo[level];
    }

    public setAchievement(a: IAchievementConfig): void {
        this.gameInfo.achievementsInfo.push(a.id);
        this.gameInfo.achievementsInfo = this.gameInfo.achievementsInfo;
    }

    public getAchievementsInfo(): number[] {
        return this.gameInfo.achievementsInfo;
    }

    public getAimNumber(): number {
        return this.gameInfo.aimNumber;
    }

    public setAimNumber(a: number): void {
        this.gameInfo.aimNumber = a;
    }

    public getAimReceived(): number[] {
        return this.gameInfo.aimReceived;
    }

    public setAimReceived(a: number): void {
        this.gameInfo.aimReceived.push(a);
        this.gameInfo.aimReceived = this.gameInfo.aimReceived;
    }

    public getCoinAmount(): number {
        return this.gameInfo.coinAmount;
    }

    public setCoinAmount(c: number): void {
        this.gameInfo.coinAmount = c;
    }

    public getLiveLeft(): number {
        return this.gameInfo.liveLeft;
    }

    public setLiveLeft(l: number): void {
        this.gameInfo.liveLeft = l <= STATIC_CONFIG.LIVE_FULL_AMOUNT ? l : STATIC_CONFIG.LIVE_FULL_AMOUNT;
    }

    public getLiveUpdateTime(): number {
        return this.gameInfo.liveUpdateTime;
    }

    public setLiveUpdateTime(t?: number): void {
        this.gameInfo.liveUpdateTime = t || Date.now();
    }

    public getSpecialLevelInfo(): number[] {
        return this.gameInfo.specialLevelInfo;
    }

    public setSpecialLevelInfo(s: number[]): void {
        this.gameInfo.specialLevelInfo = s;
    }

    public getEndlessStars(): number {
        return this.gameInfo.endlessStars;
    }

    public setEndlessStars(s: number): void {
        this.gameInfo.endlessStars = s;
    }

    public getLastLoginTime(): number {
        return this.gameInfo.lastLoginTime;
    }

    public updateLoginTime(): void {
        this.gameInfo.lastLoginTime = Date.now();
    }

    public getFailGuidance(): boolean {
        return this.gameInfo.needFailGuide;
    }

    public setFailGuidance(s: boolean): void {
        this.gameInfo.needFailGuide = s;
    }

    public getWindGuidance(): boolean {
        return this.gameInfo.needWindGuide;
    }

    public setWindGuidance(s: boolean): void {
        this.gameInfo.needWindGuide = s;
    }

    public getDistanceGuidance(): boolean {
        return this.gameInfo.needDistanceGuide;
    }

    public setDistanceGuidance(s: boolean): void {
        this.gameInfo.needDistanceGuide = s;
    }

    public getChapterUnlockInfo(): IFakeNumberArray;
    public getChapterUnlockInfo(chapterID: number): number;
    public getChapterUnlockInfo(chapterID?: number): number | IFakeNumberArray {
        if (Number.isFinite(chapterID)) {
            return this.gameInfo.chapterUnlockInfo[chapterID] || 0;
        } else {
            return this.gameInfo.chapterUnlockInfo;
        }
    }

    public setChapterUnlockInfo(index: number): void {
        const cs: number = RunningSystem.getChapterSelected();
        if (index <= this.getChapterUnlockInfo(cs)) return;
        this.gameInfo.chapterUnlockInfo[cs] = index;
        this.gameInfo.chapterUnlockInfo = this.gameInfo.chapterUnlockInfo;
    }

    private __saveGameInfo(): void {
        cc.sys.localStorage.setItem(
            `${PROJECT_CONFIG.appID}_${this.userID}_gameInfo`
            , JSON.stringify(this._gameInfo)
        );
    }
}

export default new ArchiveSystem();