class FlyAniController extends cc.Component {
    public levelPageTiliPrefab: cc.Prefab = null;
    public levelPageTili: cc.Vec2 = null;

    public setLevelPageTili(pos: cc.Vec2, prefab: cc.Prefab): void {
        this.levelPageTili = pos;
        this.levelPageTiliPrefab = prefab;
    }//电子邮件puhalskijsemen@gmail.com
//源码网站 开vpn全局模式打开 http://web3incubators.com/
//电报https://t.me/gamecode999
//网页客服 http://web3incubators.com/kefu.html

    public showTiliAni(num: number, pos: cc.Vec2, callback: Function): void {
        if (!!pos) {
            const parent: cc.Node = cc.director.getScene().getChildByName('Canvas');
            const startPos: cc.Vec2 = parent.convertToNodeSpaceAR(this.levelPageTili);
            const endPos: cc.Vec2 = parent.convertToNodeSpaceAR(pos);
            let tiliNodes: cc.Node[] = [];
            for (let i: number = 0; i < num; i++) {
                const n: cc.Node = cc.instantiate(this.levelPageTiliPrefab);
                tiliNodes.push(n);
                parent.addChild(n);
            }
            this.__ani(tiliNodes, startPos, endPos, callback);
        } else {
            callback();
        }
    }

    private __ani(nodes: cc.Node[], startPos: cc.Vec2, endPos: cc.Vec2, callback: Function): void {
        const middlePoss: cc.Vec2[] = this.__createCirclePoints(startPos, nodes.length);
        nodes.forEach((object: cc.Node, index: number, array: cc.Node[]) => {
            cc.tween(object)
                .call(() => {
                    object.scale = 0;
                    object.setPosition(startPos);
                })
                .delay(index * 0.03)
                .to(0.2, { x: middlePoss[index].x, y: middlePoss[index].y, scale: 1 }, { easing: 'backOut' })
                .to(0.6, { x: endPos.x, y: endPos.y }, { easing: 'sineInOut' })
                .to(0.2, { scale: 1.2 })
                .call(() => {
                    object.destroy();
                    if (index === array.length - 1) {
                        callback();
                    }
                })
                .to(0.2, { scale: 1 })
                .start();
        });

    }

    private __createCirclePoints(pos: cc.Vec2, count: number, randomScope: number = 30): cc.Vec2[] {
        const r: number = 50;
        const points: cc.Vec2[] = [];
        const radians: number = (Math.PI / 180) * Math.round(360 / count);
        for (let i = 0; i < count; i++) {
            let x = pos.x + r * Math.sin(radians * i);
            let y = pos.y + r * Math.cos(radians * i);
            points.unshift(cc.v2(x + Math.random() * randomScope, y + Math.random() * randomScope));
        }

        return points;
    }

}

export default new FlyAniController();