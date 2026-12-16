export default class DustCounter {
	constructor(game, player) {
		this.dust = player.dust;
		this.iconSprite = new Sprite(
			game.images.get(ImageName.FairyDustIcon),
			0,
			0,
			16,
			16,
		);
	}

	update(notification) {
		if (notification.type === "dust") {
			this.dust = notification.value;
		}
	}

	render(context) {
		const iconX = 10;
		const iconY = CANVAS_HEIGHT - 30;
		this.iconSprite.render(context, iconX, iconY);
		// Render the dust count
		context.fillStyle = "white";
		context.font = "16px Arial";
		context.fillText(this.dust.toString(), iconX + 20, iconY + 12);
	}
}
