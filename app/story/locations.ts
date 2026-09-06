/** How long a moment lasts in minutes. */
export const moment = 30 as const

type entry = {
    distance: [number, number]
    name: string
}
type nestableEntry = { [key: string]: nestableEntry | entry }

/** Distances are in miles, relative to SunnyParts in Carlton. */
export const locations = {
    /** Starting city */
    Carlton: {
        /** Starting apartment */
        SunnyParts: {
            distance: [0, 0],
            name: 'Sunny Parts'
        },
        LittleBigPoems: {
            distance: [1, 0],
            name: 'Little Big Poems'
        },
        BloomingFlowers: {
            distance: [1, 0],
            name: 'Blooming Flowers'
        },
        BusinessDistrict: {
            distance: [2, 3],
            name: 'Business District'
        },
        CarltonUni: {
            distance: [-10, 0],
            name: 'Carlton University'
        }
    }
} satisfies nestableEntry

/** Distance divided by this speed = moments. See momentsSpentMoving(). */
export const movementPerMoment = {
    carNearCity: 15,
    carOutsideCity: 30,
    body: 2,
    bodyWithHardship: 0.5
}

/** Divides distance by speed to find time (in moments, which are by default 30 minutes each). */
export function momentsSpentMoving(from: [number, number], to: [number, number], movementSpeed: number) {
    const distance = Math.sqrt(Math.pow(to[0] - from[0], 2) + Math.pow(to[1] - from[1], 2))
    return distance / movementSpeed
}