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

[Open in the contract builder](https://game.singh.gg/docs/project/contract/#c=pVjbjuREDP0VKy_MoNAz84b6bdldbgLtSLNihIAHd-JOik6qorLToYX4d2RXLt1zEZvlqS-xXVXHx8dO_Z0dKbILPtve5Zk4aSjbZj-jh2_RxRNkedZSu6PI2fa37G3dBIK3oeucr7I_8uzoSgrZNsvyLIZBbf7OnFCbbbOK2yzPPLaUnofBU8y2X93lWRecF862t3k21BTVgGNxw4JCfJPlWRk8Pdbks232_kjxBBLRsxMXPDgPUhNU2BKYB5QOq4gtFOhhRyDRVRVFKs9Nc-BgP46ukBBPeQoQjhRzsGNDhxXl0DV4ygF9adbOs8S-0IUZ9iHO8TZZnnUYxWGTbbOPGiD5muscG4YQDxv4ppdlYTW4iFug90F065GwqKnU4OJaYsG2S-gVoRxxZGr2-u2ffIbaef48qH8428aD_rX5ky_hv4_E7HwFP8CVnv9s49fAdRj4OU4KJBTBCzqvrmpQuv2eInmxBzE06ocCp9BDzwQSEnpzaq8GQGAo9UkbjpTDey8U9SeKYHGAKwlQhKahQswt0oCxzGFvxC17lmvD-j0X6hVJ-uhhp66SuJDyzkUk8tcXCX2w_8YDDk5qsx-3nsOuF_AB6K-uQY9Gy7Bf9u4YKnckvzaPlZMVebxM1AdPsIvoixo6irAnlD4StBQrqwSFEZ3P02mK0LZOGIIHFGgIWeDu9ixLJZ74kuPfWHBiwEiasjLB0AaWOZw-Gouu0ZAD0WE9meuVZCYvThzxzXv9ctr8yanILp7du-LQd8_4nVw0Y7pppSDFufpb9IlNG0juajepwEIz6EJf1LNXTdhIDSzBP5GJD745AaUV906pZ0WjeXKswHUNFrQWMDl1n82ajzXB25qKA5tS7ZswQIfMZNSwYzqPzZjgHMjUeN97K3U7ctEgM9TIgPDjw7tQwK4JxWHU0FNHJe0ZuEZV5N0J2hBJa99D8JRgaNzReKMJq5qww4Y35UaeEPD1vSYmcmhp3hpDiGlrpJs7ktbr2fbWgjzW0wL0ox7vTVIi_Zra5Tulw5KD2_8S4ES4m3v7SNEmHV44fGlrC-k698q61wU7yWWLB0rcHizcoI-ch30MXibRKmqMWMjI_BJbrEYn8tSeNvCIzUEdR04Y33NwvoiECvAp9HH00xTfWZxIqtsMTnS11jyT1l7m9XHe2Ci1KVBK6rycVsio9lSmfQZi0MZZ1OgrSm3GXP93cpf5Rxf63gr6Qev5k3I7a87P6C3Ky4p0FvZZFpXryyb2oWmmTjtJVAz9rFJdDj1PnfbN779_CdhUITqpWy0D9EFqisCudQ1GrbupkhUl0E6oENPFCmdSVtKUaEvulduDky8YbnO18udepSO-3gB8fCKEc0-EYfJIZ3OsHeh2MtZ4uUXZwK-hh8E1TVpkR2MAvAw81K6oR54bD1v8y7V9O1mhByxLmx2xgbunYU0bJMBh_AeYiuDLxHy4UuDI-trX1tmCYHN9yd8lTypLbIn-hIxN7H6KUueKA5XQd2bxEslnD5Se13Id3epRMaJQpYx98yAYH9Lv0zPOPtaq5Tg2RsfAopiiqrsSRTM909ISoBNv721G9MF_xRK6S2gT-50vz5Ecxy8lMDSB6VnrZsEobIJH0flqLURht3ac7p1Wc5R3jnUfr0wgtsMXS71WZyiTN3C_4yK6nZ4sXBxcYxpyOpgulTSe3Z4YnxE8DVoII1cuUbWtMvRdqW9Pw1gFmoVz5VXSzSssoRbVXwtr3Zf_G9YZ1d7daA98G3ptc89ANbfUJXqbT83M6vjo2O2a8dwaVhliehWJ55aYGhUnTBUKQ1xJ_CKWGlgt_IKdRjnb4kqwuIsrwdJRR_jGWfO-ec6xiUOzXOWpsRLPk-soqHpkfSfjLjqhJwe-X-rsrEvG2ToBsEzEKaYa-CCrxcqvVavn1ZaqBl5rzK8BBehdq3NXIsqQJqB8fPm0YSimRxWJ6O_0_smJS2dNwUQwBUsOS4hT6F94QzgraRur_ejuwvo3yoCfdzOg77GG4TKO_pIuMKY_DNbvsKUPR4ovXx78FGwq2feqS0k9qpBUbbkhsQVz679qjGMb1v7riGeH8fpkMp8omwTTroGmljKLVs8Ulz40lnp6SydPEZsXbnLGQ6ZWflnMelb4MG95bSroc-_Dxrk_nfnJO4H12leLXadqsQrfkQx6oeFKvacayZwCTmRcMF24-4p_USM_KQaTWsLyv-msyKpHOsGyahob1EIFY0fakkLcwCfB_Mc__wI) · Fingerprint `f90b9e`

**Team**: Chloe Copping · **Total**: 105 / 100

| Type | Item | Pts | Owner | Where | Done when | Partial |
| --- | --- | --- | --- | --- | --- | --- |
| Core | Global state machine | 10 |  | `src/states/` | Every transition in the game state diagram can be triggered in the game, so the victory, game over, title page, play, and the instructions for the game. | Title, play and game over work. But victory, and instructions cannot be reached. |
| Core | Instructions | 5 |  | `src/states/InstructionsState.js` | Pressing I (for instruction) shows the instructions page containing the different controls that you use to play the game (w a s d to move, Enter to attack (to collect the reward, fairy dust) and Esc to return back to the title screen) | Screen shows with the control, but no explanation of the game is given. |
| Core | Git usage | 5 |  |  | One branch per feature merged into main, with commits on at least 10 different days. | Branches are used, but most commits are in the last week. |
| Core | Inheritance | 10 |  | `src/entities/Entity.js, and src/entities/Pickup.js` | Entity is the player and the man fairy. Pickup is for the fairy dust pouch and the health stone. | Only entity file structure is in place. |
| Core | Types & JSDoc | 10 |  |  | The Checks workflow passes on the final commit, every function and class has a JSDoc block, and typedefs shared by more than one file live in src/globals.d.ts. | The Checks workflow passes, but some functions or classes have no JSDoc block. |
| Feature | Wand Attack and Fairy Dust | 10 | Chloe Copping | `src/states/player/PlayerAttackState.js, and src/states/player/FairyDustPouch.js` | Pressing Enter makes the wand swing in front of the character and damages the enemy. Walking on the pouch, increases your damage by 1 and removes it from the screen. | Wand swings with damage, but the pouch is collected and does not change the damage. |
| Feature | Man Fairy and HealthStone | 10 | Chloe Copping | `src/entities/ManFairy.js, and src/entities/HealthStone.js` | The Man Fairy follows the player around the map, using the A\* algorithm or another similar one, every time he touches the player the health decreases by 1 (if it's 0, then the player dies).  The health stone is given when the Fairy is at 0 health then, dies. You will then be given a health stone which makes your maximum health an additional 1. You will then have to kill the second enemy (there are 8 in total). | Man Fairy works and follows the player around the map, but the health stone is picked up but does not change the health status. |
| Technique | AI / pathfinding | 10 |  | `src/strategies/AStarStrategy.js` | While a fairy is still alive, this algorithm will be running non-stop. | airy finds the player, but never loses the player and starts wandering. |
| Technique | Observer | 5 |  | `src/ui/HeartDisplay.js, and src/entities/Player.js` | The heart display subscribes to the player, and will show when the player will have a new max health. | Hearts update when having damage, but not when the max health increases. |
| Technique | HUD & fonts | 5 |  | `src/ui/HeartDisplay.js and src/ui/DustCounter.js` | Heart and dust counter are visible when playing. The rest of the screens will not show this. | Hearts are shown, but not the DustCounter |
| Technique | Sprites | 5 |  | `src/assets/images/` | The player, Man Fairy, pouches and the stone will use sprites. | Player and Man Fairy are sprites, but pouch and stone are not. |
| Technique | Animations | 5 |  | `src/entities/Player.js, and  src/entities/ManFairy.js` | The player animates when walking, attacking or when getting rewards. The Man Fairy will animate when attacking you. | Only the player has an animation. |
| Technique | Goal structure | 5 |  | `src/states/game/PlayState.js, VictoryState.js and GameOverState.js` | Losing full health goes to game over state, killing all the enemies goes to victory state, and the play state will be when the user is still playing the general game. | Victory works, but not the Game Over state. |
| Technique | Entity state machine | 10 |  | `src/states/player/, and and src/states/fairy/` | The player switches between idle, walking and attacking, and the Man Fairy switches between idle, chasing, attacking and dead. | Only the player has working states, and the fairy has one behavior. |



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
