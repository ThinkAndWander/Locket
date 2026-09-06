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