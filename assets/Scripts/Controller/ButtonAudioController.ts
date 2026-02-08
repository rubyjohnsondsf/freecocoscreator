import { AUDIOS_PATH, AUDIOS_ENUM } from "../Common/AudioConfig";
import AudioSystem from "../System/AudioSystem";
//电子邮件puhalskijsemen@gmail.com
//源码网站 开vpn全局模式打开 http://web3incubators.com/
//电报https://t.me/gamecode999
//网页客服 http://web3incubators.com/kefu.html
const { ccclass, property } = cc._decorator;

@ccclass
export default class ButtonAudioSystem extends cc.Component {

    @property({ type: cc.Enum(AUDIOS_ENUM) })
    clickAudio: number = 0;

    @property({ type: [cc.Enum(AUDIOS_ENUM)] })
    randomClickAudio: number[] = [];


    public playSound(): void {
        AudioSystem.play(AUDIOS_PATH[AUDIOS_ENUM[this.clickAudio]]);
    }


    public playRandomSound(): void {
        AudioSystem.play(AUDIOS_PATH[AUDIOS_ENUM[this.randomClickAudio[Math.floor(Math.random() * this.randomClickAudio.length)]]]);
    }
}
