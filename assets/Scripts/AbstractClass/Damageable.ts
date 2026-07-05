import { _decorator, CCFloat, Component, Node } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('Damageable')
export abstract class Damageable extends Component {
    @property({
        type: CCFloat,
        tooltip: 'max hp'
    })
    protected maxHealth: number = 100;

    @property({
        type: CCFloat,
        tooltip: 'max hp',
        readonly: true
    })
    protected health: number = 0;

    public get CurrentHealth(): number {
        return this.health;
    }

    public get IsAlive(): boolean {
        return this.health > 0 ;
    }

    onLoad() {
        this.health = this.maxHealth;
    }

    protected TakeDamage(amount: number): void {
        this.health = Math.max(0, this.health - amount);

        if (this.health <= 0) {
            this.die();
        }
    }

    protected ResetHeealth() {
        this.health = this.maxHealth;
    }

    protected abstract die(): void;
}