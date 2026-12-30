import { game } from "./model/model"
import * as flatted from "./model/flatted"
import { funcPrefix, symPrefix } from "../GUI/consts"

/** Capitalizes after sentences for basic grammar (. ? !), to correct placeholders. */
export function capitalize(str: string) {
    let endOfSentence = false
    let newString = ""
    for (let i = 0; i < str.length; i++) {
        if (str[i] === "." || str[i] === "?" || str[i] === "!") {
            endOfSentence = true
        }
        if ((i === 0 || endOfSentence) && /[a-z]/gu.test(str[i])) {
            newString += str[i].toUpperCase()
            endOfSentence = false
        } else {
            newString += str[i]
        }
    }
  
    return newString
}

/** Part of script authoring API. Returns a random item in the given array. */
export function pick(game: game, ...rest: unknown[]): unknown {
    game.randomState[1]++
    return rest[Math.floor(random() * rest.length)]
}

/** Part of script authoring API. Picks and removes from the given array, returning the item. */
export function pickRemove(game: game, array: unknown[]): unknown {
    game.randomState[1]++
    return array.splice(Math.floor(random() * array.length), 1)[0]
}

/** Part of script authoring API. Shuffles the array in-place and returns it (redundantly), which is required if the
 * arguments aren't encapsulated in an array. */
export function shuffle(game: game, ...rest: unknown[]): unknown[] {
    for (let i = rest.length - 1; i > 0; i--) {
        game.randomState[1]++
        const j = Math.floor(random() * (i + 1));
        [rest[i], rest[j]] = [rest[j], rest[i]]
    }
    return rest
}

/** Part of script authoring API. Gets a function that makes random numbers in range 0-1 (call random() if you don't
 * need your own seed). If no seed is given, it's made with Math.random. This is Tommy Ettinger's 2017 public domain
 * Mulberry32 PRNG. */
export function getRandom(seed?: number): () => number {
    let newSeed = seed ?? (Math.random() * 2**32) >>> 0

    // Makes sure the seed is big and good-fitting.
    newSeed = (newSeed + 0x9e3779b9) | 0 // coerces to 32 bit since OR op is defined for 32-bit only
    newSeed ^= newSeed >>> 16
    newSeed = Math.imul(newSeed, 0x21f0aaad)
    newSeed ^= newSeed >>> 15
    newSeed = Math.imul(newSeed, 0x735a2d97)
    newSeed ^= newSeed >>> 15

    return function(): number {
        let t = newSeed += 0x6D2B79F5
        t = Math.imul(t ^ t >>> 15, t | 1)
        t ^= t + Math.imul(t ^ t >>> 7, t | 61)
        return ((t ^ t >>> 14) >>> 0) / 4294967296
    }
}

/** Part of script authoring API. This random number is set once per running instance of the engine, so it changes each
 * time it runs and is suitable to set an initial seed. It should be saved with games. */
export let randomSeed = (Math.random() * 2**32) >>> 0

/** Part of script authoring API. Call this to get a random number between 0-1 (seeded with the once-per-instance
 * randomSeed). Use this instead of Math.random if you want to get the same result. */
export let random = getRandom(randomSeed)

/** Mutates the globally exposed random state to become the new seed, exhausting the first {index} numbers. */
export function fixRandomState(seed: number, index: number) {
    random = getRandom(seed)
    for (let i = 0; i < index; i++) {
        random()
    }
}

interface DeepReadonlyArray<T> extends ReadonlyArray<Immutable<T>> {}
type DeepReadonlyObject<T> = { readonly [U in keyof T]: Immutable<T[U]> }
export type Immutable<T> =
    T extends (infer U)[] ? DeepReadonlyArray<U> :
    T extends Function ? T :
    T extends object ? DeepReadonlyObject<T> :
    T

/** Serializes an object to JSON string, handling circular refs, functions and Symbols. */
export function serialize(obj: object): string {
    return flatted.stringify(obj, (_: any, value: any) => {
        if (typeof value === "function") {
            return funcPrefix + value.toString()
        }
        if (typeof value === "symbol" && typeof value.description === "string") {
            return symPrefix + value.description
        }
        return value
    }, undefined)
}