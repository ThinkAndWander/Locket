export const engineVersion = {
    /** Part of script authoring API.
     * This increments for each release, regardless of size. Important releases are marked in changelog, etc. rather
     * than by arbitrarily marking major/minor, which avoids a lot of issues with semantic versioning. */
    change: 0
} as const

export const columnWidths = [
    ['Narrow', '30rem'],
    ['Default', '50rem'],
    ['Wide', '70rem'],
    ['Full size', '100vw']]

export const bundleFontList: [string, string][] = [
    ['Open Dyslexic Dense', 'OpenDyslexic|letter-spacing: -0.2rem;'],
    ['Open Dyslexic', 'OpenDyslexic'],
    ['Lexend', 'Lexend'],
    ['STIX Two', 'STIX Two'],
    ['Noto Serif', 'Noto Serif'],
    ['Comfortaa', 'Comfortaa'],
    ['Roboto Condensed', 'Roboto']]

// Includes Android, iOS, Mac, Windows built-ins + common online or google font ones
export const knownFontNames = [
    'Academy Engraved LET',
    'Adwaita Mono',
    'Adwaita Sans',
    'Aharoni',
    'Al Nile',
    'Aldhabi',
    'American Typewriter',
    'Andale Mono',
    'Andalus',
    'Angsana New',
    'AngsanaUPC',
    'Aparajita',
    'Apple Chancery',
    'Apple Color Emoji',
    'AppleGothic',
    'AppleMyungjo',
    'Arabic Typesetting',
    'Archivo',
    'Arial',
    'Arial Black',
    'Arial Hebrew',
    'Arial Narrow',
    'Arvo',
    'Athelas',
    'Avenir',
    'Avenir Next',
    'Avenir Next Condensed',
    'Bahnschrift',
    'Bahnschrift Condensed',
    'Bahnschrift Light',
    'Bahnschrift SemiBold',
    'Barlow',
    'Barlow Condensed',
    'Baskerville',
    'Batang',
    'BatangChe',
    'Big Caslon',
    'Bitter',
    'BIZ UDGothic',
    'BIZ UDMincho',
    'BIZ UDPGothic',
    'BIZ UDPMincho',
    'Bodoni 72',
    'Bodoni 72 Oldstyle',
    'Bodoni 72 Smallcaps',
    'Book Antiqua',
    'Bradley Hand',
    'Browallia New',
    'BrowalliaUPC',
    'Brush Script MT',
    'Cabin',
    'Calibri',
    'Calisto MT',
    'Cambria',
    'Cambria Math',
    'Candara',
    'Cantarell',
    'Cardo',
    'Carrois Gothic SC',
    'Cascadia',
    'Cascadia Code',
    'Cascadia Mono',
    'Century Gothic',
    'Chalkboard',
    'Chalkboard SE',
    'Chalkduster',
    'Charter',
    'Clear Sans', // Online popular
    'Cochin',
    'Comfortaa', // Built-in
    'Comic Sans MS',
    'Coming Soon',
    'Consolas',
    'Constantia',
    'Copperplate',
    'Copperplate Gothic',
    'Corbel',
    'Cordia New',
    'Courier',
    'Courier New',
    'Crimson Text',
    'Cutive Mono',
    'Dancing Script',
    'DaunPenh',
    'David',
    'DejaVu Sans',
    'DejaVu Sans Mono',
    'DejaVu Serif',
    'DengXian',
    'Didot',
    'DilleniaUPC',
    'DM Sans',
    'DM Serif Display',
    'Droid Sans',
    'Droid Sans Mono',
    'Droid Serif',
    'Dyslexie', // Paid dyslexia font
    'EB Garamond',
    'Ebrima',
    'Euphemia UCAS',
    'Exo 2',
    'Fira Mono',
    'Fira Sans',
    'Franklin Gothic Medium',
    'Free Mono',
    'Free Sans',
    'Free Serif',
    'Futura',
    'Gabriola',
    'Gadugi',
    'Geneva',
    'Georgia',
    'Gill Sans',
    'Granjon',
    'Hack',
    'Helvetica',
    'Helvetica Neue',
    'Hoefler Text',
    'Herculanum',
    'IBM Plex Mono',
    'IBM Plex Sans',
    'IBM Plex Serif',
    'Impact',
    'Inconsolata',
    'Ink Free',
    'Inter',
    'Iowan Old Style',
    'JetBrains Mono',
    'Josefin Sans',
    'Josefin Slab',
    'Kailasa',
    'Karla',
    'Lato',
    'Leelawadee UI',
    'Lexend', // Dyslexia font
    'Liberation Mono',
    'Liberation Sans',
    'Liberation Serif',
    'Libre Baskerville',
    'Lora',
    'Lucida Console',
    'Lucida Grande',
    'Lucida Sans',
    'Lucida Sans Unicode',
    'Marion',
    'Malayalam Sangam MN',
    'Manrope',
    'Marker Felt',
    'Menlo',
    'Merriweather',
    'Microsoft Sans Serif',
    'Monaco',
    'Mongolian Baiti',
    'Montserrat',
    'MS Gothic',
    'MS Mincho',
    'MS PGothic',
    'NSimSun',
    'New York',
    'Nirmala UI',
    'Noteworthy',
    'Noto Color Emoji',
    'Noto Sans',
    'Noto Sans CJK JP',
    'Noto Sans Mono',
    'Noto Serif', // Built-in
    'Nunito',
    'Open Dyslexic',
    'Open Dyslexic Dense', // We alias OpenDyslexic for a variant with letter-spacing. It's made up
    'Open Sans',
    'Optima',
    'Oswald',
    'Palatino',
    'Palatino Linotype',
    'Papyrus',
    'Party LET',
    'Phosphate',
    'Playfair Display',
    'Poppins',
    'Roboto',
    'Roboto Condensed', // Built-in
    'Rockwell',
    'San Francisco Pro',
    'Savoye LET',
    'Segoe Print',
    'Segoe Script',
    'Segoe UI',
    'Segoe UI Emoji',
    'Segoe UI Historic',
    'Segoe UI Light',
    'Segoe UI Semibold',
    'Segoe UI Semilight',
    'Segoe UI Variable',
    'Seravek',
    'SF Compact',
    'SF Mono',
    'SF Pro',
    'SF Pro Display',
    'SignPainter',
    'SimHei',
    'SimSun',
    'Sitka Banner',
    'Sitka Display',
    'Sitka Heading',
    'Sitka Small',
    'Sitka Subheading',
    'Sitka Text',
    'Skia',
    'Snell Roundhand',
    'STIX Two', // Built-in
    'Superclarendon',
    'Sylfaen',
    'Symbol',
    'Tahoma',
    'Times New Roman',
    'Trattatello',
    'Trebuchet MS',
    'Ubuntu',
    'Ubuntu Condensed',
    'Ubuntu Mono',
    'Verdana',
    // Not including WebDings and WingDings because, like, who can read that
    'Zapfino',
]

export const paragraphMargins = [
    ['Dense', '-0.75rem'],
    ['Half', '-0.5rem'],
    ['Slight Less', '-0.25rem'],
    ['Default', ''],
    ['Slight more', '1.5rem'],
    ['Double', '2rem'],
    ['Over Double', '2.5rem'],
    ['Triple', '3rem']]

export const lineSpacings = [
    ['Dense', '1rem'],
    ['Default', '1.2rem'],
    ['More', '1.5rem'],
    ['Double', '2rem'],
    ['Spacious', '3rem']]

export const wordSpacings = [
    ['Less', '-0.05rem'],
    ['Default', ''],
    ['Slight', '0.05rem'],
    ['Expand', '0.1rem'],
    ['Lots', '0.3rem'],
    ['Spacious', '0.5rem']]

export const letterSpacings = [
    ['Dense', '-0.0375rem'],
    ['Reduce', '-0.02rem'],
    ['Default', ''],
    ['Expand', '0.02rem'],
    ['Wide 1', '0.0375rem'],
    ['Wide 2', '0.05rem'],
    ['Wide 3', '0.1rem']]

export const boldLevels = [
    ['Thin', '100'],
    ['Extra Light', '200'],
    ['Light', '300'],
    ['Default', '400'],
    ['Medium', '500'],
    ['Semi Bold', '600'],
    ['Bold', '700'],
    ['Extra Bold', '800'],
    ['Black', '900'],
    ['Extra Black', '950'],
]

export const paragraphMarkings = [
    'None',
    'Alternating background',
    'Alternating indent',
    'Bold 1st letter',
    'Bold 1st line',
    'Highlight 1st letter',
    'Highlight 1st line',
    'Underline 1st letter',
    'Underline 1st line',
    'Color 1st letter',
    'Color 1st line',
    'Big 1st letter',
    'Big 1st line'
] as const

export const paragraphBorders = [
    'None',
    'Thinnest outline',
    'Thin outline',
    'Thick outline',
    'Thin outline when hovered',
    'Thick outline when hovered'
] as const

export const readingFocuses = [
    'None', 'Highlight', 'Ruler'
] as const

export const readFocusSizeHighlight = [
    ['Thin bar', '-0.1rem'],
    ['Thick bar', '-0.2rem']
]

export const readFocusSizeRuler = [
    ['1 line', '1rem'],
    ['2 lines', '2rem'],
    ['4 lines', '4rem'],
    ['6 lines', '6rem'],
    ['8 lines', '8rem'],
    ['12 lines', '12rem'],
    ['16 lines', '16rem']
]

export const readFocusBehaviorHighlight = [
    'Highlight side', 'Highlight paragraph'
] as const

export const readFocusBehaviorRuler = [
    'Color inside', 'Color outside'
] as const

export const readFocusRulerWhen = [
    'Move on tap, drag, and hover', 'Move on tap and drag', 'Move on tap'
] as const

export const tintBlends = [
    ['Color', 'color'],
    ['Color Burn', 'color-burn'],
    ['Color Dodge', 'color-dodge'],
    ['Difference', 'difference'],
    ['Exclusion', 'exclusion'],
    ['Hard Light', 'hard-light'],
    ['Hue', 'hue'],
    ['Lighten', 'lighten'],
    ['Luminosity', 'luminosity'],
    ['Multiply', 'multiply'],
    ['Overlay', 'overlay'],
    ['Plus Lighter', 'plus-lighter'],
    ['Saturation', 'saturation'],
    ['Screen', 'screen'],
    ['Soft Light', 'soft-light']]

/** Part of script authoring API.
 * These words change in proportion to an associated plurality, in this case plurality of the pronoun.
 * 
 * Sample sentences for each index:  
 * she is   | she was   | she has   | she'd  | she's   | she has | she wants  
 * they are | they were | they have | they'd | they're | they've | they want  
 * I am     | I was     | I have    | I'd    | I'm     | I've    | I want  
 * We are   | We were   | We have   | We'd   | We're   | We've   | We want  
 * - Index 3-5 are contraction endings added after the pronoun  
 * - Index 6 for "other" is pluralization of verbs that follow pronoun  
 * - Index 6-7 for "self" are possessive words
 * 
 * Names use "other single" format and are pluralized in possessive contexts */
export const subjectMatch = {
    otherSingle: ['is', 'was', 'has', "'d", "'s", " has", 's'], // Names use this tense but don't contract 's like "Jane is" -> "Jane's" because it's misleading
    otherPlural: ['are', 'were', 'have', "'d", "'re", "'ve", ''],
    selfSingle: ['am', 'was', 'have', "'d", "'m", "'ve", ''],
    selfPlural: ['are', 'were', 'have', "'d", "'re", "'ve", ''],
  }
  
/** Part of script authoring API.
 * 
 * Common known pronouns and pronoun-agreeing words others may use to refer to a headmate.
 * Reference: https://lgbtqia.wiki/wiki/Neopronouns
 * 
 * TODO: A lot of these will probably not get pronounced correctly by screen reader. */
export const pronouns = {
    // Possessive cases modify names, e.g. Jane -> Jane's.
    appendForNames: ['', '', "'s", '', ''],

    // Very common pronouns
    they: ['they', 'them', 'their', 'theirs', 'themself'],
    she: ['she', 'her', 'her', 'hers', 'herself'],
    he: ['he', 'him', 'his', 'his', 'himself'], // Names use this row, but case 3 modifies names like Jane -> Jane's
    it: ['it', 'it', 'its', 'its', 'itself'], // nonhuman identities, or to avoid people who use "they" to misgender by omission

    // Pronouns based on pronoun shorthands
    e_old: ['E', 'Em', 'Es', 'Ems', 'Emself'], // based on he. Year 1890
    e: ['E', 'Em', 'Eir', 'Eirs', 'Emself'], // based on they. Year 1975
    ey: ['Ey', 'Em', 'Eir', 'Eirs', 'Emself'], // based on they. Year 1975

    // Pronouns based on specific words and phrases
    ae: ['ae', 'aer', 'aer', 'aers', 'aerself'], // based on "air", sounds like her. Year 1920
    thon: ['thon', 'thon', 'thons', 'thons', 'thonself'], // contracted from "that one". Year 1958
    co: ['co', 'co', 'cos', 'cos', 'coself'], // based on Indo-European word "ko". Year 1970
    per: ['per', 'per', 'per', 'pers', 'perself'], // based on "person", sounds like she. Year 1972
    hu: ['hu', 'hum', 'hus', 'hus', 'huself'], // based on "human". Year 1982
    one: ['one', 'one', "one's", "one's", 'oneself'],

    // Pronouns based on phonetics
    ve: ['ve', 'ver', 'vis', 'vers', 'verself'], // based on he/she alternatingly. Year ~1970s
    vi: ['vi', 'vir', 'vis', 'virs', 'virself'], // based on he/she alternatingly. Year ~1970s
    xe: ['xe', 'xem', 'xyr', 'xyrs', 'xemself'], // based on he/she alternatingly. Year 1973. Many unstandardized alts; this is a whole set
    ze: ['ze', 'zir', 'zir', 'zirs', 'zirself'], // based on xe. Year 1997
    fae: ['fae', 'faer', 'faer', 'faers', 'faerself'], // based on she, themed after the Fae with a nonbinary undertone. Year 2013
} satisfies { [key: string]: [string, string, string, string, string] }

/** Part of script authoring API.
 * Common known pronouns and pronoun-agreeing words a headmate may use to refer to theirself. */
export const selfPronouns = {
    appendForNames: ['', '', "'s", '', "'s"], // e.g. Jane -> Jane's, for possessive words.
    singular: ['I', 'me', 'my', 'myself', 'mine'],
    plural: ['we', 'us', 'our', 'ourselves', 'ours']
}

/** Determines an ok zoom to default to, based on screen width. */
export function defaultZoom(): number {
    return window.matchMedia("(min-width: 40rem)").matches ? 1.5
        : window.matchMedia("(min-width: 30rem)").matches ? 1.2
        : window.matchMedia("(min-width: 20rem)").matches ? 1
        : 0.8
}

export const localStorageKey = 'LocketGame' // the only place this app stores anything
export const funcPrefix = '\uF751' // de/serialize functions in JSON
export const symPrefix = '\uF752' // de/serialize symbols in JSON