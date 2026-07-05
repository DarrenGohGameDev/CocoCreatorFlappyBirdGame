import { _decorator, Component, Node,AudioClip,AudioSource } from 'cc';
const { ccclass, property } = _decorator;

@ccclass('AudioPlayer')
export class AudioPlayer extends Component {

    @property({
        type: [AudioClip],
    })
    public audioClips: AudioClip[] = [];

    @property({
        type: AudioSource,
    })
    public audioSource: AudioSource = null;

    OnAudioQueue(index: number) {
        let clip: AudioClip = this.audioClips[index];

        this.audioSource.playOneShot(clip);
    }

    start() {

    }

    update(deltaTime: number) {
        
    }
}