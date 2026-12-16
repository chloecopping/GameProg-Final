// A* pathfinding over the room's tile grid.

import { isSolidTileAt } from "./roomCollision.js";

/**
 * A tile the search has reached: its cost from the start (g), its estimated
 * cost to the goal (h), their sum (f), and the tile it was reached from.
 *
 * @typedef {{ column: number, row: number, g: number, h: number, f: number, parent: PathNode | null }} PathNode
 */

/**
 * What the last search looked at, for the debug overlay.
 *
 * @typedef {{ closed: string[], open: GridCell[] }} PathDebug
 */

/** Steps to the four neighbouring tiles: up, down, left, right. */
const NEIGHBOUR_STEPS = [
	{ column: 0, row: -1 },
	{ column: 0, row: 1 },
	{ column: -1, row: 0 },
	{ column: 1, row: 0 },
];

/**
 * Returns the Manhattan distance between two tiles: the number of up, down,
 * left, and right steps between them. It never overestimates the real cost
 * of a four-way route, so A* still finds the shortest path.
 *
 * @param {GridCell} from First tile.
 * @param {GridCell} to Second tile.
 * @returns {number} Steps along the grid.
 */
export function manhattanDistance(from, to) {
	return Math.abs(from.column - to.column) + Math.abs(from.row - to.row);
}

/**
 * Finds the shortest four-way route between two tiles with A*.
 *
 * It always expands the open node with the lowest f = g + h, where g is the
 * number of steps taken from the start and h is the Manhattan distance to
 * the goal. Each step costs 1. When the goal is expanded, the route is
 * rebuilt by following parents back to the start.
 *
 * @param {Room} room Room whose solid tiles block the route.
 * @param {GridCell} start Starting tile.
 * @param {GridCell} goal Destination tile.
 * @param {PathDebug} [debug] Filled with the closed and open tiles, if given.
 * @returns {GridCell[]} Tiles from start to goal inclusive, or empty when unreachable.
 */
export function findPath(room, start, goal, debug) {
	/**
	 * Turns a tile into a string, so it can be stored in a Set.
	 *
	 * @param {GridCell} cell Tile to name.
	 * @returns {string} The tile as "column,row".
	 */
	const key = (cell) => `${cell.column},${cell.row}`;

	/** @type {PathNode[]} */
	const open = [
		{
			column: start.column,
			row: start.row,
			g: 0,
			h: manhattanDistance(start, goal),
			f: manhattanDistance(start, goal),
			parent: null,
		},
	];
	/** @type {Set<string>} */
	const closed = new Set();

	/**
	 * Copies the closed and open tiles into debug, if it was given.
	 *
	 * @returns {void}
	 */
	const record = () => {
		if (debug) {
			debug.closed = [...closed];
			debug.open = open.map((node) => ({ column: node.column, row: node.row }));
		}
	};

	while (open.length > 0) {
		// Expand the open node with the lowest f = g + h.
		const current = open.reduce((best, node) =>
			node.f < best.f ? node : best,
		);

		open.splice(open.indexOf(current), 1);
		closed.add(key(current));

		if (current.column === goal.column && current.row === goal.row) {
			record();
			return buildPath(current);
		}

		for (const step of NEIGHBOUR_STEPS) {
			const neighbour = {
				column: current.column + step.column,
				row: current.row + step.row,
			};

			if (
				closed.has(key(neighbour)) ||
				isSolidTileAt(room, neighbour.column, neighbour.row)
			) {
				continue;
			}

			const g = current.g + 1;
			const existing = open.find(
				(node) =>
					node.column === neighbour.column && node.row === neighbour.row,
			);

			if (!existing) {
				const h = manhattanDistance(neighbour, goal);

				open.push({ ...neighbour, g, h, f: g + h, parent: current });
			} else if (g < existing.g) {
				// Found a shorter way to a tile already waiting: keep the cheaper one.
				existing.g = g;
				existing.f = g + existing.h;
				existing.parent = current;
			}
		}
	}

	record();
	return [];
}

/**
 * Follows parents from the goal back to the start.
 *
 * @param {PathNode} goalNode The goal, as reached by the search.
 * @returns {GridCell[]} Tiles from start to goal inclusive.
 */
function buildPath(goalNode) {
	/** @type {GridCell[]} */
	const path = [];
	/** @type {PathNode | null} */
	let node = goalNode;

	while (node) {
		path.unshift({ column: node.column, row: node.row });
		node = node.parent;
	}

	return path;
}
