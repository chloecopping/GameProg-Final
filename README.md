# 🧚 Man Fairy

**Man Fairy** is a top-down fantasy action game that runs in the browser. You've stolen an evil Man Fairy's wand, and now he's hunting you. Move with **W A S D**, swing the wand with **Enter**, and collect hidden pouches of fairy dust to power up your attacks. Defeat all 8 fairies without losing all your hearts to win.

**Who it's for:**
- **Players who like quick, retro-style action games** get a short, replayable chase-and-fight game with pixel art and classic sound effects, with nothing to install.
- **Programming students** get a readable example of a JavaScript game built with state machines, inheritance, the Observer pattern and A\* pathfinding, with JSDoc on every class and function.

**Context:** this is my final project for **Game Programming at John Abbott College (Fall 2026)**. I designed and built the whole game myself, from the proposal and contract through playtesting and the final build.

**Controls:** W A S D to move · Enter to attack · I for instructions · Esc to go back to the title screen

---

# Final Project

- [x] Read the [project requirements](http://game.singh.gg/docs/project/requirements).
- [x] Replace the sample proposal below with the one for your game idea.
- [x] Submit your proposal by November 17 @ 23:59 and get it greenlit by Vik.
- [x] Place any assets in `assets/` and add them to `src/assets.js`.
- [x] Decide on a width and height inside `src/config.js`. They will most likely be determined by the size of the assets you find. Pixel-art game? Set `PIXEL_ART` to `true`.
- [x] Build one feature per branch, constantly referring to your contract to keep yourself on track.
- [x] Keep the **Checks** workflow green: write JSDoc as you go, and put shared typedefs in `src/globals.d.ts`.
- [x] Push the `slice` tag before class on December 8.
- [x] Amend your contract and add the Playtest section by December 11.
- [x ] Record your video in Teams and share it with Vik, fill in the Final evidence tab of the Contract Builder, download the itch.io build (see below), and upload to the game jam by December 17.
- [ x] Good luck, you got this!

## 🕹️ itch.io Build

Every push to `main` runs the **Build for itch.io** workflow, which bundles and minifies your game. To get the build:

1. Open the **Actions** tab of your repo on GitHub and click the latest **Build for itch.io** run.
2. Under **Artifacts**, download **itch-build**. It's a zip with `index.html` at its root.
3. On your itch.io game page, set **Kind of project** to **HTML** and upload the zip.

Using Matter.js? Uncomment its `<script>` tag in `index.html` and the build will include it.

---

#  Proposal - Man Fairy

## ✒️ Pitch

This game is a fantasy RPG. You are chased by an evil Man Fairy who is trying to kill you because you stole his wand. You move with W A S D and attack with your wand by pressing Enter. Pouches of fairy dust are hidden around the map, and collecting them increases the damage you deal to your opponent.

## 📜 Contract

[Open in the contract builder](https://game.singh.gg/docs/project/contract/#c=pVnNcty4EX6VLl48k6JGUnLZ0k22lLVTceyNvFGlUnvoIXtIeEiABYCiZ7f2mgfII-ZJUo0GSM6P_pzbDEk0Gt1ff_2D37IHsk4ZnV1d5plXvqHsKvuIGv6Myu4gy7OW2jVZl139K3tXN4bgnek6pavslzyzZuAXv2XKU5tdZZVrszzT2LKULM_MoMlmV2eXedYZpb3Lri7ybKjJ8gfOFufOoyd3nuVZaTTd16Szq-z2gewOvEXtlFdGg9Lga4IKW4KwAkqFlcUWCtSwJvBWVRVZKuef5uBM-POgCm_sLhcB5oFsDuGs0GFFOXQN7nJAXYavlXbe9gVv7GBj7ChvleVZh9YrbLKr7AsLkLVh6SgbBmO3K3jb-2lj_mBPboFaG8-qW8KippKFO2o22VXWks_YSjveJR27MuQg7An__fd_4DNvu7jVnuwynz3_MN9k8WGZ7z_hT-Tjxa0rsKNlLqL4xY-8z6dwgprEjIP6FW35xkFNaL0TZeFitugfckTAjScL2DTwA2xQWUUO0BKUtCH0VIoNpi3Ox5VzncJ5VvDBQ4u-qMlBuzvhdjaWVy05j20nUCtMGUD3ez6iUWn3fWicm-yOH62-un2EfrbknNIVfIAFQ2Tm2yW42gzuGEqMNSiM9qg0L-UPSrXZkCXtwwtrGl6HHnamh94ReCMAG9G_GADBQclvWvNAOQSb8V_0HostLLyBwjQNFT4sszSgLfPglB2UvfPL4IpbV_AqS763Gta81Eu4SGi4whLp5R7m78KzeMBB-Tp8H1XPYd170AboW9egxhC5ZjPprhxU6oH0I1Cf2dToI0XAdKQdH17-jrtXBpsxdkcrLu6v724eNVIOP4XILmndV8s82QO7GGdH1ngZ4CrlXwG4fUR90gRri7qooSMLHDS9JWjJVoHV-CiodC4HL0zbKu_YUOihIXQeLi9mcCpx5_b56m0QHqOydxyR7K_WOD-K41eRQBsWORBtH_GWcHRSc0AH6141njUKig06HScECH3DtmsoLThvUZ8FRJ4lj6Q38pRxOj0bedTSBvnnufO7Rukqh436FpcMqEtm9rTIoi5NG3dxHQ46Bz8Qbs870xf1WWlNd1bUqAtKL4hhcmZ0c6yWhNEZatUKshkz0-aNcXRmUVfMqMFFrmUyjJYViAXyZFMdelVWoDyPa1bwkd_U6ObevvzjCSe_hArrV1Ihaa-8Ind-yz92q6_xDHvvPqti23dH7ChLON4ZSWt0BEWDbsqmnD04W8SoHeuNFXw2kvJzcOpXyjnvNL7OwXVWec7oIQ20WNRKkwjALd1gixUtltCoh4Bg0WBmddevRQUsSzcilMmhZUuGkwXyX4Ec6gntJyaFgKTo8G5SPSrLNKy4uprYqptOHkl6sdyP02g8-qYc44Zj9CmTgfOqacBSR-jB1chFECMAGrWlaL8jQz0W1LJ3bZpSTh_lJS9MIjifFEzWo-WSU1ZzVW81tXwWT-HP5JSPqEV9eefky7nxcW76GB-jyaAlX5tSkmUQdNM7_5m9EWowq0p6YWj4XffdpM3V2buaiq0LRd-mMQN06By5lMI2SmNigRxISLPXxUghcj6OcoS_3N2YAtaNYeIJLtt1VNLGJT-sd9AaS3xsDUaz-IZG0HNoVo1ZY-NW5cof8P_jugrInGlpVM2BsaIasXIPxHl9pt4T1eqPyr_v12mrBR8BCv4TTvRWmZaWYWNx6gWQtcZGdml3467hb_By1EC2l0jadRypd2KV8E_gfh_q1b8ZrzaqiDwtOe3QMM8DIzL_BI57Vulaqiz-KQBm4MGEm4vnikthgHMJEpGWasyJYfe_3Qf448WoVDktbkmidwjiBn6lNGys0T4VZEWNFgsfw7QMMS2LSALxHpstL4w4jkSndGEJ2T0709u4jmF5GeRYYkZlfuXdWqGQUK_tY_F-VCyioIykktgubMcsECOeStGTizPumzhtVyQldFj6OKGRTTuNJpkfGSOdKw-18m4F12PLEt-E2Fyb3gPCJRvyTyBVA1eIXESMMqaUMLefNyycXcm7SR0BYx2Rj0abmTkkqctUgQaxhen5LDFMgotjOaFL1hxKA5fCDpNFvgPkU2KZIC4odS8B-VgaJII_BetgrfELka50dbrV-rKX7TamaVJ3lXKpNX3Mii120LvUXF3_AbCpjFW-bldwn3rauEwJ9JROjVOo3rjiAOdNJwQUkYN-vjIgtuYUlbhg9GVAV3BH8uqltM4ruA4N8ppYu5qTwUzipkFXR86bJgN1bz1gxVUglx6X4KgwuoSF0g9KF2qtGs7WG4stuWWaduyELXEGUgqtTTRBAqvMHRxcpBohtKPkpkFIVK5l-ElMhMeavvmQfBaeHR8I9ofQNhiPzfI460zeK2pM1C62mztyFv2ycZztsDXFClZVtQcccAdrKjA0yKMK2sApuzyRqY70miYeB86vVSszkYLrfOaIEy6eDBdlFKjf-P0TzP24gi8z-8WZSYKQpiHYGLuO0Do2L4J0NOA646cRTWjU-FPlRuZ6WeyjevV4xKKnisP7-s6jvZP_u6OYva-5Lhmp1cUiFblSYeBz7KTIhIFf8SCs12Euoo0-4wjcB5JEv9LlMWQ0l1XAnnGHNbbzYWwlraHS1YvQ0AtGmT_GBiEefZdKOMYWDOGYNb1xcrQZyUQIqOC5wCwcX4m9RHiHXNRO7OUtxeCwpti6Y2kVcY8-8LCSHR8OzNDkJXJEF0Alcw3oUFMDi5_SRKoOjuBSPaTPaI7ncWLWr52j9er8PYfEjXLsjEeax-Cmk3wf4glKWc29myusWrN7zaGHLZUWY0KIQ0p04AxXfnM4yAyTeU5qB5dLxTjG0eR_rgP4USvGjJuNtcdWm2HabtRSGrZ90L6PClkKLtAjxe04XbOwvivZIcNBcgqerpV_Aq8TwkKV1a-_UuFF42iHnz-MjDQvISZ7sjlr1YpvmNlD3SxRFAmPMRPtxvOyICbZL07X3_98E48hGZUrpVDwczDPwuVlYKv78v8G24i1Xp1z2fxODn4EtbBMqsG5fdhdD8qpdRMdw2I5WoJxLbmxipba1gmFsTvZy4HfXoIDXsBSZiqedvdNz9yVrimgRLuFKkxB12hTcbI23nNyGIfPh7P7hIVZrToWlVI0IRS9YyEbo32YwvMoLIosRYk0ixAmeZlPXWdf6VNuAb07V6FGPz8miET_-4F74oShoCYXhukyljlwzWxYMRNkx69P9CTaPB-XB6rl8-p-DEhVcM04Z650AEVNGbTgGSITnJaGSpQCVxMTxKKwVDJZxZnt32-vbz7eLl-Y_fVr0_8xcwtzwGOF_2N-ixUz8wWH1yCtUh5rwtA1xTuoirzn_9I1xew2-SnEXRQmCyYRO9Pve_oTY3nGsaGv01P1_jzX8ooTykoa2m_rjlTltarkG8MoYVYFz5e97KLB4PfdbPE9THDfNHKI13DpwXhNx7d0pzuyv5rAFpu-aVJuCLcm3swuQcOGOWxV04TDNs04XeAMkxbEyX76fN56xFollYdjiuyddG9SU0Zulqsg0mSxOXFZm-4aefLl9tl3upIcGe0ECv5pehiU5lGHFNnpUD-MPg7V-1ArnjaPJJw2jlMQYDlcuMlxwhDl8Gr1UMRMwXGU8jxE6Huv4uPMKTYipxr3R8PaDUoubdfkB05PjwFeAuh4lH16PXdnJ0KuJCyfj3D2OK-QE-QHOYK_4N5pTTU-KGNX8CwJvO6QXdPPpj4R0aGwIugUN8A9z4_i0OjL8-aAxdjMLEfTwCKx7kfzQCFqlyfNBW-Nr-VunWetJPP-vbv1Jynol9__Bw) · Fingerprint `59389f`

**Team**: Chloe Copping · **Total**: 105 / 100

| Type | Item | Pts | Owner | Where | Done when | Partial |
| --- | --- | --- | --- | --- | --- | --- |
| Core | Global state machine | 10 |  | `src/states/` | Every transition in the game state diagram can be triggered in the game, so the victory, game over, title page, play, and the instructions for the game. | Title, play and game over work. But victory, and instructions cannot be reached. |
| Core | Instructions | 5 |  | `src/states/InstructionsState.js` | Pressing I (for instruction) shows the instructions page containing the different controls that you use to play the game (w a s d to move, Enter to attack (to collect the reward, fairy dust) and Esc to return back to the title screen) | Screen shows with the control, but no explanation of the game is given. |
| Core | Git usage | 5 |  |  | One branch per feature merged into main, with commits on at least 10 different days. | Branches are used, but most commits are in the last week. |
| Core | Inheritance | 10 |  | `src/entities/Entity.js, and src/entities/Pickup.js` | Entity is the base class for the Player and the Man Fairy. Position, size, health, sprite, state machine and takeDamage() live in Entity, and each subclass adds its own movement and states. Pickup is the base class for the fairy dust pouch, with position, sprite, collision with the player and collect(). | Entity exists, but the Player and the Man Fairy still repeat shared code like health and takeDamage(). |
| Core | Types & JSDoc | 10 |  |  | The Checks workflow passes on the final commit, every function and class has a JSDoc block, and typedefs shared by more than one file live in src/globals.d.ts. | The Checks workflow passes, but some functions or classes have no JSDoc block. |
| Feature | Wand Attack and Fairy Dust | 10 | Chloe Copping | `src/states/player/PlayerAttackState.js, and src/states/player/FairyDustPouch.js` | Pressing Enter makes the wand swing in front of the character and damages the enemy. Walking on the pouch, increases your damage by 1 and removes it from the screen. | Wand swings with damage, but the pouch is collected and does not change the damage. |
| Feature | Man Fairy and Fairy Attacks | 10 | Chloe Copping | `src/objects/ManFairy.js, and src/states/enemy/manFairy/ManFairyAttackingState.js` | The Man Fairy follows the player around the map using the A\* algorithm. When the player is within attack range, he stops and swings at the player with his attack animation, and a hit removes 1 heart. After being hit, the player flashes and cannot be hurt again for 1 second (invincibility frames), so they have a chance to escape. When a fairy reaches 0 health he dies, and the player must defeat the next one (there are 8 in total). | The Man Fairy chases and attacks the player, but the player can be hit again right away because there are no invincibility frames. |
| Technique | AI / pathfinding | 10 |  | `src/strategies/AStarMovementStrategy.js, and src/pathfinding.js` | While a fairy is still alive, this algorithm will be running non-stop. | Fairy finds the player, but never loses the player and starts wandering. |
| Technique | Observer | 5 |  | `src/services/UserInterface.js, and src/entities/Player.js` | The heart display subscribes to the player and redraws the hearts as soon as the player's health changes, like when the Man Fairy hits them. The player does not know the heart display exists. | Hearts are shown, but they do not update when the player gets hit. |
| Technique | HUD & fonts | 5 |  | `src/services/UserInterface.js and src/services/DustCounter.js` | Heart and dust counter are visible when playing. The rest of the screens will not show this. | Hearts are shown, but not the DustCounter |
| Technique | Sprites | 5 |  | `assets/images/` | The player, the Man Fairy and the fairy dust pouches use sprites. | Player and Man Fairy are sprites, but the pouch is not. |
| Technique | Animations | 5 |  | `src/states/player/, and src/states/enemy/manFairy/` | The player animates when walking, attacking or when getting rewards. The Man Fairy will animate when attacking you. | Only the player has an animation. |
| Technique | Goal structure | 5 |  | `src/states/PlayState.js, VictoryState.js and GameOverState.js` | Losing full health goes to game over state, killing all the enemies goes to victory state, and the play state will be when the user is still playing the general game. | Victory works, but not the Game Over state. |
| Technique | Entity state machine | 10 |  | `src/states/player/, and src/states/enemy/manFairy/` | The player switches between idle, walking and attacking, and the Man Fairy switches between idle, chasing, attacking and dead. | Only the player has working states, and the fairy has one behavior. |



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
| Pickup | `Pickup`  | `FairyDustPouch` | Position, sprite, collision with the player, `collect()`  |
| Character            | Entity          | `Player`  `ManFairy` |  Position, size, health, sprite, state machine hitbox `takeDamage()`| 
| Tile | — | — | Sprite, or blocked movements |

## 🧵 Wireframes

![Title screen](./docs/wireframes/title.png)

The font will be more whimsical, but this was the best of the given options.

![Gameplay](./docs/wireframes/play.png)

The level and score sit in the top corners, with the hearts next to the score, so the middle of the screen stays clear for the player and Man Fairy.

## 🎨 Assets


### 🖼️ Images

1. **Map:** [Free forest top down pack, 16x16](https://lamorapedia.itch.io/grasslands-free)
2. **Player:** [LuizMelo's Wizard Pack](https://luizmelo.itch.io/wizard-pack)
3. **Man Fairy:** [Elthen's Fairy Sprites](https://elthen.itch.io/2d-pixel-art-fairy-sprites)
4. **Accessories & Hearts:** [Game - itch.io](https://itch.io/queue/c/5056770/game?game_id=367853&password=)


#### Backup Options

1. **Map:** [Simple Forest Top-Down Pack by Brendon Bancer](https://brendon-bancer.itch.io/topdownpackforestpack)
2. **Player:** [TINY QUESTERS — Free Warrior by bobddadoo](https://bobddadoo.itch.io/tiny-questers-warrior)
3. **Man Fairy:** [Free 2D Fairy Sprite Sheets by Free Game Assets](https://free-game-assets.itch.io/free-2d-fairy-sprite-sheets)
4. **Accessories & Hearts:** [Game - itch.io](https://itch.io/queue/c/5056770/game?game_id=367853&password=)

### ✏️ Fonts

- [Fabela](https://www.dafont.com/fabela.font) by Typodermic Fonts for the title text.
- [Fabiola Thomson](https://www.dafont.com/fabiola-thomson.font) by Typodermic Fonts for all the rest of the text.

### 🔊 Sounds

- The sound effects and music come from [CS50's Zelda](https://github.com/games50/zelda) by Colton Ogden. The game is inspired by The Legend of Zelda: Ocarina of Time, so I wanted to keep the Zelda sounds in this project.
  - Music: `theme.mp3` (title, instructions and victory), `tail-cave.mp3` (playing), `game-over.mp3` (game over)
  - Sound effects: `sword.wav` (wand swing), `hurt.wav` (wizard hit), `death.wav` (wizard dies), `enemy-hit.wav` (fairy hit, pouch collected), `enemy-kill.wav` (fairy dies)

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

- Movement felt good. Four of five testers said the controls were responsive, sharp and intuitive.
- Players didn't know what the goal was. Three testers said there were no instructions and they weren't sure what they were supposed to do.
- The wand attack doesn't damage the Man Fairy yet, so there was no way to fight back. This was the thing most testers wanted to see.
- The player feels slow and it's hard to outrun the fairy. His contact damage hits again right away because there are no invincibility frames to give the player a chance to escape.
- Testers liked the fairy's chase and the death animation.
- Testers wanted enemies with different attacks, and looked forward to the fairy dust damage boost.
- Two testers called the HealthStone the riskiest item and said it doesn't change gameplay much.

What we're changing because of it:

- **Wand attack:** finishing the Enter attack so it damages the Man Fairy, since fighting back is the core of the game.
- **Instructions and goal:** making the Instructions screen reachable with I from the title, and adding a line that explains the goal (defeat every Man Fairy without losing all your hearts).
- **Invincibility frames:** after the player takes a hit, they can't be hurt again for a short moment, so one touch doesn't drain all the hearts at once.
- **Player speed:** raising the walking speed a little so the player can get away from the fairy.
- **Man Fairy attacks:** instead of only contact damage, the Man Fairy gets a real attack in his Attacking state, which testers asked for.
- **Cutting the HealthStone:** dropping it, as testers suggested, to make room for the fairy's attacks and keep the scope finishable (to make sure I can finish in time, but still make the game fun 🙂)
