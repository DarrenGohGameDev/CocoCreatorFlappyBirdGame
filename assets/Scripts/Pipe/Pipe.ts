import { _decorator, Component, Node, Vec3, screen, find, UITransform, Vec2 } from 'cc';
import { GameManager } from '../Managers/GameManager';
import { GameState } from '../EnumState/GameState';
import { ScoreManager } from '../Managers/ScoreManager';
import { PipePool } from './PipePool';
const { ccclass, property } = _decorator;

const random = (min, max) => {
    return Math.random() * (max - min) + min;
};

@ccclass('Pipe')
export class Pipe extends Component {

    @property({
        type: Node,
        tooltip: 'Top Pipe'
    })
    private topPipe: Node;

    @property({
        type: Node,
        tooltip: 'Bot Pipe'
    })
    private botPipe: Node;

    @property({
        tooltip: 'Gap for spawning and despawining pipe'
    })
    private SpawnAndDespawningGap: Vec2 = new Vec2(100,100);

    private tempStartLocationTop: Vec3 = new Vec3(0, 0, 0);

    private tempStartlocationBot: Vec3 = new Vec3(0, 0, 0);

    private pipeSpeed: number;
    private tempSpeed: number;

    private pipeWidth: number;

    private isPass: boolean;

    private pipeDespawnLocation: Vec3 = new Vec3(0, 0, 0);

    onLoad() {

        this.pipeSpeed = GameManager.Instance.PipeSpeed;
    }

    public Init(gapBetweenPipe: Vec2, topPipe: Vec2, pipeStartLocation: Vec3, pipeEndLocation: Vec3) {
        this.isPass = false;

        this.node.active = true;

        this.tempStartLocationTop.x = pipeStartLocation.x;
        this.tempStartlocationBot.x = pipeStartLocation.x;

        this.pipeDespawnLocation = pipeEndLocation;

        this.pipeWidth = this.topPipe.getComponent(UITransform).width * this.topPipe.getScale().x;

        let gap = random(gapBetweenPipe.x, gapBetweenPipe.y); 
        let topHeight = random(topPipe.x, topPipe.y);

        this.tempStartLocationTop.y = topHeight;
        this.tempStartlocationBot.y = -(topHeight - gap);

        this.topPipe.setPosition(this.tempStartLocationTop);
        this.botPipe.setPosition(this.tempStartlocationBot);
    }

    start() {

    }

    update(deltaTime: number) {
        if (GameManager.Instance.CurrentState != GameState.PLAYING)
            return;

        this.tempSpeed = this.pipeSpeed * deltaTime;

        this.tempStartLocationTop = this.topPipe.position;
        this.tempStartlocationBot = this.botPipe.position;

        this.tempStartLocationTop.x -= this.tempSpeed;
        this.tempStartlocationBot.x -= this.tempSpeed;

        this.topPipe.setPosition(this.tempStartLocationTop);
        this.botPipe.setPosition(this.tempStartlocationBot);

        if (this.isPass == false && this.topPipe.position.x <= 0) {
            this.isPass = true;
            ScoreManager.Instance.onPassPipe.emit('passPipe');
        }

        if (this.topPipe.position.x < this.pipeDespawnLocation.x) {
            PipePool.Instance.ReturnToPool(this.node);
        }
    }
}


