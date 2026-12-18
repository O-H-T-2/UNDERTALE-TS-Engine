import Phaser, { Game } from "phaser";

const scenes = import.meta.glob<{ default: any }>("@/src/scene/**/*.ts", {
	eager: true,
});

const canvas = document.createElement("canvas");
const webgl2Context = canvas.getContext("webgl2", {
	alpha: false,

	depth: false,
	antialias: false,
	premultipliedAlpha: true,
	stencil: true,
	preserveDrawingBuffer: false,
	failIfMajorPerformanceCaveat: false,
	powerPreference: "default",
});
// const canvas = document.createElement("canvas");
// const contextCreationConfig = {
// 	alpha: true,
// 	depth: false,
// 	antialias: true,
// 	premultipliedAlpha: true,
// 	stencil: true,
// 	preserveDrawingBuffer: false,
// 	failIfMajorPerformanceCaveat: false,
// 	powerPreference: "default",
// };
// const gl = canvas.getContext("webgl2", contextCreationConfig);

//コンフィグ
const config: Phaser.Types.Core.GameConfig = {
	//画面サイズ
	type: Phaser.WEBGL,
	width: 640,
	height: 480,

	dom: {
		createContainer: true,
	},
	canvas: canvas,
	//@ts-ignore
	context: webgl2Context,
	autoRound: true,
	backgroundColor: 0x0000,
	transparent: true,
	parent: "game-container",
	// canvas: canvas,
	// context: gl as any,

	fps: {
		target: 60,
		forceSetTimeOut: true,
	},

	physics: {
		default: "arcade",
		arcade: {
			debug: true,
		},
	},

	render: {
		clearBeforeRender: false,

		powerPreference: "high-performance",
		antialias: true,
		pixelArt: true,
	},
	failIfMajorPerformanceCaveat: false,

	audio: {
		noAudio: false,
	},
	autoFocus: true,

	scale: {
		mode: Phaser.Scale.FIT,
		autoCenter: Phaser.Scale.CENTER_BOTH,
	},
	scene: scenes,
};

new Game(config);
