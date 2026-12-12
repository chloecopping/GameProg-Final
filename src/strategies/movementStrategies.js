import AStarMovementStrategy from "./AStarMovementStrategy.js";
import StandMovementStrategy from "./StandMovementStrategy.js";
import WanderMovementStrategy from "./WanderMovementStrategy.js";

/**
 * Movement strategy classes by configured name. Adding a strategy means one
 * class, one entry here, and its name in MovementStrategyName.
 *
 * @type {Record<MovementStrategyName, new () => MovementStrategy>}
 */
export const movementStrategies = {
	stand: StandMovementStrategy,
	wander: WanderMovementStrategy,
	aStar: AStarMovementStrategy,
};
