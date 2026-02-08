import { SCENES_NAME } from "./Constant";
import { CONTENT_LIST } from "./ContentList";

class Helper extends cc.Component {
    public preloadScenes() {
        // 预加载页面
        cc.director.preloadScene(SCENES_NAME.MissionDescribeScene);
        cc.director.preloadScene(SCENES_NAME.GameScene);
        cc.director.preloadScene(SCENES_NAME.MissionResultScene);
        // cc.director.preloadScene(SCENES_NAME.MissionResultEndlessScene);
    }

    /**
     * 格式化毫秒数为mm:ss
     * @param t 毫秒数
     */
    public timeFormat(t: number): string {
        const mi: string = Math.floor(t / 60).toString().padStart(2, '0');
        const se: string = (t % 60).toString().padStart(2, '0');
        return `${mi}:${se}`;
    }

    public getContent(originalString: string, format?: any): string {
        if (format && originalString) {
            for (let fk in format) {
                originalString = originalString.replace(`{{ ${fk} }}`, format[fk].toString());
            }
        }
        return originalString;
    }


    public *verbatim(s: any) {
        if (!s.hasOwnProperty('length')) {
            return;
        }
        yield* s;
    }


    public labelVerbatim(l: cc.Label, c: string, t: number = 0.05): Promise<any> {
        const f = this.verbatim(c);
        l.string = '';
        return new Promise((resolve: Function, reject: Function) => {
            this.schedule(() => {
                const r = f.next();
                if (r.done) {
                    resolve();
                } else {
                    l.string += r.value;
                }
            }, t, c.length);
        });
    }
}


export default new Helper();