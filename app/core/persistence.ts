import type { game, storageData } from "./model/model"
import * as flatted from "./utility/flatted"
import type { evalCodeBlock, scriptAPI, snapshotApply } from "./parser"
import { Immutable } from "./utility/utils"


// Use only one storage key to avoid ever creating fragments from coding mistakes.
const _localStorageKey = 'LocketGame'
const _localStorageFlushDelay = 300
let _savingTimerId: number | undefined
const _funcPrefix = '\uF751' // de/serialize functions in JSON
const _symPrefix = '\uF752' // de/serialize symbols in JSON

/** This is called in main.ts, filling in defaults and is safe to use immediately. Do not reassign. Anything depending
 * on value changes here should coordinate with a function so they can receive updates. */
export let storage: storageData

/** Changes the storage to the given arbitrary data, with defaults filled in. */
export function overwritePreferences(data: Partial<storageData>) {
  setStorage(fillDefaults(data))
}

/** Loads all persisted preferences, filling in defaults. */
export function loadFromLocalStorage(
  game: game,
  deserializeFunc: typeof deserialize,
  evalCodeBlockFunc: typeof evalCodeBlock,
  api: typeof scriptAPI): void {
  const json = localStorage.getItem(_localStorageKey)

  try { setStorage(fillDefaults(deserializeFunc(json ?? '{}', game, evalCodeBlockFunc, api) as Partial<storageData>)) }
  catch { setStorage(fillDefaults({})) }
}

/** Saves all values in the local storage object after ~300ms of not calling this function (to allow rapid changes to
 * pool, such as active user input). Setting immediate = true will flush to local storage without waiting. */
export function saveToLocalStorage(immediate?: boolean): void {
  if (immediate) {
    window.clearTimeout(_savingTimerId)
    localStorage.setItem(_localStorageKey, serialize(fillDefaults(storage)))
  } else {
    window.clearTimeout(_savingTimerId)
    _savingTimerId = window.setTimeout(() => {
      localStorage.setItem(_localStorageKey, serialize(fillDefaults(storage)))
    }, _localStorageFlushDelay)
  }
}

/** Overwrites the storage data. */
export function setStorage(value: storageData) {
  storage = value
}

/** Combines a partial local storage copy to fill in with current loaded data, else defaults. */
export function fillDefaults(storage: Partial<storageData>): storageData {
  storage.appOptions ??= {
    volumes: [1, 0.3, 0.5, 1],
    fontScaling: 1,
    blockedTriggers: []
  }
  storage.display ??= {}
  storage.milestones ??= []
  storage.theme ??= ''
  return storage as storageData
}

/** Serializes an object to JSON string, handling circular refs, functions and Symbols.
 * Use this instead of anything from flatted.ts or default JSON functions. */
export function serialize(obj: object): string {
    return flatted.stringify(obj, (_: any, value: any) => {
        if (typeof value === "function") {
            return _funcPrefix + value.toString()
        }
        if (typeof value === "symbol" && typeof value.description === "string") {
            return _symPrefix + value.description
        }
        return value
    }, undefined)
}

/** Deserializes any object from JSON, restoring circular refs and unsafely restoring functions from their source code.
 * Use this instead of anything from flatted.ts or default JSON functions. */
export function deserialize(
  strJson: string,
  game: game,
  evalCodeBlockFunc: typeof evalCodeBlock,
  api: typeof scriptAPI): object|Array<any>
{
    return flatted.parse(strJson, (_: any, value: any) => {
        if (typeof value === "string") {
            if (value.startsWith(_funcPrefix)) {
                return evalCodeBlockFunc(value.slice(1), game, api(game))
            }
            if (value.startsWith(_symPrefix)) {
                return (value.length > 1) ? Symbol.for(value.slice(1)) : Symbol()
            }
        }

        return value
    })
}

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

    undo: function(game: game, snapshotApplyFunc: typeof snapshotApply) {
        if (history.index === 0) { return }

        history.index--
        snapshotApplyFunc(game, history.stack[history.index] as storageData['snapshot'])
        for (const callback of history.onUndo) {
            callback()
        }

        // TODO: finish, both this and redo and push.
    },
    redo: function(game: game, snapshotApplyFunc: typeof snapshotApply) {
        if (history.index === history.stack.length - 1) { return }

        history.index++
        snapshotApplyFunc(game, history.stack[history.index] as storageData['snapshot'])
        for (const callback of history.onRedo) {
            callback()
        }
    },
    push: function(game: game) {
        history.stack.splice(history.index) // clear redo history
    }
}