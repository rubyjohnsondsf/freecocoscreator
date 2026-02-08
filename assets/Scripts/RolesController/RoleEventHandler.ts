import getEventEmiter from "../Libraries/EventEmitter";
import { CUSTOM_EVENT_NAME, ROLE_INNER_EVENT_NAME, ROLE_EVENT_NAME } from "../Common/Constant";
import { AUDIOS_PATH } from "../Common/AudioConfig";
import AudioSystem from "../System/AudioSystem";

const { ccclass, property } = cc._decorator;
enum REACTION_TYPEP {
    default,
    die,
    alarmed,
}

@ccclass
export default class RoleEventHandler extends cc.Component {

    @property({ type: [cc.Enum(ROLE_EVENT_NAME)] })
    eventsEmit: number[] = [];

    @property({ type: [cc.Enum(ROLE_EVENT_NAME)] })
    eventsOn: number[] = [];

    @property({ type: cc.Enum(REACTION_TYPEP) })
    reactionType: REACTION_TYPEP = REACTION_TYPEP.default;


    public start() {
        getEventEmiter().on(CUSTOM_EVENT_NAME.ANI_SET_EVENT, this.__eventsHandler, this);
    }


    public onDisable() {
        getEventEmiter().targetOff(this);
    }


    private __eventsHandler(e: string): void {
        if (this.eventsOn.includes(ROLE_EVENT_NAME[e]) && e in this) {
            this[e]();
        }
    }

    public emitAniEvent(...param: string[]): void {
        param.forEach((v: string) => {
            if (this.eventsEmit.includes(ROLE_EVENT_NAME[v])) {
                getEventEmiter().emit(CUSTOM_EVENT_NAME.ANI_SET_EVENT, v);
            }
        });
    }


    public TALKING_AFRAID_BERET_DIE(): void {
        AudioSystem.play(AUDIOS_PATH.revolver);
        this.node.emit(ROLE_INNER_EVENT_NAME.SELF_DIE);
        getEventEmiter().emit(CUSTOM_EVENT_NAME.GAME_OVER, 0);
    }


    public TALKING_IRRITATED_JUMPING_GROUND(): void {
        getEventEmiter().emit(CUSTOM_EVENT_NAME.GAME_OVER, 0);
    }


    public PSICOSE_KILLING(): void {
        this.node.emit(ROLE_INNER_EVENT_NAME.SELF_DIE, () => {
            AudioSystem.play(AUDIOS_PATH.psicose_woman);
            getEventEmiter().emit(CUSTOM_EVENT_NAME.GAME_OVER, 0);
        });
    }


    public MENACER_KILLING(): void {
        this.node.emit(ROLE_INNER_EVENT_NAME.KILLED_SELF);
    }

    public MENACER_SHOOTING(): void {
        AudioSystem.play(AUDIOS_PATH.revolver);
        getEventEmiter().emit(CUSTOM_EVENT_NAME.GAME_OVER, 0);
    }

    public SNIPER_SHOOT_SELF(): void {
        AudioSystem.play(AUDIOS_PATH.tiro_9_menor, false, 0.7);
        getEventEmiter().emit(CUSTOM_EVENT_NAME.PLAYER_ON_HIT);
    }

    public SNIPER_SHOOT(): void {
        switch (this.reactionType) {
            case REACTION_TYPEP.alarmed: {
                this.node.emit(ROLE_INNER_EVENT_NAME.SELF_ALARMED);
                break;
            }

            case REACTION_TYPEP.die: {
                this.node.emit(ROLE_INNER_EVENT_NAME.SELF_DIE, () => {
                    getEventEmiter().emit(CUSTOM_EVENT_NAME.GAME_OVER, 0);
                });
                break;
            }
        }
    }

    public STAND_SHOOT_SELF(): void {
        getEventEmiter().emit(CUSTOM_EVENT_NAME.STAND_SHOOT);
    }

    public STAND_SHOOT_1(): void {
        switch (this.reactionType) {
            case REACTION_TYPEP.die: {
                AudioSystem.play(AUDIOS_PATH.revolver);
                this.node.emit(ROLE_INNER_EVENT_NAME.SELF_DIE, () => {
                    getEventEmiter().emit(CUSTOM_EVENT_NAME.GAME_OVER, 0);
                });
                break;
            }

            case REACTION_TYPEP.alarmed: {
                this.node.emit(ROLE_INNER_EVENT_NAME.SELF_ALARMED);
            }
        }
    }

    public STAND_SHOOT_1_2(): void {
        switch (this.reactionType) {
            case REACTION_TYPEP.die: {
                AudioSystem.play(AUDIOS_PATH.revolver);
                this.node.emit(ROLE_INNER_EVENT_NAME.SELF_DIE, () => {
                    getEventEmiter().emit(CUSTOM_EVENT_NAME.GAME_OVER, 0);
                });
                break;
            }

            case REACTION_TYPEP.alarmed: {
                this.node.emit(ROLE_INNER_EVENT_NAME.SELF_ALARMED);
            }
        }
    }

    public BOOM_SELF(): void {
        AudioSystem.play(AUDIOS_PATH.bomberman_explosion);
    }

    public BOOM(): void {
        switch (this.reactionType) {
            case REACTION_TYPEP.die: {
                this.node.emit(ROLE_INNER_EVENT_NAME.SELF_DIE, () => {
                    getEventEmiter().emit(CUSTOM_EVENT_NAME.GAME_OVER, 0);
                });
                break;
            }

            case REACTION_TYPEP.alarmed: {
                this.node.emit(ROLE_INNER_EVENT_NAME.SELF_ALARMED);
            }
        }
    }

    public AK_SHOOT_SELF(): void {
        AudioSystem.play(AUDIOS_PATH.ak47_varios_tiros);
    }


    public AK_SHOOT_1(): void {
        this.node.emit(ROLE_INNER_EVENT_NAME.SELF_DIE, () => {
            getEventEmiter().emit(CUSTOM_EVENT_NAME.GAME_OVER, 0);
        });
    }


    public AK_SHOOT_2(): void {
        this.node.emit(ROLE_INNER_EVENT_NAME.SELF_DIE, () => {
            getEventEmiter().emit(CUSTOM_EVENT_NAME.GAME_OVER, 0);
        });
    }


    public AK_SHOOT_3(): void {
        this.node.emit(ROLE_INNER_EVENT_NAME.SELF_DIE, () => {
            getEventEmiter().emit(CUSTOM_EVENT_NAME.GAME_OVER, 0);
        });
    }
}
