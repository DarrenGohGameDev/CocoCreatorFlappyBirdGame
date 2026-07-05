import { _decorator, Component, Game, Label, Node, director, EventTarget } from 'cc';
import { AudioPlayer } from '../Audio/AudioPlayer';
import { GameManager } from './GameManager';
import { GameState } from '../EnumState/GameState';
const { ccclass, property } = _decorator;

@ccclass('ScoreManager')
export class ScoreManager extends Component {
    @property({
        type: Label
    })
    private highestScoreLabel: Label;

    @property({
        type: Label
    })
    private highScoreLabel: Label;

    @property({
        type: Label
    })
    private startGameUI: Label;

    @property({
        type: Label
    })
    private tryAgainUI: Label;

    @property({
        type: AudioPlayer,
        tooltip : 'Audio player'
    })
    private audioPlayer: AudioPlayer;

    private static _instance: ScoreManager;

    public static get Instance() { return this._instance; }

    public onPassPipe = new EventTarget();

    private maxScore: number = 0;
    private currentScore: number = 0;

    onLoad() {
        this.highestScoreLabel.node.active = false;
        this.HideResults();

        if (ScoreManager._instance && ScoreManager._instance !== this) {
            this.node.destroy();
            return;
        }

        ScoreManager._instance = this;

        director.addPersistRootNode(this.node);
    }

    start() {
        this.onPassPipe.on('passPipe', this.AddScore,this);
        GameManager.Instance.onChangeState.on('stateChange', this.OnStateChange, this);
    }

    onDestroy() {
        this.onPassPipe.off('passPipe', this.AddScore, this);
        GameManager.Instance.onChangeState.off('stateChange', this.OnStateChange, this);
    }

    private OnStateChange(state: GameState) {
        switch (state) {
            case GameState.STARTGAME:
                this.HideResults();
                break;
            case  GameState.PLAYING:
                this.ResetScore();
                this.TurnOnStartGameUI();
                break;
            case GameState.GAMEOVER:
                this.ShowResults();
                break;
        }
    }

    private UpdateScore(num:number) {
        this.currentScore += num;
        this.highestScoreLabel.string = ('' + this.currentScore);
    }

    private ResetScore() {
        this.UpdateScore(-this.currentScore);

        this.HideResults();
    }

    private AddScore() {
        this.UpdateScore(1);
        this.audioPlayer.OnAudioQueue(0);
    }

    private ShowResults() {
        this.maxScore = Math.max(this.maxScore, this.currentScore);

        this.highScoreLabel.string = 'HighScore: ' + this.maxScore;

        this.tryAgainUI.node.active = true;
        this.highScoreLabel.node.active = true;
    }

    private TurnOnStartGameUI() {
        this.highestScoreLabel.node.active = true;
        this.startGameUI.node.active = false;
        this.HideResults();
    }

    private HideResults() {
        this.highScoreLabel.node.active = false;

        this.tryAgainUI.node.active = false;
    }
}