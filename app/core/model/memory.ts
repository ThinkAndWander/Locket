import { emotion, game, headmate, memory } from "./model"

/** Gets the total emotion value associated to the "about" headmate. */
export function getEmotionWeight(game: game, memories: memory[], about: headmate): { [key in emotion]: number } {
    const emotions: { [key in emotion]: number } = {
        [emotion.happy]: 0,
        [emotion.sad]: 0,
        [emotion.upset]: 0
    }

    for (const memory of memories) {
        if (memory.about.includes(about) && memory.emotions) {
            for (const entry of memory.emotions) {
                switch (entry[0]) {
                    case emotion.happy:
                        emotions[emotion.happy] +=
                            Math.max(entry[3], entry[1] - (game.hourTotal - memory.totalHour) * entry[2])
                        break
                    case emotion.sad:
                        emotions[emotion.sad] +=
                            Math.max(entry[3], entry[1] - (game.hourTotal - memory.totalHour) * entry[2])
                        break
                    case emotion.upset:
                        emotions[emotion.upset] +=
                            Math.max(entry[3], entry[1] - (game.hourTotal - memory.totalHour) * entry[2])
                        break
                    default: entry[0] satisfies never // TS catches missing cases
                }
            }
        }
    }

    return emotions
}

export function memoriesOf(headmates: headmate[]): memory[] {
    const memories: memory[] = []
    headmates.forEach(headmate => memories.push(...headmate.memories))
    return memories
}

export function getTaggedMemories(headmates: headmate[], tags: string[]): memory[] {
    const memories: memory[] = []
    headmates.forEach(headmate => {
        memories.push(...headmate.memories.filter(memory => {
            memory.tags && memory.tags.every(tag => tags.includes(tag))
        }))
    })
    return memories
}

export function addMemory(headmate: headmate, memory: memory): void {
    headmate.system.headmates.forEach(thisHeadmate => {
        if (thisHeadmate === headmate) {
            headmate.frontPresence.shareMemories[0]
        }
    })
}

// Write a function to find all unique headmates with shared * (memory, emotion, etc) to a list of headmates
// Write a function to do a wide general query based on memories across any number of systems/headmates
// Write a function to aggregate to a specific body presence or interest etc. across headmates
// Write functions for headmate.reactions