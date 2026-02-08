/**
 * 配置常量
 */
export const STATIC_CONFIG = {
    /** 数据格式版本 */
    DATA_VERSION: '1.2.0',
    /** 瞄准镜的碰撞体标签 */
    AIM_COLLIDER_TAG: 9999,
    /** 遮挡物的碰撞体标签 */
    AIM_BLOCK_COLLIDER_TAG: 10001,
    /** 角色的默认瞄准状态（只能是0） */
    AIM_DEFAULT_STATUS: 0,
    /** 体力总数 */
    LIVE_FULL_AMOUNT: 5,
    /** 每次消耗体力 */
    LIVE_COST_ONCE: 1,
    /** 无尽模式每次消耗体力 */
    LIVE_COST_ONCE_ENDLESS: 1,
    /** endless每局消耗金币 */
    COIN_COST_ONCE_ENDLESS: 100,
    /** endless解锁消耗金币 */
    COIN_COST_UNLOCK_ENDLESS: 500,
    /** 每点体力恢复耗时(毫秒) */
    LIVE_REFILL_TIME: 300000,
}


/** 事件派发器的名称 */
export enum EVENTEMITTER_NAME {

}


/** 自定义事件的名称（公共） */
export enum CUSTOM_EVENT_NAME {
    /** 显示游戏页 */
    GAME_START = 'GAME_START',
    /** 任务开始 */
    MISSION_START = 'MISSION_START',
    /** 游戏结束 */
    GAME_OVER = 'GAME_OVER',
    /** 显示结算页 */
    SHOW_FINAL_PAGE = 'SHOW_FINAL_PAGE',
    /** 开一枪 */
    TAKE_A_SHOT = 'TAKE_A_SHOT',
    /** 打死一个人 */
    HIT_A_ROLE = 'HIT_A_ROLE',
    /** 触发动画事件 */
    ANI_SET_EVENT = 'ANI_SET_EVENT',
    /** 完成成就 */
    ACHIEVEMENT_COMPLETED = 'ACHIEVEMENT_COMPLETED',

    /** 游戏存档更新 */
    GAME_INFO_UPDATED = 'GAME_INFO_UPDATED',
    /** 分享成功获得体力 */
    SHARE_SUCCESS_ENERGY = 'SHARE_SUCCESS_ENERGY',
    /** 视频成功获得体力 */
    VIDEO_SUCCESS_ENERGY = 'VIDEO_SUCCESS_ENERGY',
    /** 分享成功获得金币 */
    SHARE_SUCCESS_COIN = 'SHARE_SUCCESS_COIN',
    /** 视频成功获得金币 */
    VIDEO_SUCCESS_COIN = 'VIDEO_SUCCESS_COIN',
    /** 视频成功解锁无尽关卡 */
    VIDEO_SUCCESS_UNLOCK_ENDLESS = 'VIDEO_SUCCESS_UNLOCK',
    /** 视频成功补满体力 */
    VIDEO_SUCCESS_ENERGYFULL = 'VIDEO_SUCCESS_ENERGYFULL',

    /** 循环角色触发事件 */
    ROLE_AROUND = 'ROLE_AROUND',

    /** 开镜按钮点击 */
    SCOPE_BUTTON_CLICK = 'SCOPE_BUTTON_CLICK',
    /** 更新杀敌数 */
    UPDATE_KILLNUM = 'UPDATE_KILLNUM',

    /** 开始任务的引导 */
    MISSION_START_GUIDANCE = 'MISSION_START_GUIDANCE',
    /** 成就提醒 */
    SHOW_GUIDANCE_2 = 'SHOW_GUIDANCE_2',
    /** 成就提醒 */
    SHOW_GUIDANCE_5 = 'SHOW_GUIDANCE_5',
    /** 显示选关镜头 */
    SHOW_LEVEL_GUIDANCE = 'SHOW_LEVEL_GUIDANCE',
    /** 瞄准一个敌人 */
    ON_AIMED = 'ON_AIMED',
    /** 引导点击枪支商店 */
    GUNSHOP_GUIDANCE_CLICK = 'GUNSHOP_GUIDANCE_CLICK',

    /** 选中一个章节 */
    CHAPTER_SELECTED = 'CHAPTER_SELECTED',
    /** 返回章节选择页面 */
    BACK_TO_CHAPTER = 'BACK_TO_CHAPTER',
    /** 玩家被打 */
    PLAYER_ON_HIT = 'PLAYER_ON_HIT',
    /** 站立射击 */
    STAND_SHOOT = 'STAND_SHOOT',
}


/** 自定义事件的名称（局部） */
export enum ROLE_INNER_EVENT_NAME {
    /** 被瞄准 */
    UNDER_AIMED = 'UNDER_AIMED',
    /** 移除瞄准 */
    OUT_OF_AIMED = 'OUT_OF_AIMED',
    /** 死亡 */
    SELF_DIE = 'SELF_DIE',

    /** 针对杀手和人质 */
    KILLED_SELF = 'KILLED_SELF',
    /** 被惊吓 */
    SELF_ALARMED = 'SELF_ALARMED',
}


/** 角色动作类型（针对循环运动角色） */
export enum ROLE_AROUND_STATUS {
    STOP_LEFT = 'STOP_LEFT',
    STOP_RIGHT = 'STOP_RIGHT',
    START_LEFT = 'START_LEFT',
    START_RIGHT = 'START_RIGHT',
}



export enum ROLE_TAG_TYPE {
    TARGET = 0b0001,
    HOSTAGE = 0b0010,
}


/** 角色状态 */
export enum ROLE_STATUS {
    /** 初始化的正常状态 */
    IS_NORMAL = 0b0001,
    /** 被惊吓 */
    IS_ALARMED = 0b0010,
    /** 被打死的状态 */
    IS_DEAD = 0b0100,
}


/**角色类型 */
export enum ROLE_TYPE {
    ROLE_COMMON,
    ROLE_DOUBLE,
    ROLE_WALK_AROUND,
    ROLE_WALK_CIRCLE,
    ROLE_PLOT,
    ROLE_ENDLESS_AK47,
    ROLE_SNIPER,
    ROLE_STAND_SHOOTER,
    ROLE_BOMB,
}


/**特殊关卡序号 */
export const SPECIAL_LEVLE_ITEM = {
    COMING_SOON: 10001,
    ENDLESS: 10002,
}


/** 过关状态 */
export const LEVEL_RESULT_STATUS = {
    PASS: 0b0100,
    TIME_LIMIT: 0b0010,
    ACHIEVEMENT_COMPLETED: 0b0001,
}


/** 成就击杀顺序 */
export enum ACHIEVEMENT_ORDER {
    first,
    second,
    third,
}


/**动画触发事件的名称 */
export enum ROLE_EVENT_NAME {
    TALKING_AFRAID_BERET_DIE = 0,
    PSICOSE_KILLING = 1,
    TALKING_IRRITATED_JUMPING_GROUND = 2,
    MENACER_KILLING = 3,
    MENACER_SHOOTING = 4,
    SNIPER_SHOOT = 5,
    STAND_SHOOT_1 = 6,
    STAND_SHOOT_1_2 = 7,
    BOOM = 8,
    AK_SHOOT_1 = 9,
    AK_SHOOT_2 = 10,
    AK_SHOOT_3 = 11,
}


/** Scene的名称 */
export const SCENES_NAME = {
    /** 主页 */
    MainScene: 'Scenes/MainScene',
    /** 选关页面 */
    LevelScene: 'Scenes/LevelScene',
    /**描述页面 */
    MissionDescribeScene: 'Scenes/MissionDescribeScene',
    /** 游戏页面 */
    GameScene: 'Scenes/GameScene',
    /** 结算页面 */
    MissionResultScene: 'Scenes/MissionResultScene',
    // /** 无尽结算页 */
    // MissionResultEndlessScene: 'Scenes/MissionResultEndlessScene',
}


/** 动态加载的预制体路径 */
export const PREFAB_NAME = {
    /** 引导遮罩 */
    GuidanceMask: 'prefabs/GuidanceMask',
    /** 引导遮罩（方块） */
    GuidanceMask2: 'prefabs/GuidanceMask2',
    /** 商店 */
    GunShop: 'prefabs/GunShop',
    /** 体力不足 */
    LackOfEnergyCoin: 'prefabs/LackOfEnergyCoin',
    // /** 无尽关卡解锁页面 */
    // EndlessUnlock: 'prefabs/EndlessUnlock',
    /** 流血动画 */
    bleeding: 'prefabs/bleeding',
    /** 爆炸动画 */
    boom: 'prefabs/boom',
}


/** onShow 类型 */
export enum ONSHOW_TYPE {
    getEnergy,
    getCoin,
    getCoinPlus,
}

/** 视频广告奖励类型 */
export enum VIDEO_TYPE {
    getEnergy,
    getCoin,
    getCoinPlus,
    unlockEndless,
}


export enum REWARD_TYPE {
    energy,
    coin,
}


/** 地图bundle列表 */
export const MAP_BUNDLES_LIST = {
    bundleMap_1: [1, 2, 3, 4, 5],
    bundleMap_2: [
        6, 7, 8, 9, 10, 11, 12, 13, 14, 15,
        16, 17, 18, 19, 20, 21, 22, 23, 24, 25
    ],
    bundleMap_3: [
        26, 27, 28, 29, 30,
        31, 32, 33, 34, 35, 36, 37, 38, 39, 40,
        41, 42, 43, 44, 45, 46, 47, 48, 49, 50
    ],
}


/** 帧动画名称 */
export enum ANIMATION_NUMBER {
    defaultNull = 1000,
    _000_jumping_ground_pre = 0,
    _001_standing = 1,
    _002_dying_knees = 2,
    _003_running_desperate_pre = 3,
    _004_running_desperate = 4,
    _005_dying_fallback = 5,
    _006_running_desperate_back_pre = 6,
    _007_running_desperate_back = 7,
    _008_talking = 8,
    _009_talking_bluecap = 9,
    _010_dying_fallback_bluecap = 10,
    _011_running_desperate_back_bluecap_pre = 11,
    _012_running_desperate_back_bluecap = 12,
    _013_assassin_shoot = 13,
    _014_assassin_walking = 14,
    _015_car_dying = 15,
    _016_desperate_president = 16,
    _017_dying_assassin = 17,
    _018_dying_driver = 18,
    _019_dying_et_criminal = 19,
    _020_dying_fallback_ak47 = 20,
    _021_dying_fallback_ak47_south = 21,
    _022_dying_fallback_ak47_south_b = 22,
    _023_dying_fallback_beret = 23,
    _024_dying_fallback_cellphone = 24,
    _025_dying_fallback_country = 25,
    _026_dying_fallback_lincoln = 26,
    _027_dying_fallback_psicose = 27,
    _028_dying_fallback_psy_woman = 28,
    _029_dying_fallback_sniper_berret = 29,
    _030_dying_fallback_suitcase = 30,
    _031_dying_fallback_sunglasses = 31,
    _032_dying_fallback_woman_psicose = 32,
    _033_dying_knees_country = 33,
    _034_dying_knees_irritated = 34,
    _035_dying_knees_lincoln = 35,
    _036_dying_knees_lincoln_spectator = 36,
    _037_dying_knees_sunglasses = 37,
    _038_dying_knees_woman_psicose = 38,
    _039_dying_president = 39,
    _040_jogging = 40,
    _041_killing_psicose = 41,
    _042_walking = 42,
    _043_jumping_ground = 43,
    _044_talking_afraid_beret = 44,
    _045_talking_irritated = 45,
    _046_dancing_a_psy = 46,
    _047_dying_fallback_psy = 47,
    _048_running_psy_pre = 48,
    _049_running_psy = 49,
    _050_dancing_a_psy_woman = 50,
    _051_running_psy_woman_pre = 51,
    _052_running_psy_woman = 52,
    _053_standing_cellphone = 53,
    _054_standing_ak47 = 54,
    _055_walking_psicose = 55,
    _056_woman_psicose = 56,
    _057_walking_suitcase = 57,
    _058_running_desperate_back_suitcase_pre = 58,
    _059_running_desperate_back_suitcase = 59,
    _060_menacing_hostage = 60,
    _061_dying_hostage_and_menacer = 61,
    _062_dying_hostage_by_menacer = 62,
    _063_dying_hostage_by_player = 63,
    _064_dying_menacer = 64,
    _065_walking_ak47_south = 65,
    _066_walking_ak47_south_b = 66,
    _067_standing_sniper_beret = 67,
    _068_shooting_sniper_beret = 68,
    _069_woman_jogging = 69,
    _070_running_desperate_woman_pre = 70,
    _071_running_desperate_woman = 71,
    _072_dying_fallback_woman = 72,
    _073_walking_lennon = 73,
    _074_dying_fallback_lennon = 74,
    _075_running_desperate_lennon_pre = 75,
    _076_running_desperate_lennon = 76,
    _077_standing_country = 77,
    _078_running_desperate_back_country_pre = 78,
    _079_running_desperate_back_country = 79,
    _080_walking_country = 80,
    _081_running_desperate_country_pre = 81,
    _082_running_desperate_country = 82,
    _083_running_desperate_sunglasses = 83,
    _084_running_desperate_sunglasses_pre = 84,
    _085_walking_sunglasses = 85,
    _086_standing_sunglasses = 86,
    _087_shooting = 87,
    _088_bomberman_dying = 88,
    _089_bomberman_exploding = 89,
    _090_bomberman_walk = 90,
    _091_walking_woman = 91,
    _092_walking_ak47 = 92,
    _093_waving_president = 93,
    _094_shooting_ak47 = 94,
    _095_running_desperate_back_ak47_pre = 95,
    _096_running_desperate_back_ak47 = 96,
}