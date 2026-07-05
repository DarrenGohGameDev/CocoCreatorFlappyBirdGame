import { _decorator, Canvas, CCFloat, CCInteger, Component, director, Node, UITransform, Vec3, view } from 'cc';
import { GameManager } from './Managers/GameManager';
import { GameState } from './EnumState/GameState';
const { ccclass, property } = _decorator;

@ccclass('Ground')
export class Ground extends Component {

    @property({
        type: Node,
        tooltip: 'Ground 1 is here'
    })
    public ground1: Node;

    @property({
        type: Node,
        tooltip: 'Ground 3 is here'
    })
    public ground2: Node;

    @property({
        type: Node,
        tooltip: 'Ground 3 is here'
    })
    public ground3: Node;


    public groundWidth1: number;
    public groundWidth2: number;
    public groundWidth3: number;

    public tempStartLocation1 = new Vec3;
    public tempStartLocation2 = new Vec3;
    public tempStartLocation3 = new Vec3;

    @property({
        type: CCFloat,
        tooltip: 'Ground 3 is here'
    })
    public gameSpeed: number;

    start() {
        this.Init();
    }

    update(deltaTime: number) {

        if (GameManager.Instance.CurrentState != GameState.PLAYING)
            return;

        this.tempStartLocation1 = this.ground1.position;
        this.tempStartLocation2 = this.ground2.position;
        this.tempStartLocation3 = this.ground3.position;

        this.tempStartLocation1.x -= this.gameSpeed * deltaTime;
        this.tempStartLocation2.x -= this.gameSpeed * deltaTime;
        this.tempStartLocation3.x -= this.gameSpeed * deltaTime;

        if (this.tempStartLocation1.x <= (0 - this.groundWidth1)) {

            this.tempStartLocation1.x = this.tempStartLocation3.x + this.groundWidth3;

        }

        if (this.tempStartLocation2.x <= (0 - this.groundWidth2)) {

            this.tempStartLocation2.x = this.tempStartLocation1.x + this.groundWidth1;

        }

        if (this.tempStartLocation3.x <= (0 - this.groundWidth3)) {

            this.tempStartLocation3.x = this.tempStartLocation2.x + this.groundWidth2;

        }
    }

    lateUpdate(deltaTime: number) {

        this.ground1.setPosition(this.tempStartLocation1);
        this.ground2.setPosition(this.tempStartLocation2);
        this.ground3.setPosition(this.tempStartLocation3);

    }

    private Init() {

        this.gameSpeed = GameManager.Instance.GameSpeed;

        this.SetGroundScale();

        this.tempStartLocation1.x = 0;
        this.tempStartLocation2.x = this.groundWidth1;
        this.tempStartLocation3.x = this.groundWidth1 + this.groundWidth2;

        this.ground1.setPosition(this.tempStartLocation1);
        this.ground2.setPosition(this.tempStartLocation2);
        this.ground3.setPosition(this.tempStartLocation3);
    }

    private SetGroundScale() {

        const visibleWidth = view.getVisibleSize().width;

        const widthFactor = visibleWidth / 2;

        this.ground1.getComponent(UITransform).width = widthFactor;
        this.ground2.getComponent(UITransform).width = widthFactor;
        this.ground3.getComponent(UITransform).width = widthFactor;
      

        this.groundWidth1 =
            this.ground1.getComponent(UITransform).width *
            this.ground1.scale.x;

        this.groundWidth2 =
            this.ground2.getComponent(UITransform).width *
            this.ground2.scale.x;

        this.groundWidth3 =
            this.ground3.getComponent(UITransform).width *
            this.ground3.scale.x;
    }
}


