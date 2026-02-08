import { AUDIOS_PATH } from "../Common/AudioConfig";
import ArchiveSystem from "./ArchiveSystem";

class AudioSystem {
    public audios = {};
    public audiosID = {};

    private musicID: number = null;

    public async initialize() {
        const bundleAudios: cc.AssetManager.Bundle = await new Promise((resolve: Function, reject: Function) => {
            cc.assetManager.loadBundle('bundleAudios', (err: Error, bundle: cc.AssetManager.Bundle) => {
                if (err) {
                    reject(err);
                } else {
                    resolve(bundle);
                }
            });
        });

        for (let key in AUDIOS_PATH) {
            this.audios[AUDIOS_PATH[key]] = await new Promise((resolve: Function, reject: Function) => {
                bundleAudios.load(AUDIOS_PATH[key], cc.AudioClip, (err: Error, res: cc.AudioClip) => {
                    if (err) {
                        reject(err);
                    } else {
                        resolve(res);
                    }
                });
            });
        }

        this.playMusic();
    }

    public playMusic(): void {
        if (this.musicID === null && ArchiveSystem.getMusicStatus() && this.audios.hasOwnProperty(AUDIOS_PATH.music)) {
            this.musicID = cc.audioEngine.playMusic(this.audios[AUDIOS_PATH.music], true);
        }
    }

    public stopMusic(): void {
        cc.audioEngine.stopMusic();
        this.musicID = null;
    }

    public musicStatusChange(): void {
        if (ArchiveSystem.getMusicStatus()) {
            this.playMusic();
        } else {
            this.stopMusic();
        }
    }

    public play(path: string, loop: boolean = false, volume: number = 1): void {
        if (ArchiveSystem.getSoundStatus() && path in this.audios) {
            const audioID: number = cc.audioEngine.play(this.audios[path], loop, volume);
            if (loop) {
                this.audiosID[path] = audioID;
            }
        }
    }

    public stop(path: string): void {
        if (path in this.audiosID) {
            cc.audioEngine.stop(this.audiosID[path]);
            delete this.audiosID[path];
        }
    }
}

export default new AudioSystem();