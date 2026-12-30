import { newHeadmate } from "../core/model/system"
import { game } from "../core/model/model"
import { storage } from "../core/persistence"
import { initDisplay } from "../GUI/display"
import { initParsing, jumpToFork, separateIntoForks, snapshotApply, loadFromLocalStorage } from "../GUI/parser"
import { mainStory } from "../story.md"
import { randomSeed } from "../core/utils"

/** The active game, including all options, fork details and player details. This is the running game; the static
 * content is stored in various files such as story.md and the app/story folder. */
let game: game | undefined
let hasEverRanInit = false

export function init(): void {
    if (hasEverRanInit) { return }
    hasEverRanInit = true

    // Initializes the game
    game = {
        player: {
            milestones: [],
            system: {
                headmates: [],
                systemName: undefined
            },
            hoursAwake: 0,
            mentalEnergy: 0,
            physicalEnergy: 0,
            socialEnergy: 0
        },
        hourTotal: 0,
        story: {
            fork: {
                name: '',
                descriptors: [],
                content: ''
            },
            links: [],
            forks: [],
            callbacks: {
                afterLoad: [],
                afterPreferenceChanged: [],
                beforeSave: [],
                beforeUnload: [],
                globalAfterLoad: []
            }
        },
        randomState: [randomSeed, 0],
        log: [],
        codecontext: {},
        undo: []
    }

    loadFromLocalStorage(game)
    initParsing(game)
    initDisplay()

    // Pre-parses the main story into its forks and sets the active fork.
    game.story.forks = separateIntoForks(game, mainStory)

    if (game.story.forks.length === 0) {
        game.log.push({ type: 'err', text: "There are no forks found on startup, so the game can't start." })
        return
    }

    if (storage.snapshot) {
        snapshotApply(game, storage.snapshot)
        if (game.story.fork.name === '') {
            game.log.push({ type: 'err', text: "When loading an existing game from startup, failed to jump to a fork (can't start)." })
        }
    } else {
        game.player.system.headmates.push(newHeadmate(game.player.system)) // adds 1st player
        jumpToFork(game, game.story.forks[0])
    }
}