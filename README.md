# Final Project

- [x] Read the [project requirements](http://game.singh.gg/docs/project/requirements).
- [x] Replace the sample proposal below with the one for your game idea.
- [x] Submit your proposal by November 17 @ 23:59 and get it greenlit by Vik.
- [ ] Place any assets in `assets/` and add them to `src/assets.js`.
- [ ] Decide on a width and height inside `src/config.js`. They will most likely be determined by the size of the assets you find. Pixel-art game? Set `PIXEL_ART` to `true`.
- [ ] Build one feature per branch, constantly referring to your contract to keep yourself on track.
- [ ] Keep the **Checks** workflow green: write JSDoc as you go, and put shared typedefs in `src/globals.d.ts`.
- [ ] Push the `slice` tag before class on December 8.
- [ ] Amend your contract and add the Playtest section by December 11.
- [ ] Record your video in Teams and share it with Vik, fill in the Final evidence tab of the Contract Builder, download the itch.io build (see below), and upload to the game jam by December 17.
- [ ] Good luck, you got this!

## 🕹️ itch.io Build

Every push to `main` runs the **Build for itch.io** workflow, which bundles and minifies your game. To get the build:

1. Open the **Actions** tab of your repo on GitHub and click the latest **Build for itch.io** run.
2. Under **Artifacts**, download **itch-build**. It's a zip with `index.html` at its root.
3. On your itch.io game page, set **Kind of project** to **HTML** and upload the zip.

Using Matter.js? Uncomment its `<script>` tag in `index.html` and the build will include it.

---

#  Proposal - Man Fairy

## ✒️ Pitch

This game is going to be a fantasy type rpg game. You are going to be chased by an evil man fairy that is trying to kill you because you stole his wand. The controls are going to use “w a s d” to move, and to attack with your wand you press “Enter”. You will have pouches hidden around the map that you can use to collect fairy dust, this will allow you to increase your damage to your opponent. As well, after you kill the fairy you will be given a stone that will increase your health allowance (3 hearts → 4 hearts).

## 📜 Contract

[Open in the contract builder](https://game.singh.gg/docs/project/contract/#c=pVjfj-PGDf5XCD3tFop3963wW3J3bVM0uAX20ENR5IGWaGni0YwwpKwYQf73ghz9sL27aHx5WKxtkZyZjx8_UvNbcaTELoZi-1QW4sRTsS1-wgB_Q5dOUJRFR92OEhfb_xYfWh8JPsS-d6Epfi6Lo6spFtuiKIsUR7X5rXBCXbEtGu6KsgjYUX4ex0Cp2H73VBZ9dEG42D6WxdhSUgNO1QMLCvFDURZ1DPS1pVBsi09HSieQhIGduBjABZCWoMGOwDygdtgk7KDCADsCSa5pKFF9bloCR_tydJXEdCpzgHikVIIdG3psqITe46kEDLVZu8CShkoXZtjHtMTbFGXRYxKHvtgWXzRA9jXXJTaMMR028MMg68JqcBG3whCi6NYTYdVSrcHFdcSCXZ_Rq2I94cjk9_rp93KB2gX-Nqh_PNvGi_60-YUv4X9OxOxCAz_CnZ7_bOP3wG0c-TVOCiRUMQi6oK5qULv9nhIFsQcpevVDgVMc7G9gAokZwSW9dyMgMNT6pItHKuFTEEr6FUWwOsCdRKii91SJuSUaMdUl7I289cByb3h_4kq9EsmQAuzUVTIfcu65SkTh_iKpL_bbdMjRSWv20_ZL2A0CIQL92nsMaNSM-3XvjqFxRwq35rJxckMuL5P1ORDsEoaqhZ4S7AllSAQdpcaqQWFEF8p8mip2nROGGAAFPCELPD2eZarGE1_y_AcLTgyYSFNWZxi6yLKE00dT4XkNORIdbid0eyOhKYgTR_zwST-cNr9wLrSLZ8-uOgz9K45nF82YblopSGlRgA5DZtMGsrvazUqw0gz6OFTt4tUSemmBJYYrqfgc_Akor7h3Sj0rHM2TYwWu91jRrYDJqf9m1nxpCT60VB3Y1Grv4wg9MpNRw47pAvopwSWQKfJ-CFbuduTKIzO0yIDwz5ePsYKdj9Vh0tFTTzXtGbhFVeXdCbqYSOs_QAyUYfDuaLzRhDU-7tDzpt7IFQHf32tmIseOlq0xxJS3Rrq5I2m9nm3vVpCnelqB_qrH-z4rkX7MLfOj0mHNweP_E-FMuIdn-5ejzVq8cvjS1hbSdZ6Vde-LdpbLDg-UuT1iEOBRH7kA-xSDzKJVtZiwkon5NXbYTE4UqDtt4Cv6gzpOnDC-l-BClQgV4FMc0uSnKX6yOIlUtxmc6GqdeWatvcyrIWkbm6Q2B8pJXZbTCpnUnuq8z0gM2jyrFkNDWdG13Zj7n07wOgfpYv-won7Rmv5D-V105ycMFuVtVToL-yqTyvd1E_vo_dxxJ5mSNsWhaSHF2HEJA88NF_8C6JuYnLSd1gGGKC0lYNc5j0kLby5lhQgUOMWYrsIvWlbTnGnL7p3bg8r9Y6lG4dypdsT3G4AvV0K49EQYZ498LsfagR5nY41XWpQN_CcOMDrv8yI7mgLgZeCxdVU78dx42OGvrhu62QoDYF3b_Igenq7DmjZIhMP0CzBVMdSZ-XCnuJH1tb9aZ4uC_v6Sv2uOVJY4iyIGpbRUS3ZmMl-D0rvqQDUMvVm8xenFA2XgW2mN7ubpMKFQo-T8_kUwveTvp1f0_NqqdOPUBx0Di0KIKubKC03sQkLDW4fcIdhYGGL4jiX2l0hOTHehPifiNG4pX8HHyPSqV7NgElaFqym50NwKUtzdOkMPTks3yUfHuo93Rg7b4Zt13aoz1Nlb-Wkjabw4tcYz3HQKXctmOrc9MfIiBBqV9RNTNnABqu2TYehrfV8aJ85rEs51Vjm3LLHGWjX-Vkzbof7TmC6QDu5BO96HOGhTe4WoueWeMNg0amZWtUfHbuenc_ceRelh6pSIlwaY2xJnUBUKg1w5vHkLSw2sFmHFTqOcbfFGsLhPN4Klg43wg7NW_fCaYDOJFnEqcxslXubUST71yPoGxn1yQlcHfl6L7KwfpsU6A7DOvzmmGoQoN2tVuFWsXpdaLht4rwW_BxRgcJ1OWZkoY553yulV00aflB81JMqh6W2TM5fOWoBpYA6WHdYQpzhc1aa9EJwVtU3RYfJ38fYXyIjfdhmgr60G4jp9_jvfWcw_GK5_x44-Hym9fV_wrxhtBNkPKk1ZPxptaBLPbkVsxdL6rRrj1Ha13zrixWG6MpnNZ9KaXuarn7mnLLI1MKW1EanlPBA1FCihf-P2Zjplbt2X5ayHhc_Llm_NBX3rHdg05-czX70DWLN9t9ynkUPHNJJRLzBcrXdTE51zwJmOK6Yre9_xr1rkq3IwsSWs33jBveKzIqse-QTlvGgeG9RAFWNH2pPikP4Yyj___j8) · Fingerprint `9a9871`

**Team**: Chloe Copping · **Total**: 105 / 100

| Type | Item | Pts | Owner | Where | Done when | Partial |
| --- | --- | --- | --- | --- | --- | --- |
| Core | Global state machine | 10 |  | `src/states/` | Every transition in the game state diagram can be triggered in the game, so the victory, game over, title page, play, and the instructions for the game. | Title, play and game over work. But victory, and instructions cannot be reached. |
| Core | Instructions | 5 |  | `src/states/InstructionsState.js` | Pressing I (for instruction) shows the instructions page containing the different controls that you use to play the game (w a s d to move, Enter to attack (to collect the reward, fairy dust) and Esc to return back to the title screen) | Screen shows with the control, but no explanation of the game is given. |
| Core | Git usage | 5 |  |  | One branch per feature merged into main, with commits on at least 10 different days. | Branches are used, but most commits are in the last week. |
| Core | Inheritance | 10 |  | `src/entities/Entity.js, and src/entities/Pickup.js` | Entity is the player and the man fairy. Pickup is for the fairy dust pouch and the health stone. | Only entity file structure is in place. |
| Core | Types & JSDoc | 10 |  |  | The Checks workflow passes on the final commit, every function and class has a JSDoc block, and typedefs shared by more than one file live in src/globals.d.ts. | The Checks workflow passes, but some functions or classes have no JSDoc block. |
| Feature | Wand Attack and Fairy Dust | 10 | Chloe Copping | `src/states/player/PlayerAttackState.js, and src/states/player/FairyDustPouch.js` | Pressing Enter makes the wand swing in front of the character and damages the enemy. Walking on the pouch, increases your damage by 1 and removes it from the screen. | Wand swings with damage, but the pouch is collected and does not change the damage. |
| Feature | Man Fairy and HealthStone | 10 | Chloe Copping | `src/entities/ManFairy.js, and src/entities/HealthStone.js` | The Man Fairy follows the player through rooms, using the A\* algorithm or another similar one, every time he touches the player the health decreases by 1 (if it's 0, then the player dies).  The health stone is given when the Fairy is at 0 health then, dies. You will then be given a health stone which makes your maximum health an additional 1. You will then have to kill the second enemy (there are 8 in total). | Man Fairy works and can switch rooms, but the health stone is picked up but does not change the health status. |
| Technique | AI / pathfinding | 10 |  | `src/strategies/AStarStrategy.js` | While a fairy is still alive, this algorithm will be running non-stop. | Fairy finds the player, but never loses the player and starts wandering. |
| Technique | Observer | 5 |  | `src/ui/HeartDisplay.js, and src/entities/Player.js` | The heart display subscribes to the player, and will show when the player will have a new max health. | Hearts update when having damage, but not when the max health increases. |
| Technique | HUD & fonts | 5 |  | `src/ui/HeartDisplay.js and src/ui/DustCounter.js` | Heart and dust counter are visible when playing. The rest of the screens will not show this. | Hearts are shown, but not the DustCounter |
| Technique | Sprites | 5 |  | `src/assets/images/` | The player, Man Fairy, pouches and the stone will use sprites. | Player and Man Fairy are sprites, but pouch and stone are not. |
| Technique | Animations | 5 |  | `src/entities/Player.js, and  src/entities/ManFairy.js` | The player animates when walking, attacking or when getting rewards. The Man Fairy will animate when attacking you. | Only the player has an animation. |
| Technique | Goal structure | 5 |  | `src/states/game/PlayState.js, VictoryState.js and GameOverState.js` | Losing full health goes to game over state, killing all the enemies goes to victory state, and the play state will be when the user is still playing the general game. | Victory works, but not the Game Over state. |
| Technique | Entity state machine | 10 |  | `src/states/player/, and src/states/fairy/` | The player switches between idle, walking and attacking, and the Man Fairy switches between idle, chasing, attacking and dead. | Only the player has working states, and the fairy has one behaviour. |



## 🤖 State Diagram

### Game States 
```mermaid
stateDiagram-v2
    [*] --> Title
    Title --> Play: Enter
    Title --> Instructions: I
    Instructions --> Title: Escape
    Play --> GameOver: hearts == 0
    Play --> Victory: all fairies defeated
    GameOver --> Title: Enter
    Victory --> Title: Enter
```
### Player States 

```mermaid
stateDiagram-v2
    [*] --> Idle
    Idle --> Walking: W A S D pressed
    Walking --> Idle: no movement key pressed
    Idle --> Attacking: Enter
    Walking --> Attacking: Enter
    Attacking --> Idle: swing animation ends
    Idle --> Dead: hearts == 0
    Walking --> Dead: hearts == 0
    Attacking --> Dead: hearts == 0
    Dead --> [*]
```

### Man Fairy States

```mermaid
stateDiagram-v2
    [*] --> Idle
    Idle --> Chasing: player within chase range
    Chasing --> Idle: player out of range
    Chasing --> Attacking: player within attack range
    Attacking --> Chasing: attack ends and player moved away
    Idle --> Dead: health == 0
    Chasing --> Dead: health == 0
    Attacking --> Dead: health == 0
    Dead --> [*]
```


## 🗺️ Types Table

| Thing with types | Base class | Subclasses                                                                                                      | What the base class shares                        |
| ---------------- | ---------- | --------------------------------------------------------------------------------------------------------------- | ------------------------------------------------- |
| Pickup | `Pickup`  | `FairyDustPouch`, `HealthStone`, | Position, sprite, collision with the player, `collect()`  |
| Character            | Entity          | `Player`  `ManFairy` |  Position, size, health, sprite, state machine hitbox `takeDamage()`| 
| Tile | — | — | Sprite, or blocked movements |

## 🧵 Wireframes

![Title screen](./docs/wireframes/title.png)

The font will be more whimsical, but this was the best of given options.

![Gameplay](./docs/wireframes/play.png)

The level and score sit in the top corners, with the hearts next to the score, so the middle of the screen stays clear for the player and Man Fairy.

## 🎨 Assets


### 🖼️ Images

1. **Map:** [Free forest top down pack, 16x16](https://lamorapedia.itch.io/grasslands-free)
2. **Player:** [LuizMelo's Wizard Pack](https://luizmelo.itch.io/wizard-pack)
3. **Man Fairy:** [Elthen's Fairy Sprites](https://free-game-assets.itch.io/free-2d-fairy-sprite-sheets)
6. **Accessories & Hearts:** [Game - itch.io](https://itch.io/queue/c/5056770/game?game_id=367853&password=)


#### Backup Options

1. **Map:** [Simple Forest Top-Down Pack by Brendon Bancer](https://brendon-bancer.itch.io/topdownpackforestpack)
2. **Player:** [TINY QUESTERS — Free Warrior by bobddadoo](https://bobddadoo.itch.io/tiny-questers-warrior)
3. **Man Fairy:** [Free 2D Fairy Sprite Sheets by Free Game Assets](https://elthen.itch.io/2d-pixel-art-fairy-sprites)
4. **Accessories & Hearts:** [Game - itch.io](https://itch.io/queue/c/5056770/game?game_id=367853&password=)

### ✏️ Fonts

- [Fabela](https://www.dafont.com/fabela.font) by Typodermic Fonts for the title text.
- [Fabiola Thomson](https://www.dafont.com/fabiola-thomson.font) by Typodermic Fonts for all the rest of the text.

### 🔊 Sounds

- The sound effects and music come from [CS50's Zelda](https://github.com/games50/zelda) by Colton Ogden. The game is inspired by the Zelda Ocarina of Time, so I wanted to
  keep the zelda sounds in this project.

## 📦 Code Packages

None. Everything outside `lib/` is my own code or taken from previous assignments.

---

## 🎬 Final Submission

> [!note]
> For the final, fill in the **Final evidence** tab of the Contract Builder (video timestamp, code link, and self-assessment for each row), then replace your contract section with the updated Markdown.

Video shared with Vik in Teams on _date_. Our itch.io page is _link_.

## 🧪 Playtest

> [!note]
> Fill this in with your contract amendment by December 11.

What our playtesters told us:

-

What we're changing because of it:

-
