import { storageData } from "./model/model"
import { serialize } from "./utils"

// Use only one storage key to avoid ever creating fragments from coding mistakes.
const _localStorageKey = 'LocketGame'
const _localStorageFlushDelay = 300
let _savingTimerId: number | undefined

/** This is called in start.ts, filling in defaults and is safe to use immediately. Do not reassign. Anything depending
 * on value changes here should coordinate with a function so they can receive updates. */
export let storage: storageData

/** Changes the storage to the given arbitrary data, with defaults filled in. */
export function overwritePreferences(data: Partial<storageData>) {
  setStorage(fillDefaults(data))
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

// NOTE: loadFromLocalStorage is located in parser.ts. (Update this message if it changes.)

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