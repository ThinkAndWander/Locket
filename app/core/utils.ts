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

/** Part of script authoring API. Returns an argument at random. */
export function pick(...rest: unknown[]): unknown {
    return rest[Math.floor(Math.random() * rest.length)]
}

/** Part of script authoring API. Picks and removes from the given array, returning the item. */
export function pickRemove(array: unknown[]): unknown {
    return array.splice(Math.floor(Math.random() * array.length), 1)[0]
}

/** Part of script authoring API. Shuffles the array in-place and returns it (redundantly), which is required if the arguments
 * aren't encapsulated in an array. */
export function shuffle(...rest: unknown[]): unknown[] {
    for (let i = rest.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [rest[i], rest[j]] = [rest[j], rest[i]];
    }
    return rest
}

/** Part of script authoring API. Gets a function that makes random numbers in range 0-1.
 * This is Tommy Ettinger's 2017 public domain Mulberry32 PRNG (see License.txt). */
export function random(seed?: number) {
    let newSeed = seed ?? (Math.random() * 2**32) >>> 0
    newSeed = (newSeed + 0x9e3779b9) | 0;  // the `| 0` coerces it into a 32-bit int
    newSeed ^= newSeed >>> 16;
    newSeed = Math.imul(newSeed, 0x21f0aaad);
    newSeed ^= newSeed >>> 15;
    newSeed = Math.imul(newSeed, 0x735a2d97);
    newSeed ^= newSeed >>> 15;

  return function(): number {
    let t = newSeed += 0x6D2B79F5;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  }
}