import { attribute, headmate, frontingPresenceType, stat, system, game } from "./model"
import { pronouns } from '../consts'
import { random } from "../utility/utils"

/** Returns the number of fronting headmates (anonymous and known), and the count of known headmates. */
export function getFronters(character: system): { headmates: headmate[], knownCount: number } {
    const headmates: headmate[] = []
    let knownCount = 0

    for (const headmate of character.headmates) {
        if (isFronting(headmate)) {
            if (headmate.frontPresence.declarePresence === frontingPresenceType.Known) {
                headmates.push(headmate)
                knownCount++
            } else if (headmate.frontPresence.declarePresence === frontingPresenceType.Anonymous) {
                knownCount++
            }
        }
    }

    return { headmates, knownCount: knownCount }
}

/**
 * Returns a headmate object composed of all the effects of a system's fronting headmates.
 * There is no fronting interest defined for the combination of headmates. This doesn't preemptively update
*/
export function getCombinedIdentity(game: game, character: system): headmate {
    const combined = newHeadmate(character)

    let presentCount = 0, noneCount = 0, mascCount = 0, femCount = 0
    for (const headmate of character.headmates) {
        if (isFronting(headmate)) {
            if (headmate.frontPresence.declarePresence === frontingPresenceType.Anonymous ||
                headmate.frontPresence.declarePresence === frontingPresenceType.Known)
            {
                presentCount++
                if (presentCount === 1) {
                    combined.pronounBehavior = headmate.pronounBehavior
                    combined.pronouns1P = headmate.pronouns1P
                    combined.pronouns3P.concat(headmate.pronouns3P)
                    combined.name = headmate.name
                } else if (presentCount === 2) {
                    combined.pronounBehavior = 'use name'
                    combined.pronouns1P = 'always plural'
                    combined.pronouns3P = [pronouns.they]
                    combined.name = undefined
                }
            }
            
            if (headmate.frontPresence.shareAttributes) {
                if (headmate.frontPresence.shareAttributes[1]) {
                    for (const attr in headmate.attributes) {
                        if (!combined.attributes.includes(attr as keyof typeof attribute)) {
                            combined.attributes.push(attr as keyof typeof attribute)
                        }
                    }
                }

                const percent = headmate.frontPresence.shareAttributes[2]
                combined.stats[stat.emotionalOpenness] += percent * headmate.stats[stat.emotionalOpenness]
                combined.stats[stat.emotionalListening] += percent * headmate.stats[stat.emotionalListening]
                combined.stats[stat.introspection] += percent * headmate.stats[stat.introspection]
                combined.stats[stat.assertiveness] += percent * headmate.stats[stat.assertiveness]
                combined.stats[stat.empathy] += percent * headmate.stats[stat.empathy]
            }

            if (headmate.frontPresence.shareMemories && headmate.frontPresence.shareMemories[1]) {
                game.randomState[1]++
                if (headmate.frontPresence.shareMemories[0] > random()) {
                    combined.memories.concat(headmate.memories)
                }
            }

            // Determine mixed headmate preferences. "None" takes precedence, and mixed becomes any.
            switch (headmate.bodyAttractPreference) {
                case 'any': break
                case 'fem': femCount++; break
                case 'masc': mascCount++; break
                case 'none': noneCount++; break
                default: headmate.bodyAttractPreference satisfies never // TS catch missing cases
            }

            if (noneCount > 0) {
                combined.bodyAttractPreference = 'none'
                combined.genderedLanguagePreference = 'none'
            } else if (femCount > 0 && mascCount > 0) {
                combined.bodyAttractPreference = 'any'
                combined.genderedLanguagePreference = 'none'
            } else if (femCount > 0) {
                combined.bodyAttractPreference = 'fem'
                combined.genderedLanguagePreference = 'fem'
            } else if (mascCount > 0) {
                combined.bodyAttractPreference = 'masc'
                combined.genderedLanguagePreference = 'masc'
            }
        }
    }

    return combined
}

/** Returns 1 if a headmate should be fronting, 0 if neutral, -1 if they shouldn't. */
export function isFronting(headmate: headmate): number {
    return headmate.frontFactor.desireToFront >= 0.75 ? 1
        : headmate.frontFactor.desireToFront <= 0.25 ? -1 : 0
}

/** Calculates the current fronting interest for the given headmate, taking into consideration all others present. */
export function getFrontingInterest(headmate: headmate, allOthers: headmate[]): number {
    let amount = headmate.frontFactor.desireToFront
        + headmate.frontFactor.negativeEmotionModifier
        + headmate.frontFactor.positiveEmotionModifier
        + headmate.frontFactor.tempModifier

    for (const entry of headmate.frontFactor.headmateModifier) {
        if (allOthers.includes(entry[1])) {
            amount += entry[0]
        }
    }

    return amount
}

/** Part of script authoring API. Optional utility to create a headmate (since it's such a large object). */
export function newHeadmate(system: system): headmate {
    return {
        attributes: [],
        bodyAttractPreference: 'any',
        genderedLanguagePreference: 'none',
        frontFactor: {
            desireToFront: 1,
            headmateModifier: [],
            impatienceModifier: [0, 0],
            negativeEmotionModifier: 0,
            positiveEmotionModifier: 0,
            tempModifier: 0,
            tempRecovery: 0
        },
        frontPresence: {
            shareAttributes: [1, 1, 1, 1],
            shareMemories: [1, 1, 1, 1],
            shareMood: [1, 1, 1, 1],
            shareSkills: [1, 1, 1, 1],
            declarePresence: frontingPresenceType.Known,
        },
        memories: [],
        name: undefined,
        pronounAlted: 0,
        pronounBehavior: "use pronouns",
        pronouns3P: ["they"],
        pronouns1P: "singular",
        reactions: {
            statChanges: {},
            attributeChanges: {},
            emotionChanges: {},
            frontBlockedBy: [],
            personJoins: [],
            personLeaves: [],
            skillChanges: {}
        },
        stats: {
            [stat.emotionalOpenness]: 0,
            [stat.emotionalListening]: 0,
            [stat.introspection]: 0,
            [stat.assertiveness]: 0,
            [stat.empathy]: 0,
        },
        system: system
    }
}

/** Returns a Set of all unique headmates found in the system(s) or headmate arrays. */
export function headmatesOf(people: (headmate[] | system)[]): Set<headmate> {
    const allHeadmates = new Set<headmate>()

    people.forEach(entry => {
        if (Array.isArray(entry)) {
            for (let headmate of entry) {
                allHeadmates.add(headmate)
            }
        } else {
            for (let headmate of entry.headmates) {
                allHeadmates.add(headmate)
            }
        }
    })

    return allHeadmates
}