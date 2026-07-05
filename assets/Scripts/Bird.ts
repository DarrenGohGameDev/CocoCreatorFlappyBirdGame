import { _decorator, Animation, CCFloat, Component, Node, Vec3, tween, easing, Collider2D, IPhysics2DContact, Contact2DType, UITransform, input, Input, Tween, Sprite, RigidBody2D,Vec2 } from 'cc';
import { Damageable } from './AbstractClass/Damageable'
import { AudioPlayer } from './Audio/AudioPlayer';
import { GameManager } from './Managers/GameManager';
import { GameState } from './EnumState/GameState';
const { ccclass, property } = _decorator;

@ccclass('Bird')
export class Bird extends Damageable {

    @property({
        type: CCFloat,
            tooltip: 'how high can bird fly'
    })
    public jumpHeight: number = 3.5;

    @property({
        type: CCFloat,
            tooltip: 'how long can bird fly'
    })
    public jumpDuration: number = 3.5;

    @property({
        type: AudioPlayer,
        tooltip: 'BirdAudio is here'
    })
    public birdAudio: AudioPlayer;

    public birdAnimation: Animation;

    public birdLocation: Vec3;

    private collider: Collider2D;

    private birdSprite: Sprite;

    private birdRigidBody: RigidBody2D;

    onLoad() {
        this.Init();
        this.ResetBird();
    }

    start() {
        GameManager.Instance.onChangeState.on('stateChange', this.OnStateChange, this);
    }

    onDestroy() {
        GameManager.Instance.onChangeState.off('stateChange', this.OnStateChange, this);
    }

    update(deltaTime: number) {
        
    }

    private OnStateChange(state: GameState) {

        switch (state) {
            case GameState.STARTGAME:
                break;
            case GameState.PLAYING:
                this.collider.enabled = true;

                if (this.birdRigidBody.enabled)
                    return;

                this.ToggleBird(true);

                break;
            case GameState.GAMEOVER:
                break;
        }
    }

    private Init() {
            
        input.on(Input.EventType.TOUCH_START, () => {
            if (this.IsAlive) {
                this.Fly();
                this.birdAudio.OnAudioQueue(0);
            }
            else {
                this.ResetBird();
            }
            
        })

        this.collider = this.getComponent(Collider2D);

        this.birdAnimation = this.getComponent(Animation);

        this.birdSprite = this.getComponent(Sprite);

        this.birdRigidBody = this.getComponent(RigidBody2D);

        this.OnCollide();

        this.ToggleBird(false);
    }

    private ResetBird() {

        this.birdLocation = new Vec3(0, 0, 0);

        this.node.setPosition(this.birdLocation);
        this.node.setRotation(0,0,0,0);
        if (!this.IsAlive) {
            this.ResetHeealth();
        }

        if (this.birdRigidBody) {
            this.birdRigidBody.linearVelocity = new Vec2(0, 0);
            this.birdRigidBody.angularVelocity = 0;
        }
    }

    private ToggleBird(toggle: boolean) {
        this.birdRigidBody.enabled = toggle;
        this.birdSprite.enabled = toggle;
    }

    private Fly() {
        if (!this.IsAlive)
            return;

        this.birdAnimation.stop();

        this.birdRigidBody.linearVelocity = new Vec2(
            this.birdRigidBody.linearVelocity.x,
            this.jumpHeight
        );

        this.birdAnimation.play();
    }

    OnCollide() {

        if (this.collider) {
            this.collider.on(Contact2DType.BEGIN_CONTACT, this.OnBeginContact, this);
        }
    }

    OnBeginContact(self: Collider2D, otherCollider: Collider2D, contact: IPhysics2DContact | null) {
        if (!this.IsAlive)
            return;

        this.birdAudio.OnAudioQueue(1);
        this.TakeDamage(this.CurrentHealth);
    }

    protected die(): void {

        this.birdAudio.OnAudioQueue(2);
        this.collider.enabled = false;
        GameManager.Instance.onBirdDeath.emit('birdDied');
    }
}


