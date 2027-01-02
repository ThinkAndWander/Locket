import { mainStory } from "./story.md"
import { evalCodeBlock, initParsing, jumpToFork, scriptAPI, separateIntoForks, snapshotApply } from "./core/parser"
import { history, storage, loadFromLocalStorage, deserialize } from "./core/persistence"
import { newHeadmate } from "./core/model/system"
import type { game } from "./core/model/model"
import { randomSeed } from "./core/utility/utils"
import { initDisplay } from "./GUI/display"

 // Define the active game object, which ties in with persistence.ts
let game: game = {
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
            afterUndoRedo: [],
            beforeSave: [],
            beforeUnload: [],
            globalAfterLoad: []
        }
    },
    randomState: [randomSeed, 0],
    log: [],
    codecontext: {}
}

// Hook undo/redo callbacks.
history.onUndo.push(() => game!.story.callbacks.afterUndoRedo.forEach(f => f(true)))
history.onRedo.push(() => game!.story.callbacks.afterUndoRedo.forEach(f => f(false)))

// Load or create defaults from local storage, then initialize parser and display.
loadFromLocalStorage(game, deserialize, evalCodeBlock, scriptAPI)
initParsing(game)
initDisplay(game, snapshotApply)

// Pre-parses the main story into its forks and sets the active fork.
game.story.forks = separateIntoForks(game, mainStory)

// Apply loaded state (and jump to that fork), or create the player headmate and jump to first fork.
if (game.story.forks.length === 0) {
    game.log.push({ type: 'err', text: "There are no forks found on startup, so the game can't start." })
} else {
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