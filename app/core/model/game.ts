import type { game } from "./model"

/** Process all game changes that occur hourly (TODO: advancement through story). */
export function tick(game: game): void {
    game.hourTotal++
}