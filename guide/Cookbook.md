# Cookbook

This guide is for writers interested in adding programming bits to their game! It also serves as a reference. For non-programming authorship, [see Writing.md](https://github.com/ThinkAndWander/Locket/blob/main/guide/Writing.md).

## FAQ

### How do I debug?
Write `debugger;`, open `index_debug.html` and then use your browser's developer tools, usually with F12. It should automatically pause there so you can step through and look at everything in your script.

### How do I set variables?
You need code, which you can type in backticks like `` `this` `` or like
````
```
this, for multiple
lines.
```
````

Write `` `c.myVariable = 5` ``, or other values you want to set it to. You can name `myVariable` anything as long as it starts with a letter or underscore and has no punctuation, unicode or spaces in it. Here are 3 examples:
```js
`c.numberInLine = 1`
`c.plant = "lavendar"`
`c.manyThings = ["this", "has", 4, "values"]`
```

And you can access these like:
```js
`c.numberInLine`
`c.plant`
`c.manyThings` /* this is the collection of stuff */
`c.manyThings[0]` /* first item in the collection */
```

When you type it in-line in the story, like `` `c.plant` ``, it will put its value on the screen. If you set a value or if it can't find the one you mentioned, it won't affect the screen.

The `c` in front of every line of code stands for "context". Data in `c` is visible to every part of the story.

### How do I ask the player their name?
You'll need both HTML and Javascript, but don't worry, you can copy and edit! Type HTML anywhere and Javascript in `` `code` ``.

Use this HTML and Javascript:  
```html
<input id="nameGoesHere" type="text">
```

```js
game.story.callbacks.afterLoad.push(() => {
  const myElement = document.getElementById("nameGoesHere")
  myElement.addEventListener("input", () => {
    c.playerName = myElement.value // Do anything you want!
  })
})
```

This uses `afterLoad` to wait until the HTML is ready so we can find the loaded `myElement` input. Then it adds an input event that runs whenever the text in `myElement` changes. That code snippet says to record the new value into `c.playerName`.

Look up [web beginner tutorials](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core) to learn more!

### How do I make fork links from code?
Use HTML to make a button with the `data-fork` attribute set to the exact name of your fork, but in lowercase:

```html
<button data-fork="fork here">Text</button>
```

You can also run Javascript as a side effect when the player clicks it:

```html
<button data-fork="fork here" onclick="c.example = true">Text</button>
```

## Programming API
Story code will execute as Javascript if it's in a code block. Custom JS can also execute with access to the API, but it won't execute as HTML because there is no clear place to inject it. To debug code, write `debugger;` on its own line, and as long as you have your browser's dev tools open, it will pause and go right to the code so you can step through it.

Code executes as multi-line for \`\`\` code blocks \`\`\` or if it has an `=` sign. Otherwise, it executes as single line, which will automatically add string results to the screen. Multi-line code can do this too, but it has to type `return` first. (In technical terms: single lines eval() and print their result to the screen, while multi-line supports multiple statements and requires explicit returns to print to screen.)

The API grants full access, with some guarantees. Undocumented features are subject to change unexpectedly.

### API Members
`c`: Stands for context. This Javascript object is the only safe place to put variables, and a dedicated place to share variables between scripts. If you want to keep variables, define them here so they get saved! See section "Saving and loading with side effects" for detailed info.

`game`: Provides access to the game and app options, to the entire story, the error log and the player object. It's defined in `model.d.ts`, or you can use intellisense in the browser to understand it.

`characters`: Provides access to all known non-player characters in the game. It's defined in `model.d.ts`, but most of it is in `characters.ts`. Intellisense helps here too.

There are some special code things added by Locket:
- `c`, which is a really short abbreviation of "context", because you'll use it a lot. It's a JS object and whatever is set on it can be used between scripts and will be saveable. If you make up your own variables, they won't normally be saved with the game and will not be preserved between scripts or forks.
- `game`, which lets you change most things
- `characters`, which has every character
- `api`, see the "Dependable API Members" section

### Dependable API Members
The `api` object contains the following objects or functions that are guaranteed to exist, although their contents may update unless specified otherwise:
- **getName**: Returns the name of a given headmate object, respecting plurality preferences. See `listNames` in placeholders.ts.
  - signature `getName(headmates: headmate[], format: listNameFormat): string`
- **getNames**: Returns one string containing the names of all the given headmates. See `getName` in placeholders.ts.
  - signature `getNames(headmate: headmate): string`
- **getTags**: Returns the author-supplied tags of the given fork object (not its name as a string, but the actual object).
  - signature `getTags(fork: fork): string[]`
- **getTheme**: Returns the actively-applied theme object. See `theme` in model.d.ts.
  - signature `getTheme(): theme`
- **goto**: Loads the given fork object.
  - signature `goto(game: game, fork: fork): void`
- **marked**: The Marked.js object that parsing is done with, including all extensions made by Locket itself. `marked.parseInline(text)` can be called from Javascript to add output to the screen from Javascript that's formatted in Markdown.
- **pronounify**: A function that takes a string and returns the placeholder-injected string. See `injectPronouns` in placeholders.ts,
  - signature `(headmate: headmate, text: string, soloFronting?: boolean): string`
- **parseForks**: A function that takes a string representing a fully unparsed game and creates an array of forks. This can be used to parse a full story at runtime.
  - signature `(text: string): fork[]`
- **parseFork**: A function that returns a fork and its descriptors based on the content string, which should not have fork names or descriptors.
  - signature: `parseFork(content: string): fork`
- **parseForkDescriptor**: A function that returns a valid fork descriptor, or undefined with errors logged.
  - signature: `parseForkDescriptor(text: string): forkDescriptors | undefined`
- **parseForkDescriptors**: A function that returns all fork descriptors found and parsed from the given content, as well as the content without that.
  - signature: `parseForkDescriptors(content: string): [forkDescriptors[], string]`
- **parseText**: A function that applies placeholder injections to any given text and returns the resulting markdown string.
  - signature: `parseText(text: string)`
- **pronouns**: An object with many third-person pronoun sets, see `pronouns` in consts.ts
- **pick**: Returns one of the arguments at random. This works for any type of thing, but is commonly used for varied text.
  - signature `pick(...rest: unknown[]): unknown`
- **pickRemove**: Randomly picks and returns an item from the given arguments, permanently removing it from the array.
  - signature `pickRemove(array: unknown[]): unknown`
- **selfPronouns**: An object with singular or plural first-person pronouns; see "selfPronouns" in consts.ts
- **subjectMatch**: An object with words that change according to pronoun usage, see `subjectMatch` in consts.ts
- **version**: A value that increments for each public change to the engine, starting at 0. It does not reset across major versions.

### Dependable HTML IDs  
To ensure that extensions of Javascript (or user CSS!) can reliably reference the HTML, these following HTML IDs are guaranteed not to change unless the element (and concept) are removed from the game:
- `overlay`: Covers the whole page and is used for theme tint
- `leftGutter`, `rightGutter`: The gutters used to tint the sides
- `page`: The center portion which contains all but the gutters
- `headerBar`: Contains the header
- `headerSettings`: The button that activates Preferences page
- `headerUndo`: Reloads the previous fork, if any
- `headerRedo`: Reloads the next fork that was last undone, if any
- `mainColumn`: The reading column and input textbox
- `outputArea`: Contents of the reading column
- `inputArea`: The input textbox element
- `preferences`: The Preferences page
- `prefsFilterHue`, `prefsFilterHueNum`: Filter slider & spinner
- `prefsFilterSaturation`, `prefsFilterSaturationNum`: Filter slider & spinner
- `prefsFilterBrightness`, `prefsFilterBrightnessNum`: Filter slider & spinner
- `prefsCustomFilter`: textarea element whose contents get appended to a `filter:` css style on body element
- `prefsTint`: The tint input element whose value is a color (in *any* format). Opacity is ignored.
- `prefsTintOpacity`, `prefsTintOpacityNum`: Tint slider & spinner
- `prefsTintMethod`: Sets mix-blend-mode on the overlay element
- `prefsCustomCSS`, `prefsCustomJS`: the textarea elements for user CSS/JS, in case they want to send JS to the CSS textarea

### Dependable CSS Variables
While most values are accessible from Javascript, it's a lot simpler and clean to give access through CSS. This helps especially with respecting user choices. This includes:
- `--fallback-fonts`: Value is `"STIX Two", "Noto Serif", serif;` and this doesn't change. Use it when you wish to set the font-family, so that you don't wipe out fallbacks.
- `--api-pref-zoom`: Value is a number as a string, from 0.8 to 4.0. Defaults are 1, 1.2, and 1.5 depending on screen size.
- `--api-pref-font`: Value is the user's current font, including write-ins. If none is set, this is an empty string. Ideally, the user font choice should never be overridden.
- `--api-pref-font-weight`: Value is the user's baseline font weight, default 400. Font weights go from 100 to 950; keep in mind that most fonts fallback to 400 or 600 (regular or bold) because they can't display other weights. Only variable fonts can do that, and the supported range depends on the font. Try [Font Info.app](https://fontinfo.app/) to determine what range your font supports, or your browser's dev tools for fonts.
- `--api-pref-spacing-paragraph`: The vertical margin between paragraphs is `1rem` by default and ranges -0.75rem - 3rem.
- `--api-pref-spacing-line`: This is line height and is `1rem` by default. It ranges 1rem to 3rem.
- `--api-pref-spacing-word`: Word spacing is `0` by default and ranges -0.05rem to 0.5rem.
- `--api-pref-spacing-letter`: Letter spacing is `0` by default and ranges -0.0375rem to 0.1rem.
- `--api-pref-show-disabled-status`: `false` by default, but can be `true`. When true, controls will add the unicode No symbol instead of graying out.

### Dependable CSS Names
A small collection of useful classes that will not change.

- `.clearfix`: Use on the container of a floated element to ensure content goes beneath it properly.
- `.sr-only`: Hides content off-screen, but leaves it accessible to screen readers. Use this only to provide an alternative read-out to screen readers for text, since aria-label doesn't work with text. The shown text should have `aria-hidden=true`. This is used by the text alting syntax. Almost any other use is bad for accessibility.

### Dependable Hooks
This is part of the game object, as exposed to scripts. Hooks are author-provided functions that run automatically in certain conditions. These are arrays, and can be used like this:
```js
const exampleFunction = () => {}
game.story.callbacks.afterLoad.push(exampleFunction)
```

When some hooks are added, they don't get cleared. If the code that adds it runs more than once, it's possible to accidentally add it multiple times. To avoid this, store a variable in `c`, such as:
```js
if (!c.hasAppendedCallback) {
    c.hasAppendedCallback = true
    game.story.callbacks.globalAfterLoad.push(/* Put function here */)
}
```

Hooks that don't get cleared are saved when the user saves.

The available hooks are:
- `afterLoad`: Runs after this fork finishes loading, which is good for setup scripts and ensures programmatically-appended output is in the DOM tree. To run after _rendering_, use [requestAnimationFrame](https://developer.mozilla.org/en-US/docs/Web/API/Window/requestAnimationFrame) from within the callback. These hooks get removed afterwards.
- `beforeUnload`: Runs when this fork would unload, from closing the game or by any means. Use this to de-register global event listeners, or if you need to remove event listeners from page elements that are part of the game. These hooks get removed afterwards, and then if another fork is loading, a snapshot is made just before.
- `afterPreferenceChanged`: Runs after a user saves changes to their preferences (specifically, after they return to the game). Use this to update derived logic, such as theme-derived colors. These hooks do not get removed afterwards.
- `beforeSave`: Runs just before saving is performed. Use this to copy arbitrary data to `c` so that it saves with the rest of the game.
- `globalAfterLoad`: Runs after any fork finishes loading, and before non-global afterLoad hooks. It's similar to afterLoad, except that it doesn't get removed afterwards.

## Using syntax from HTML or Javascript

### Output to this fork from Javascript
To output with the syntax of Locket, use `output`. This does not add forks. Example:
```js
api.output("## A big header")
api.output("You encounter something strange...")
```

### Manipulating forks and fork content
All fork content loads at once unless a script dynamically adds new forks, so you can edit the `content` of a fork object, or delete forks, or add forks as you please. Editing fork names or tags you didn't write may break things. There are 3 caveats:
1. Story contents are prone to frequent updates in Locket's codebase
2. The content of a fork will not process `@fork` or `@@fork descriptor` syntax
3. Edits will not be saved and loaded automatically; see [Saving and loading with side effects](#saving-and-loading-with-side-effects)

Examples:
```js
const aFork = game.forks.filter(fork => fork.name === 'theForkYouWant')[0]

// Editing a fork, you can also edit descriptors
aFork.contents += `
Once upon a time there was
a bear and an owl.`

// Removing a fork
const index = game.forks.indexOf(aFork)
game.forks.splice(index, 1)

// Adding a fork (see the definition of 'fork' and 'forkDescriptors' in model.d.ts)
game.forks.push({
  name: 'example new fork',
  content: `
    Once upon a time, there was
    a bear and an owl.
  `,
  descriptors: [] // add here if any
})
```

For dynamic fork parsing, the api includes `parseForks`, `parseFork`, `parseForkDescriptor`, `parseForkDescriptors` and `parseText`, as covered by section "Dependable API Members". (It may help to see how these are used in `parser.ts`.)

### Saving and loading with side effects
By default, game data such as user preferences, the game state, global hooks and everything in the `c` object are saved. If you make persistent changes to other parts of state or rendered elements in the DOM tree, you'll need to add a script to save and load these manually so that your changes do not get lost between saving and loading. Here's an example using callbacks and `c`; the variable names aren't special:
```js
game.story.callbacks.beforeSave.push(() => {
  c.example = 'anything you need to serialize'
  c.restoreStateEdits = true
})

game.story.callbacks.globalAfterLoad.push(() => {
  if (c.restoreStateEdits) {
    c.restoreStateEdits = false
    /* read c.example and perform manipulations */
  }
})
```

It's possible to roll back history, and when this happens, callbacks will be made with isUndo (the first argument) set to `true`. This is useful in tracking state:
```js
c.countingVisitedForks = 0
game.story.callbacks.globalAfterLoad.push((isUndo) => {
  if (!isUndo) {
    c.countingVisitedForks += 1
  } else {
    c.countingVisitedForks -= 1
  }
})
```

To parse text without outputting it to the screen, use `parseText`.

Locket syntax is applied by using `pronounify`, then `marked.parseInline`. These steps are simplified as parseText. Example:
```js
api.parseText(`
  @exampleFork
  %I'm happy this works!
`)
api.marked.parseInline(`
  @aNewFork
  something that should appear in this fork.
`)
```

### How to make fork links from HTML
Use HTML to make a button with the `data-fork` attribute set to the exact name of your fork, but in lowercase:

```html
<button data-fork="fork here">Text</button>
```

Currently, there is no support for fork descriptors using this method.

## Authoring with theme colors
TODO: describe how to read and manipulate theme here.

## Randomization that stays the same after reloading
Use `api.random()` instead of `Math.random()`, because the engine uses a seeded randomizer, tracking both the seed and count of numbers generated to stay consistent across loading and all undo history. (Note: it won't stop savvy players from cheating. It's not very important for individual gameplay.)