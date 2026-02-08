import { AIM_CONFIG } from "../Common/AimConfig";
import { MISSION_CONFIG, MISSION_CONFIG_SPECIAL } from "../Common/LevelConfig";
import ArchiveSystem from "./ArchiveSystem";
import { ACHIEVEMENT_CONFIG } from "../Common/AchievementConfig";
import { SPECIAL_LEVLE_ITEM } from "../Common/Constant";
import { ChapterConfig } from "../Common/ChapterConfig";

const GAME_DATA_DEFAULT: IGameData = {
    levelSelected: 0,
    chapterSelected: 0,
    aimNumber: 0,
    getEnergyTime: 0,
    getCoinTime: 0,
    isPaused: false,
    hitWrong: false,
    showGuidance: false,
    aimBlocks: [],
};

/**
 * 游戏中数据
 */
class RunningSystem {
    private _initialized: boolean = false;

    public gameData: IGameData = new Proxy(
        GAME_DATA_DEFAULT
        , {
            set: (target: IGameData, key: string, value: any) => {
                if (value !== null && value !== undefined) {
                    target[key] = value;
                }
                return true;
            }
        }
    );


    public initialize(): void {
        this._initialized = true;
        this.resetData({ aimNumber: ArchiveSystem.getAimNumber() });
        cc.log(ArchiveSystem.getLastLoginTime());
        this.gameData.showGuidance = ArchiveSystem.getLastLoginTime() === 0;
        ArchiveSystem.updateLoginTime();
        cc.log(`初始化游戏运行时数据`);
    }


    public resetData({ levelSelected, aimNumber }: { levelSelected?: number, aimNumber?: number } = {}): void {
        this.gameData.levelSelected = levelSelected;
        this.gameData.aimNumber = aimNumber;
        this.gameData.hitWrong = false;
        this.gameData.aimBlocks = [];
    }

    public getInitialzeStatus(): boolean {
        return this._initialized;
    }


    public hitWrong(): void {
        this.gameData.hitWrong = true;
    }

    public getHitWrong(): boolean {
        return this.gameData.hitWrong;
    }

    public getLevelSelected(): number {
        return this.gameData.levelSelected;
    }

    public setLevelSelected(l: number): void {
        this.gameData.levelSelected = l;
    }

    public getChapterSelected(): number {
        return this.gameData.chapterSelected;
    }

    public setChapterSelected(c: number): void {
        this.gameData.chapterSelected = c;
    }

    public getAimConfig(): IAimConfig {
        return AIM_CONFIG[this.gameData.aimNumber];
    }

    public getSilenceStatus(): boolean {
        return AIM_CONFIG[this.gameData.aimNumber].silence;
    }

    public getAimScale(): number {
        return AIM_CONFIG[this.gameData.aimNumber].aimScale;
    }

    public getAimBlocks(): cc.Node[] {
        return this.gameData.aimBlocks;
    }

    public setAimBlock(b: cc.Node): void {
        this.gameData.aimBlocks.push(b);
    }

    public getPauseStatus(): boolean {
        return this.gameData.isPaused;
    }

    public setPauseStatus(s: boolean): void {
        this.gameData.isPaused = s;
    }

    public getGetEnergyTime(): number {
        return this.gameData.getEnergyTime;
    }

    public setGetEnergyTime(t: number): void {
        this.gameData.getEnergyTime = t;
    }

    public getGetCoinTime(): number {
        return this.gameData.getCoinTime;
    }

    public setGetCoinTime(t: number): void {
        this.gameData.getCoinTime = t;
    }

    public getMissionConfig(): IMissionConfig {
        switch (this.getLevelSelected()) {
            case SPECIAL_LEVLE_ITEM.ENDLESS: {
                return MISSION_CONFIG_SPECIAL.filter((v: IMissionConfig) => {
                    return v.id === SPECIAL_LEVLE_ITEM.ENDLESS;
                })[0];
            }

            default: {
                return MISSION_CONFIG.filter((v: IMissionConfig) => {
                    return v.id === this.getLevelSelected();
                })[0];
            }
        }
    }

    public getAchievementConfig(): IAchievementConfig {
        return ACHIEVEMENT_CONFIG.find((v: IAchievementConfig) => {
            return v.id === this.getMissionConfig().id;
        });
    }

    public getChapterConfig(id: number): IChapterConfig {
        return ChapterConfig.filter((v: IChapterConfig) => {
            return v.id === id;
        })[0];
    }

    public getLevelIndex(): number {
        return this.getChapterConfig(this.getChapterSelected()).chapterLevels.indexOf(this.getLevelSelected());
    }

    public getNextLevel(): number {
        const chapterUnlockInfo: number = ArchiveSystem.getChapterUnlockInfo(this.getChapterSelected());
        const cl: number[] = this.getChapterConfig(this.getChapterSelected()).chapterLevels;
        const index: number = cl.indexOf(this.getLevelSelected());
        return cl[index + 1];
    }

    public getGuideStatus(): boolean {
        return this.gameData.showGuidance;
    }

    public setGuideStatus(s: boolean): void {
        this.gameData.showGuidance = s;
    }
}

export default new RunningSystem();