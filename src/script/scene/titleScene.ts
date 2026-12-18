import Phaser from "phaser";
import sample from "@/content/image/sample.png";

export default class TitleScene extends Phaser.Scene {
	constructor() {
		super({
			key: "TitleScene",
		});
	}
	preload() {
		this.load.image("sample", sample);
	}
	create() {}
	update(time: number, delta: number): void {}
}
