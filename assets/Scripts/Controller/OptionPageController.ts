import AudioSystem from "../System/AudioSystem";
import ArchiveSystem from "../System/ArchiveSystem";

const { ccclass, property } = cc._decorator;

@ccclass
export default class OptionPageController extends cc.Component {
    @property(cc.Sprite)
    musicBtn: cc.Sprite = null;

    @property(cc.Sprite)
    soundBtn: cc.Sprite = null;

    @property([cc.SpriteFrame])
    onAndOff: cc.SpriteFrame[] = [];

    public onLoad() {
        this.musicBtn.spriteFrame = this.onAndOff[+ArchiveSystem.getMusicStatus()];
        this.soundBtn.spriteFrame = this.onAndOff[+ArchiveSystem.getSoundStatus()];
    }


    public changeMusicStatus(): void {
        ArchiveSystem.setMusicStatus(!ArchiveSystem.getMusicStatus());
        this.musicBtn.spriteFrame = this.onAndOff[+ArchiveSystem.getMusicStatus()];
        AudioSystem.musicStatusChange();
    }

    public changeSoundStatus(): void {
        ArchiveSystem.setSoundStatus(!ArchiveSystem.getSoundStatus());
        this.soundBtn.spriteFrame = this.onAndOff[+ArchiveSystem.getSoundStatus()];
    }

    public back(): void {
        this.node.active = false;
    }
}
