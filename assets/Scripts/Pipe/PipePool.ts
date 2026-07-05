import { _decorator, Component, instantiate, Node, NodePool, Prefab, Vec2, Vec3,director, CCFloat } from 'cc';
import { GameManager } from '../Managers/GameManager';
import { GameState } from '../EnumState/GameState';
import { Pipe } from './Pipe';

const { ccclass, property } = _decorator;

@ccclass('PipePool')
export class PipePool extends Component {

    @property({
        type: Prefab,
        tooltip: 'Pipe Prefeb'
    })
    private pipePrefeb = null

    @property({
        type: Node,
        tooltip: 'Pipe Pool '
    })
    private pipePoolHome = null;

    @property({
        type: Node,
        tooltip: 'Pipe spawn location'
    })
    private pipeSpawnLocation = null;

    @property({
        type: Node,
        tooltip: 'Pipe despawn location'
    })
    private pipeDespawnLocation = null;

    @property({
        tooltip: 'min/max gap between top & bottom pipe'
    })
    private gapSize: Vec2 = new Vec2(100, 200);

    @property({
        tooltip: 'min/max Y position range of top pipe'
    })
    private topHeightDif: Vec2 = new Vec2(100, 200);

    @property({
        type : CCFloat,
        tooltip: 'Duration for each pipe to spawn'
    })
    private pipeSpawnTimer: number = 1.0;

    @property({
        type: CCFloat,
        readonly : true,
        tooltip: 'Current remaining duration for next pipe to spawn'
    })
    private currentPipeSpawnTimer: number;

    private pool = new NodePool;

    private static _instance: PipePool;

    public static get Instance() { return this._instance; }

    onLoad() {
        if (PipePool._instance && PipePool._instance !== this) {
            this.node.destroy();
            return;
        }

        PipePool._instance = this;

        director.addPersistRootNode(this.node);

        this.currentPipeSpawnTimer = this.pipeSpawnTimer;
    }

    start() {
        GameManager.Instance.onChangeState.on('stateChange', this.OnStateChange, this);
    }

    onDestroy() {
        GameManager.Instance.onChangeState.off('stateChange', this.OnStateChange, this);
    }

    update(deltaTime: number) {

        if (GameManager.Instance.CurrentState != GameState.PLAYING) {
            return;
        }

        this.currentPipeSpawnTimer -= deltaTime;
        if (this.currentPipeSpawnTimer <= 0) {
            this.GetPipe();
            this.currentPipeSpawnTimer = this.pipeSpawnTimer;

        }
    }

    private OnStateChange(state: GameState) {

        switch (state) {
            case GameState.STARTGAME:

                break;
            case GameState.PLAYING:
                this.currentPipeSpawnTimer = this.pipeSpawnTimer;
                this.ResetPool();
                break;
            case GameState.GAMEOVER:
                break;
        }
    }

    private InitPool() {
        let initCount = 3;

        for (let i = 0; i < initCount; i++){
            const pipeNode = instantiate(this.pipePrefeb);

            pipeNode.getComponent(Pipe)?.Init(
                this.gapSize,
                this.topHeightDif,
                this.pipeSpawnLocation.position,
                this.pipeDespawnLocation.position
            );

            if (i == 0){
                this.pipePoolHome.addChild(pipeNode);
            }else{
                this.pool.put(pipeNode);
            }
        }
    }

    private GetPipe() {
        let pipeNode: Node;

        if (this.pool.size() > 0) {
            pipeNode = this.pool.get();
        } else {
            pipeNode = instantiate(this.pipePrefeb);
        }

        this.pipePoolHome.addChild(pipeNode);

        let pipe = pipeNode.getComponent(Pipe);

        

        if (pipe) {
            pipe.Init(this.gapSize, this.topHeightDif, this.pipeSpawnLocation.position, this.pipeDespawnLocation.position);
        }

        console.trace("spawn trace");
    }

    private ResetPool() {
        this.pipePoolHome.removeAllChildren();
        this.pool.clear();
        this.InitPool();
    }

    public ReturnToPool(node:Node) {
        node.active = false;
        this.pool.put(node);
    }
}


