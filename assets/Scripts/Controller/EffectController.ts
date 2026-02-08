class EffectController {
    public tweenScale(n: cc.Node, rate: number = 0.9): cc.Tween {
        const t: number = 0.2;
        const action = cc.tween()
            .to(t, { scale: n.scale * rate })
            .to(t, { scale: n.scale })
            .to(t, { scale: n.scale * rate })
            .to(t, { scale: n.scale })
            .delay(0.5);
        return cc.tween(n)
            .then(action)
            .repeatForever()
            .start();
    }
}

export default new EffectController();
