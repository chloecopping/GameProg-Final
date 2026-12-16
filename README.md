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

This game is going to be a fantasy type rpg game. You are going to be chased by an evil man fairy that is trying to kill you because you stole his wand. The controls are going to use “w a s d” to move, and to attack with your wand you press “Enter”. You will have pouches hidden around the map that you can use to collect fairy dust, this will allow you to increase your damage to your opponent.

## 📜 Contract

[Open in the contract builder](https://game.singh.gg/docs/project/contract/#c=pVhRj-M2Dv4rhF9upnAzO2_FvG139649XLEDzOLmoegDYzO2GlkyRDlet-h_L0jJdjLJtJvtWxyLFPXxI_lZvxcHCmy8Kx7uyyKaaKl4KH5CB_9GEyYoyqKjbkuBi4efi3et9QTvfN8b1xS_lMXB1OSLh6Ioi-BHWfN7YSJ1xUPRcFeUhcOO0ns_OgrFw7f3ZdF74yIXD2_KYmwpyAIO1R1HjMR3RVnU3tFzS654KD4cKEwQAzo20XgHxkFsCRrsCNQCaoNNwA4qdLAliME0DQWqj5eWwF4fDqaKPkxlcuAPFErQY0OPDZXQW5xKQFfrauM4hqGSjRl2Piz-NkVZ9BiiQVs8FJ_EQbJV08U3jD7sN_D9ENeNZcGJ3wqd81FCD4RVS7U4j6Yjjtj1Cb3K1xlHJruTX3-UC9TG8ddB_eNRGE_y1-ZXPoX_MRCzcQ38CDdy_qPAb4FbP_I5TgIkVN5FNE5MZUFtdjsK5KK-CN6KHUaY_AADE0Sf0FtSezMCAkMtbzp_oBI-uEhBHjFGrPZwEz1U3lqqopoFGjHUJeyUuPXA8Vax_sCVWAWKQ3CwFdOYuJDyzlUgcrcnCX3S__IBRxNbXZ9DL2E7RHAe6HNv0aHS0u_W2A1DYw7krs1jY-IVeTxN1EdHsA3oqhZ6CrAjjEMg6Cg0WgkCIxpXptNUvutMZPAOMIIl5Aj3b46yVOPEpxz_Xp0TAwaSlNUJhs5zXNzJq1x0VlyORPvrydxeSWZy0URDfPdBfkybXzkV2cm7R1Pth_6M38lEMiZBb5EJKou8FvujxYnC0hCWzriBR586UglsfqMSWkIb2xK4DyZKw9Hm1GHVGkfJAe7pPXbY0M0tWHNQsFIEKWIpf-Bhm0LAumbQLI1Oa6CTzOjJtHw3kA71F9GvtQC9H6o2p79fQ8_BSiEZmQMr2_v15LnMbm5PKZHBo8-GIyc6_BVkwNFYC4F6wgjcovRo4QJYs6eM3xlQ1_InTv1XF9GnluBdS9WetXHvrB-hR2bSSlFAjUOb-V4C6XDaDU47X4JK8W-RAeG_T-99BVvrq30eKVNPNe14Pvx2gs4HklbowDtxb2lhhvC3sX6Lljf1Jr6ox9djTZlg39ESGoMPKTSS4A4k7esovGtBzu1lBfpZjvc2NWb5mRL-Xoi35uDN382jRLm7RKDkbR5La0mfrtWNZJ9H4ffr8ytNjw73lIplVHejvDIOdsG7OPfwqsWAVcwUrpWHyYgcddMGntHuxTBzIleWcVUgFIAnP4RsJym-Vz-BpISloGW3Ti3T6DnN6_MSWJ48ydFaXrqd1HyuSqpTnJ4YREdULbqG0tRV03-c3LWC19Sm7PCXJHfpwT-hS73zQjq1Uy0rknfjmsuq5NNJW9l5a2chMjet4IfcfjrsYeBZh7z9BtA2PpjYdhsQd8dmJkFu3KwxgkAprR04-p7hKDcYjy01U63h2RCd6TC1WLFBaE1cKHAvvS7EDbzdCcu2JNG10lCOPO4sso5baSqLQmyHEAEbFM76APfAVHlXw41xB-MqszVWWvIuYEd8O6veKdU8KjcqVVvEFfaUIcA8KJL-ZHgzN2NVbsSrIM7BdVLYNQlT9G9Hn6M2sJsoiVch8J1KAR_R3p53rjV7Vas1oyglTh1tdMT6tHHW-IJmQiGYpo2AI06wpQpVSy4hOA-XcLm2INBcLa8DRmqE82-fIoan9DydEfm5lYY_w284j0iUESBsEELNdIVRXslXwuBUVzvvvhVanqKbSsK4-hxHJ_MKrGfilxOeI4bI2hUpGNdcC5HfXvsJMpi7H6QK3huWOF5RbRrhxfrXEoI6WYto4iqYrZzMvzxcoDpgbhBqxoAM7GVkHyPxL555n3ool0mZjHObWFnbii6LLXUb-LRutvTgvfPjut0SZVJKp_n6IQcUSD833EL5CWqvzoa-FiU5vmhWDUWWOK5NVTvU_zhVS6YGcyfD950fZL6eJUrN0nga9DtBl-lhD4bN1uZjiVthnYIZiJdZnCYkJ-4LGIKRFsaXoCgG4uUoxCvB4j5cCZZorMh3RlXD3Tlv54I85dPcX18KdmL9PE4y_cWZj3T2kaOwrL4gGZy_mi7oru1-59WbKhteEwOvgZSnKHEiyZhkV5nnhCqwkF41FKM8pzsATjxaQVH2ZGfJYHUx-eEU1o_OTsd1plrerRP96q96j193OyN3CYrhqoH_ny6R5j8U1v9gRx8PFC5Lpf951T67wdq5uTU-dcn1lko3LGFvrJXFaO0idw3xYpCvsOblx5ogf-3OI2rpVQMnWZXmWi7zdFNCjgLaC7dp-ZD6WcOnhSxnhY9LyNemgr72TjJ_bGQxd0m5vsphHk3UOt5SHOVSydRyV5jJfKR7ErXPP5ov24tselEM2mYJ67-nsyArFukE5YvuIytEy22pxYPxYQNfBPMvf_wJ) · Fingerprint `59389f`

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
- The player feels slow and it's hard to outrun the fairy. His contact damage hits again right away because there are no "invincibility" frames to allow the player to have a chance to escape.
- Testers liked the fairy's chase and the death animation.
- Testers wanted enemies with different attacks, and looked forward to the fairy dust damage boost.
- Two testers called the HealthStone the riskiest item and said it doesn't change gameplay much.

What we're changing because of it:

- **Wand attack:** finishing the Enter attack so it damages the Man Fairy, since fighting back is the core of the game.
- **Instructions and goal:** making the Instructions screen reachable with I from the title, and adding a line that explains the goal (defeat every Man Fairy without losing all your hearts).
- **Invincibility frames:** after the player takes a hit, they can't be hurt again for a short moment, so one touch doesn't drain all the hearts at "once".
- **Player speed:** raising the walking speed a little so the player can get away from the fairy.
- **Man Fairy attacks:** instead of only contact damage, the Man Fairy gets a real attack in his Attacking state, which testers asked for.
- **Cutting the HealthStone:** dropping it, as testers suggested, to make room for the fairy's attacks and keep the scope finishable (to make sure I can finish in time, but still make the game fun 🙂 )
