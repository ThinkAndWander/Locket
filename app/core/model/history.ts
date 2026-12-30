import { snapshotApply } from "../../GUI/parser"
import { storageData } from "./model"
import { game } from "../model/model"
import { Immutable } from "../utils"

/** The stack, an index that points to the active place in the stack, callbacks and undo/redo functions. You can append
 * to the stack, but you should not remove, mutate items in it, change item index, or insert (except at the end).
 */
export const history = {
    /** The list of snapshots used to record history to perform undo and redo. */
    stack: [] as (Immutable<storageData['snapshot']>)[],

    /** This is the current place in the history array (faster than changing the array). */
    index: 0,

    /** Called after undo is performed */
    onUndo: [] as ( () => void )[],

    /** Called after redo is performed. */
    onRedo: [] as ( () => void )[],

    undo,
    redo,
    push
}

/** Undoes the latest pushed history. */
function undo(game: game) {
    if (history.index === 0) { return }

    history.index--
    snapshotApply(game, history.stack[history.index] as storageData['snapshot'])
    for (const callback of history.onUndo) {
        callback()
    }

    // TODO: finish, both this and redo and push.
}

function redo(game: game) {
    if (history.index === history.stack.length - 1) { return }

    history.index++
    snapshotApply(game, history.stack[history.index] as storageData['snapshot'])
    for (const callback of history.onRedo) {
        callback()
    }
}

function push(game: game) {
    history.stack.splice(history.index) // clear redo history
}