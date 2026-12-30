# Button Box: design notes

**Promise:** one small choice, then the thread does the work.
**Theme:** someone's old button box. Everything you play with is felt, wood, thread or a button.
**Test for every piece:** if it does not change which thread you would draw, or make you glad you drew it, it goes.

## The pieces

| Piece | Rule | Why it exists |
|---|---|---|
| Tray | 6 by 7 buttons. They fall; new ones drop in. | A small space makes every choice cost something. |
| Thread | Draw through 2+ matching neighbours. | The one verb. Everything else changes how you use it. |
| Buttonhole | Close the thread into a loop: takes every button of that color. | The big payoff worth planning for. |
| Pearl | Matches anything. Circle a button, or use 7 on one thread. | Rewards skill with more options, not points. |
| Picture | Each color sews itself in. It previews what a thread will sew. | The goal, the progress bar and the prize in one. |
| Cotton | Sews with any thread. | The baseline. |
| Silk | Only threads of 5 or more. | Asks you to wait and build. |
| Glass | Three at a time. | Asks you to be small and exact. |
| Metal | Only buttonholes. | Asks you to plan a loop. |
| Knot, tight knot | Clear beside it once, or twice. | Makes *where* you clear matter. |
| Spool | Sews 6 when it reaches the bottom. | Makes columns matter. |
| Moth | Unpicks 1 a move until its button is cleared. | Makes *when* matter. |
| Tray shape | Gaps and corners. | Changes who is a neighbour. |
| Unpick | 3 undos a picture. | Room to try things. |
| Thimbles | Silver and gold for few moves. | The reason to sew a picture twice. |
| Mercy | 4 moves that sew nothing, and the tray deals a square. | No picture can drag on. |

**Cut or merged:** lives, timers, score, streak loss, a fifth color (it made careless play as good as clever play), and the gold wild button (it was confused with the gold award; it is now pearl).

## Game
- 48 pictures in 8 drawers of 6. A drawer opens when 4 in the last are sewn. Two pictures are always waiting in an open drawer.
- Ramp: 1 thread, 2 buttonhole, 3 pearl, 4 silk, 5 knots, 7 glass, 8 spools, 10 metal, 13 tight knots, 19 moths. Everything combines from 25.
- Gold is measured, not guessed: a test player sews each exact tray 110 times and gold is about its best one in seven. It runs from 7 moves to 19.
- Today's picture gets harder from Monday to Sunday, and is the same for everyone.
- Keepsakes: any photo, 32 by 32 stitches.

## The refinement passes
**As an Apple designer.** The counter says what is left ("12 moves left for gold") instead of making you subtract. The week is a card of buttons, and one more is sewn on each day. Locked hoops step back. Wood, brass and cloth got real light and soft shadows, and the printed crosses sit exactly in the weave.

**As a game designer.** Three rules came out of it:
1. **The face is sewn last.** Cups, fruit and creatures get eyes, a smile and a little blush as the final stitches, never before. Unfinished pictures hide them, so finishing is a small surprise. A finished picture blinks. See `FACE` in pics.js; its two thread colors are never playing colors.
2. **Someone lives in the box.** Pip, a felt mouse, says the hints, watches your finger, hops for a long thread, droops when a color will not sew, dozes when it is quiet, and is asleep on Today after nine at night. The thimble you win drops onto Pip's head. Pip never interrupts and never needs anything. See pip.js.
3. **Learn first, then the daily.** A new player meets three easy pictures before the daily picture opens.

Also: colors sparkle when they are done, long threads count themselves, and buttons rain at the end. Six pictures were redrawn (hedgehog, fox, crab, kitten, sweater, scissors) and all 48 trays were measured again.

## The third look: one room, one light
Everything is lit by the same window, so it all looks like it sits on the same table.
- **Buttons are carved, not drawn.** `light.js` works out a height for every pixel and lights it: satin, silk, glass, metal, pearl. Each one is made once and kept.
- **The tray is a beech box lined with wool.** Sunlight comes through a branch and drifts over it; at night it is moonlight. The light is kept faint on purpose: any stronger and one color in the sun looks like two.
- **Buttons have weight.** They pour in, squash a little and knock on the wood. A needle sews every stitch.
- **Sound is a music box in a small room.** Each drawer has an old tune (Twinkle, Greensleeves, Brahms' Lullaby and so on, all in the public domain). Each button on a thread plays the next note, and a finished picture plays the opening through. See `TUNES` in draw.js.
- **Pip is needle felt:** stuffed, fuzzy, with glass-bead eyes.

**Hello.** The first launch is a hoop that sews the word "hello". One button lifts the lid of the box, straight onto the first tray. There is no tour. It appears once; Erase All Progress brings it back, and it steps aside if progress arrives from another device. See hello.js.

**Never wait.** While Today is on screen, the next pictures' buttons are carved one at a time in the background (`warm()` in app.js).

## UX
- Three tabs: Today, Pictures, Keepsakes. One full-screen table. One kind of sheet.
- Teach by showing: a ghost thread on the first three pictures, then one card the first time a new thing appears.
- You cannot lose. A half-sewn picture waits for you.

## UI: iOS 27, checked against Apple's Human Interface Guidelines (December 2026)
**One rule decides everything.** Handmade things are content. Controls are Apple's. Felt, wood and thread never appear on a button, bar, sheet or menu.

**Color lives in the pictures.** Screens are the system's own light gray or black. Today's card and the table while sewing carry the drawer's color, pale behind the bars and fuller below. An app-wide tint was tried and dropped: it fought the artwork.

| Apple says | So here |
|---|---|
| Glass is for controls and navigation, never for content | Bars, round buttons, menus and sheets are glass. Cards are plain system material. |
| iOS 27 glass diffuses more, with a darker edge and brighter highlights | `.glass`: diffusing body, clear bright rim, dark hairline |
| Content controls may turn to glass while a finger is on them | The thread holds its buttons in a drop of glass, and lets go when you do |
| Large titles fold into the bar on scroll; the bar is uniform and opaque | `#nav` |
| Tab bars navigate, never act; filled symbols; one-word labels | Three tabs. Slide a finger along them and the glass follows. |
| A tab bar with an accessory may shrink as you scroll down, and returns at the top | The picture in progress rides above the tabs, like the player in Music |
| More opens a menu, menus grow from their button, icons sparingly | The three dots: Start Over, Guide, Sound |
| Close sits top left in a sheet; swipe down always works; a grabber only if it resizes | `sheet()` in app.js |
| Confirm destructive choices next to what was tapped | `ask()` |
| One or two prominent buttons per view; one color, one meaning | Plum means "do this". Red means "this deletes". |
| 17 pt body, 11 pt minimum, follow the person's text size | Apple's text styles in rem, SF Pro everywhere |
| 44 pt targets | Every control |
| Launch screens copy the first screen, with no logo | `BLANK` in build.py |
| Icons: a few filled, overlapping shapes, no baked-in shine | `ICON` in build.py |

**Status bar.** Apple has retired the see-through status bar for web apps. iOS 27 gives it the color of a solid, fixed bar across the top of the page, so every screen has one. Do not make `.nav` see-through.

- Also respected: Dark Mode, Reduce Motion (cross-fades), Reduce Transparency, Increase Contrast.
- Every color also has its own button shape, so color is never the only clue.
- Designed at 440 by 956 pt (iPhone 18 Pro Max), checked down to 375 by 667.
- At a desk (mouse, not installed) the app sits in an iPhone 18 Pro Max drawn to scale: 78.0 by 163.4 mm, 440 by 956 pt screen. See `js/frame.js`. On a phone the page is the screen. The Dynamic Island's size is an estimate.

## What a web app cannot do on iPhone
- Haptics while dragging. Taps on controls can tick; the thread cannot. This is the main reason to go native later.
- Bend the page behind glass. Safari has no way to do it yet, so on iPhone the rim of each control is lit rather than refracted. Chrome and Edge do bend it. The glass on the thread is drawn by the game and looks the same everywhere.
