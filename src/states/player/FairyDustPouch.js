import Pickup from "@objects/Pickup.js";
import { PlayerStateName } from "@src/enums.js";

export default class FairyDustPouch extends Pickup {
	collect(player) {
		player.notify({ type: "dust", value: (player.dust += 1) });
		player.stateMachine.change(PlayerStateName.Reward);
	}
}
