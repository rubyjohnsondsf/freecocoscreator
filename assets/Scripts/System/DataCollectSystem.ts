import RunningSystem from "./RunningSystem";

interface IReportIDs {
    10000?: string;
    0: string;
    1: string;
    2: string;
}

function reportUserBehaviorBranchAnalytics(p: any) {
    if (cc.sys.platform === cc.sys.WECHAT_GAME && !!wx.reportUserBehaviorBranchAnalytics) {
        wx.reportUserBehaviorBranchAnalytics(p);
    }
}

function reportLevelAbout(l: number, ids: IReportIDs, et: 1 | 2): void {
    let id: string, dim: string;
    if (l > 10000) {
        if (10000 in ids) {
            id = ids[10000];
            dim = (l % 10000 + 1).toString();
        }
    } else {
        id = ids[Math.floor((l - 1) / 100)];
        dim = (l % 100).toString();
    }
    reportUserBehaviorBranchAnalytics({
        branchId: id,
        branchDim: dim, // 自定义维度(可选)：类型String，取值[1,100]，必须为整数，当上传类型不符时不统计
        eventType: et // 1：曝光； 2：点击
    });
}


class DataCollectSystem extends cc.Component {
    public MainScene: MainScene = new MainScene();
    public LevelSelectScene: LevelSelectScene = new LevelSelectScene();
    public MissionDescribePage: MissionDescribePage = new MissionDescribePage();
    public LackOfEnergyDialog: LackOfEnergyDialog = new LackOfEnergyDialog();
    public LackOfCoinDialog: LackOfCoinDialog = new LackOfCoinDialog();
    public EnergyFullDialog: EnergyFullDialog = new EnergyFullDialog();
    public GunShop: GunShop = new GunShop();
    public LevelSuccessPage: LevelSuccessPage = new LevelSuccessPage();
    public LevelFailPage: LevelFailPage = new LevelFailPage();
    public EndlessUnlockDialog: EndlessUnlockDialog = new EndlessUnlockDialog();
    public EndlessEndPage: EndlessEndPage = new EndlessEndPage();
    public VideoAbout: VideoAbout = new VideoAbout();
}


class MainScene {
    public enter(): void {
        reportUserBehaviorBranchAnalytics({
            branchId: 'BCBgAAoXHx5d1lPAVwp2BC',
            branchDim: "1", // 自定义维度(可选)：类型String，取值[1,100]，必须为整数，当上传类型不符时不统计
            eventType: 1 // 1：曝光； 2：点击
        });
    }

    public start(): void {
        reportUserBehaviorBranchAnalytics({
            branchId: 'BCBgAAoXHx5d1lPAVwp2BD',
            branchDim: "1", // 自定义维度(可选)：类型String，取值[1,100]，必须为整数，当上传类型不符时不统计
            eventType: 2 // 1：曝光； 2：点击
        });
    }
}


class LevelSelectScene {
    public enter(): void {
        reportUserBehaviorBranchAnalytics({
            branchId: 'BCBgAAoXHx5d1lPAVwp2Br',
            branchDim: "1",
            eventType: 1 // 1：曝光； 2：点击
        });
    }

    public back(): void {
        reportUserBehaviorBranchAnalytics({
            branchId: 'BCBgAAoXHx5d1lPAVwp2BB',
            branchDim: "1",
            eventType: 2 // 1：曝光； 2：点击
        });
    }

    public energyPlus(): void {
        reportUserBehaviorBranchAnalytics({
            branchId: 'BCBgAAoXHx5d1lPAVwp2BA',
            branchDim: "1",
            eventType: 2 // 1：曝光； 2：点击
        });
    }

    public gunShop(): void {
        reportUserBehaviorBranchAnalytics({
            branchId: 'BCBgAAoXHx5d1lPAVwp2BH',
            branchDim: "1",
            eventType: 2 // 1：曝光； 2：点击
        });
    }

    public levelSelect(l: number): void {
        reportLevelAbout(
            l
            , {
                10000: 'BCBgAAoXHx5d1lPAVwp2Bs',
                0: 'BCBgAAoXHx5d1lPAVwp2BG',
                1: 'BCBgAAoXHx5d1lPAVwp2Bt',
                2: 'BCBgAAoXHx5d1lPAVwp2Bl',
            }
            , 2
        );
    }
}

class MissionDescribePage {
    public enter(): void {
        reportLevelAbout(
            RunningSystem.getLevelSelected()
            , {
                10000: 'BCBgAAoXHx5d1lPAVwp2B-',
                0: 'BCBgAAoXHx5d1lPAVwp2Bm',
                1: 'BCBgAAoXHx5d1lPAVwp2B6',
                2: 'BCBgAAoXHx5d1lPAVwp2B5',
            }
            , 1
        );
    }

    public start(): void {
        reportLevelAbout(
            RunningSystem.getLevelSelected()
            , {
                10000: 'BCBgAAoXHx5d1lPAVwp2B_',
                0: 'BCBgAAoXHx5d1lPAVwp2B4',
                1: 'BCBgAAoXHx5d1lPAVwp2B7',
                2: 'BCBgAAoXHx5d1lPAVwp2Bk',
            }
            , 2
        );
    }
}

class LackOfEnergyDialog {
    public enter(): void {
        reportUserBehaviorBranchAnalytics({
            branchId: 'BCBgAAoXHx5d1lPAVwp2Bq',
            branchDim: "1",
            eventType: 1 // 1：曝光； 2：点击
        });
    }

    public onClose(): void {
        reportUserBehaviorBranchAnalytics({
            branchId: 'BCBgAAoXHx5d1lPAVwp2BE',
            branchDim: "1",
            eventType: 2 // 1：曝光； 2：点击
        });
    }

    public onShowVideo(): void {
        reportUserBehaviorBranchAnalytics({
            branchId: 'BCBgAAoXHx5d1lPAVwp2BF',
            branchDim: "1",
            eventType: 2 // 1：曝光； 2：点击
        });
    }
}

class LackOfCoinDialog {
    public enter(): void {
        reportUserBehaviorBranchAnalytics({
            branchId: 'BCBgAAoXHx5d1lPAVwp2Bp',
            branchDim: "1",
            eventType: 1 // 1：曝光； 2：点击
        });
    }

    public onClose(): void {
        reportUserBehaviorBranchAnalytics({
            branchId: 'BCBgAAoXHx5d1lPAVwp2Ba',
            branchDim: "1",
            eventType: 2 // 1：曝光； 2：点击
        });
    }

    public onShowVideo(): void {
        reportUserBehaviorBranchAnalytics({
            branchId: 'BCBgAAoXHx5d1lPAVwp2Bb',
            branchDim: "1",
            eventType: 2 // 1：曝光； 2：点击
        });
    }
}

class EnergyFullDialog {
    public enter(): void {
        reportUserBehaviorBranchAnalytics({
            branchId: 'BCBgAAoXHx5d1lPAVwp2AP',
            branchDim: "1",
            eventType: 1 // 1：曝光； 2：点击
        });
    }

    public onClose(): void {
        reportUserBehaviorBranchAnalytics({
            branchId: 'BCBgAAoXHx5d1lPAVwp2AO',
            branchDim: "1",
            eventType: 2 // 1：曝光； 2：点击
        });
    }

    public onShowVideo(): void {
        reportUserBehaviorBranchAnalytics({
            branchId: 'BCBgAAoXHx5d1lPAVwp2AN',
            branchDim: "1",
            eventType: 2 // 1：曝光； 2：点击
        });
    }
}

class GunShop {
    public enter(): void {
        reportUserBehaviorBranchAnalytics({
            branchId: 'BCBgAAoXHx5d1lPAVwp2Bo',
            branchDim: "1", // 自定义维度(可选)：类型String，取值[1,100]，必须为整数，当上传类型不符时不统计
            eventType: 1 // 1：曝光； 2：点击
        });
    }

    public back(): void {
        reportUserBehaviorBranchAnalytics({
            branchId: 'BCBgAAoXHx5d1lPAVwp2BZ',
            branchDim: "1", // 自定义维度(可选)：类型String，取值[1,100]，必须为整数，当上传类型不符时不统计
            eventType: 2 // 1：曝光； 2：点击
        });
    }

    public coinPlus(): void {
        reportUserBehaviorBranchAnalytics({
            branchId: 'BCBgAAoXHx5d1lPAVwp2BY',
            branchDim: "1", // 自定义维度(可选)：类型String，取值[1,100]，必须为整数，当上传类型不符时不统计
            eventType: 2 // 1：曝光； 2：点击
        });
    }

    public buy(n: number): void {
        reportUserBehaviorBranchAnalytics({
            branchId: 'BCBgAAoXHx5d1lPAVwp2Bf',
            branchDim: n.toString(), // 自定义维度(可选)：类型String，取值[1,100]，必须为整数，当上传类型不符时不统计
            eventType: 2 // 1：曝光； 2：点击
        });
    }

    public equip(n: number): void {
        reportUserBehaviorBranchAnalytics({
            branchId: 'BCBgAAoXHx5d1lPAVwp2Be',
            branchDim: n.toString(), // 自定义维度(可选)：类型String，取值[1,100]，必须为整数，当上传类型不符时不统计
            eventType: 2 // 1：曝光； 2：点击
        });
    }
}

class LevelSuccessPage {
    public enter(): void {
        reportLevelAbout(
            RunningSystem.getLevelSelected()
            , {
                0: 'BCBgAAoXHx5d1lPAVwp2Bd',
                1: 'BCBgAAoXHx5d1lPAVwp2By',
                2: 'BCBgAAoXHx5d1lPAVwp2Bz',
            }
            , 1
        );
    }

    public retry(): void {
        reportLevelAbout(
            RunningSystem.getLevelSelected()
            , {
                0: 'BCBgAAoXHx5d1lPAVwp2Bc',
                1: 'BCBgAAoXHx5d1lPAVwp2Bx',
                2: 'BCBgAAoXHx5d1lPAVwp2Bw',
            }
            , 2
        );
    }

    public next(): void {
        reportLevelAbout(
            RunningSystem.getLevelSelected()
            , {
                0: 'BCBgAAoXHx5d1lPAVwp2BT',
                1: 'BCBgAAoXHx5d1lPAVwp2B3',
                2: 'BCBgAAoXHx5d1lPAVwp2B2',
            }
            , 2
        );
    }

    public back(): void {
        reportLevelAbout(
            RunningSystem.getLevelSelected()
            , {
                0: 'BCBgAAoXHx5d1lPAVwp2BS',
                1: 'BCBgAAoXHx5d1lPAVwp2B8',
                2: 'BCBgAAoXHx5d1lPAVwp2B9',
            }
            , 2
        );
    }
}

class LevelFailPage {
    public enter(): void {
        reportLevelAbout(
            RunningSystem.getLevelSelected()
            , {
                0: 'BCBgAAoXHx5d1lPAVwp2Bv',
                1: 'BCBgAAoXHx5d1lPAVwp2AJ',
                2: 'BCBgAAoXHx5d1lPAVwp2AI',
            }
            , 1
        );
    }

    public retry(): void {
        reportLevelAbout(
            RunningSystem.getLevelSelected()
            , {
                0: 'BCBgAAoXHx5d1lPAVwp2BR',
                1: 'BCBgAAoXHx5d1lPAVwp2AK',
                2: 'BCBgAAoXHx5d1lPAVwp2AL',
            }
            , 2
        );
    }

    public back(): void {
        reportLevelAbout(
            RunningSystem.getLevelSelected()
            , {
                0: 'BCBgAAoXHx5d1lPAVwp2BQ',
                1: 'BCBgAAoXHx5d1lPAVwp2B0',
                2: 'BCBgAAoXHx5d1lPAVwp2B1',
            }
            , 2
        );
    }

    public buy(): void {
        reportLevelAbout(
            RunningSystem.getLevelSelected()
            , {
                0: 'BCBgAAoXHx5d1lPAVwp2AM',
                1: 'BCBgAAoXHx5d1lPAVwp2AC',
                2: 'BCBgAAoXHx5d1lPAVwp2AD',
            }
            , 2
        );
    }
}

class EndlessUnlockDialog {
    public enter(): void {
        reportUserBehaviorBranchAnalytics({
            branchId: 'BCBgAAoXHx5d1lPAVwp2Bu',
            branchDim: "1",
            eventType: 1 // 1：曝光； 2：点击
        });
    }

    public onClose(): void {
        reportUserBehaviorBranchAnalytics({
            branchId: 'BCBgAAoXHx5d1lPAVwp2BX',
            branchDim: "1",
            eventType: 2 // 1：曝光； 2：点击
        });
    }

    public coin(): void {
        reportUserBehaviorBranchAnalytics({
            branchId: 'BCBgAAoXHx5d1lPAVwp2BW',
            branchDim: "1",
            eventType: 2 // 1：曝光； 2：点击
        });
    }

    public video(): void {
        reportUserBehaviorBranchAnalytics({
            branchId: 'BCBgAAoXHx5d1lPAVwp2BV',
            branchDim: "1",
            eventType: 2 // 1：曝光； 2：点击
        });
    }
}

class EndlessEndPage {
    public enter(): void {
        reportUserBehaviorBranchAnalytics({
            branchId: 'BCBgAAoXHx5d1lPAVwp2Bg',
            branchDim: "1", // 自定义维度(可选)：类型String，取值[1,100]，必须为整数，当上传类型不符时不统计
            eventType: 1 // 1：曝光； 2：点击
        });
    }

    public back(): void {
        reportUserBehaviorBranchAnalytics({
            branchId: 'BCBgAAoXHx5d1lPAVwp2Bi',
            branchDim: "1", // 自定义维度(可选)：类型String，取值[1,100]，必须为整数，当上传类型不符时不统计
            eventType: 2 // 1：曝光； 2：点击
        });
    }

    public retry(): void {
        reportUserBehaviorBranchAnalytics({
            branchId: 'BCBgAAoXHx5d1lPAVwp2Bh',
            branchDim: "1", // 自定义维度(可选)：类型String，取值[1,100]，必须为整数，当上传类型不符时不统计
            eventType: 2 // 1：曝光； 2：点击
        });
    }
}

class VideoAbout {
    public onShow(v: number): void {
        reportUserBehaviorBranchAnalytics({
            branchId: 'BCBgAAoXHx5d1lPAVwp2Bj',
            branchDim: v.toString(), // 自定义维度(可选)：类型String，取值[1,100]，必须为整数，当上传类型不符时不统计
            eventType: 1 // 1：曝光； 2：点击
        });
    }

    public onComplete(v: number): void {
        reportUserBehaviorBranchAnalytics({
            branchId: 'BCBgAAoXHx5d1lPAVwp2BU',
            branchDim: v.toString(), // 自定义维度(可选)：类型String，取值[1,100]，必须为整数，当上传类型不符时不统计
            eventType: 1 // 1：曝光； 2：点击
        });
    }
}

export default new DataCollectSystem();