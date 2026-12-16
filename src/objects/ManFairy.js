import { manFairyDefinition } from "@src/config/enemies.js";
import { EnemyStateName } from "@src/enums.js";
import ManFairyAttackingState from "../states/enemy/manFairy/ManFairyAttackingState.js";
import ManFairyIdleState from "../states/enemy/manFairy/ManFairyIdleState.js";
import ManFairyMoveState from "../states/enemy/manFairy/ManFairyMoveState.js";
import Enemy from "./Enemy.js";

/** The evil Man Fairy: an enemy that moves using its configured strategy. */
export default class ManFairy extends Enemy {
	/**
	 * @param {GameServices} services Browser and game services.
	 * @param {Room} room Enemy's owning room.
	 * @param {Player} player The wizard, whom the enemy can hurt.
	 * @param {EnemySpawnDefinition} spawn Spawn data.
	 */
	constructor(services, room, player, spawn) {
		super(services, room, player, spawn, manFairyDefinition);

		this.stateMachine.add(
			EnemyStateName.Idle,
			new ManFairyIdleState(services, this),
		);
		this.stateMachine.add(
			EnemyStateName.Move,
			new ManFairyMoveState(services, this),
		);
		this.stateMachine.add(
			EnemyStateName.Attacking,
			new ManFairyAttackingState(services, this),
		);
		this.stateMachine.change(EnemyStateName.Idle);
	}
}
