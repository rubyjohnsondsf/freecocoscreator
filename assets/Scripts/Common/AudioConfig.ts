// const AUDIO_PATH_PRE: string = 'audios/';
const AUDIO_PATH_PRE: string = '';

export const AUDIOS_PATH = {
    achievement: `${AUDIO_PATH_PRE}achievement`,
    ak47_varios_tiros: `${AUDIO_PATH_PRE}ak47_varios_tiros`,
    bomberman_explosion: `${AUDIO_PATH_PRE}bomberman_explosion`,
    // corrida: `${AUDIO_PATH_PRE}corrida`,
    // crowd_cheer_3_maior: `${AUDIO_PATH_PRE}crowd_cheer_3_maior`,
    // crowd_panic: `${AUDIO_PATH_PRE}crowd_panic`,
    gangnamstyle: `${AUDIO_PATH_PRE}gangnamstyle`,
    loading_10_2: `${AUDIO_PATH_PRE}loading_10_2`,
    loading_2: `${AUDIO_PATH_PRE}loading_2`,
    loading_8: `${AUDIO_PATH_PRE}loading_8`,
    mission_accom_alto: `${AUDIO_PATH_PRE}mission_accom_alto`,
    mission_fail_alto: `${AUDIO_PATH_PRE}mission_fail_alto`,
    music: `${AUDIO_PATH_PRE}music`,
    // passo_concreto_5: `${AUDIO_PATH_PRE}passo_concreto_5`,
    psicose_song: `${AUDIO_PATH_PRE}psicose_song`,
    psicose_woman: `${AUDIO_PATH_PRE}psicose_woman`,
    revolver: `${AUDIO_PATH_PRE}revolver`,
    roger_alto: `${AUDIO_PATH_PRE}roger_alto`,
    silenced_sniper: `${AUDIO_PATH_PRE}silenced_sniper`,
    tiro_9_menor: `${AUDIO_PATH_PRE}tiro_9_menor`,
    // visao_noturna_on: `${AUDIO_PATH_PRE}visao_noturna_on`,
    yes_alto: `${AUDIO_PATH_PRE}yes_alto`,

    keyBoardSound: `${AUDIO_PATH_PRE}keyBoardSound`,
};


export const AUDIOS_ENUM = cc.Enum((() => {
    return {
        achievement: 0,
        ak47_varios_tiros: 1,
        bomberman_explosion: 2,
        // corrida: 3,
        // crowd_cheer_3_maior: 4,
        // crowd_panic: 5,
        gangnamstyle: 6,
        loading_10_2: 7,
        loading_2: 8,
        loading_8: 9,
        mission_accom_alto: 10,
        mission_fail_alto: 11,
        music: 12,
        // passo_concreto_5: 13,
        psicose_song: 14,
        psicose_woman: 15,
        revolver: 16,
        roger_alto: 17,
        silenced_sniper: 18,
        tiro_9_menor: 19,
        // visao_noturna_on: 20,
        yes_alto: 21,

        keyBoardSound: 22,
    }
})());