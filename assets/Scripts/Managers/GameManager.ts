import { _decorator, CCInteger, Component, Node, input, Input, EventKeyboard, KeyCode, Contact2DType, Collider2D, IPhysics2DContact, EventTarget, Enum, director } from 'cc';
import { GameState } from '../EnumState/GameState';

const { ccclass, property } = _decorator;

@ccclass('GameManager')
export class GameManager extends Component {

    @property({
        type: CCInteger
    })
    private speed: number = 300;

    @property({
        type: CCInteger,
    })
    private pipeSpeed: number = 200;

    private static _instance: GameManager;

    public static get Instance() { return this._instance; }

    public onChangeState = new EventTarget();

    public onBirdDeath = new EventTarget();

    @property({
        type: CCInteger,
        readonly: true
    })
    private state: number = GameState.STARTGAME;

    public get CurrentState(): GameState {
        return this.state as GameState;
    }

    public get GameSpeed(): number {
        return this.speed;
    }

    public get PipeSpeed(): number {
        return this.pipeSpeed;
    }

    ChangeState(newState: GameState) {
        if (this.state == newState) return;

        this.state = newState;
        this.onChangeState.emit('stateChange', newState);
    }

    onLoad() {

        if (GameManager._instance && GameManager._instance !== this) {
            this.node.destroy();
            return;
        }

        GameManager._instance = this;

        director.addPersistRootNode(this.node);

        this.initListener();
    }

    start() {
        this.onBirdDeath.on('birdDied', this.GameOver, this);
    }

    onDestroy() {
        this.onBirdDeath.off('birdDied', this.GameOver, this);
    }

    update(deltaTime: number) {

    }

    private initListener() {

        input.on(Input.EventType.TOUCH_START, () => {
            if (this.CurrentState != GameState.PLAYING) {
                this.StartGame();
            }
        })
    }

    private StartGame() {
        this.ChangeState(GameState.PLAYING);
    }

    private GameOver() {
        this.ChangeState(GameState.GAMEOVER);
    }
}


