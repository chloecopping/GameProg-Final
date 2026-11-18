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

# Sample Proposal - Breakout

> [!note]
> This is the proposal for the Breakout you built this semester, written as if it didn't exist yet. It's a solo contract. A duo or trio contract looks the same, just with more features and techniques.

## ✒️ Pitch

This game is going to be a fantasy type rpg game. You are going to be chased by an evil man fairy that is trying to kill you because you stole his wand. The controls are going to use “w a s d” to move, and to attack with your wand you press “Enter”. You will have pouches hidden around the map that you can use to collect fairy dust, this will allow you to increase your damage to your opponent. As well, after you kill the fairy you will be given a stone that will increase your health allowance (3 hearts → 4 hearts).

## 📜 Contract

[Open in the contract builder](https://game.singh.gg/docs/project/contract/#c=vVhNb-NGDP0rhE5JoTrJrfCt3d1-ocUGyKKLouiBlmhpamlGGFJWjaL_vSBHH7aToKst0EMQ2xpyOI-Pj9T8lR0psgs-2z7kmThpKNtmP6OHb9HFE2R51lK7o8jZ9rfsTd0Egjeh65yvst_z7OhKCtk2y_IshkHX_JU5oTbbZhW3WZ55bCk9D4OnmG2_fMizLjgvnG3v82yoKeoCjsUdCwrxXZZnZfD0sSafbbN3R4onkIienbjgwXmQmqDClsAsoHRYRWyhQA87AomuqihSeb40Bw725egKCfGUJwfhSDEHOzZ0WFEOXYOnHNCXttp5ltgXujHDPsTZ3ybLsw6jOGyybfZBHSRbM519wxDiYQPf9LJsrAsu_BbofRANPRIWNZXqXFxLLNh2Cb0ilCOOTM1eP_2dz1A7z58H9Q9nYTzpT5s_-BL-x0jMzlfwA9zo-c8CvwWuw8DPcVIgoQhe0Hk11QWl2-8pkhd7EEOjdihwCr399UwgISE4p_dmAASGUp-04Ug5vPNCUb-iCBYHuJEARWgaKsTMIg0Yyxz2Rt6yZ7k1vN9xoVaRpI8edmoqiQ8p91xEIn97kdQn-2085OCktvVj-DnsegEfgP7sGvRo1Az7JXbHULkj-bW5rJysyOVlst57gl1EX9TQUYQ9ofSRoKVYWTUojOh8nk5ThLZ1whA8oEBDyAIP92eZKvHElzz_xpwTA0bSlJUJhjawzO700Vh4jbociA7rCV2vJDR5ceKI797ph9PmD06FdvHs0RWHvnvG8WSiGdOglYIUZwVo0Sc2bSCZ67pJCRaaQRf6op6tasJGamAJ_koq3vvmBJR23DulnhWO5smxAtc1WNBawOTUfTZrPtQEb2oqDmxqtW_CAB0yk1HDjuk8NmOCcyBT5H3vrdztyEWDzFAjA8KPT29DAbsmFIdRR08dlbRn4BpVlXcnaEMkrX8PwVOCoXFH440mrGrCDhvelBu5IuDrsSYmcmhpDo0hxBQaaXBH0no9C28tyGM9LUB_1ON9nZRIP6aW-VbpsOTg_t9EOBHu7tH-JW-TFi8cvlxrG-k-j8q610U7yWWLB0rcHtAL8KCPnId9DF4m0SpqjFjIyPwSW6xGI_LUnjbwEZuDGo6cML7n4HwRCRXgU-jjaKcpfjA_kVS3GZzobq1ZJq29zKshaYGNUpscpaTO22mFjGpPZYozEIM2z6JGX1FSdG03Zv6fE7zMQbrZ91bUT1rTn5TfWXd-Rm9eXlalM7fPMql8X4LYh6aZOu4oU1LH0Fc1xBBazqHnqeHiF4BNFaKTutU6QB-kpgjsWtdg1MKbSlkhAgVOMaYr97OWlTRl2rJ74_agcn-f6yJ_blQ64tsNwIcrIZx7IgyTRTqXY-1A99Ni9Zeblw38GnoYXNOkTXY0OsBLx0PtinrkufGwxT9d27fTKvSAZWnzIzbwcO3WtEECHMZfgKkIvkzMhxvFjayvfWWdLQg2t5f8XXKkssRJFNErpaWYszOR-RqUzhUHKqHvbMVLnJ4tUHpeS2t0q6fDiEKVkvPrJ8H4lL6fntHzY63SjWMfdAwsCiGqmCsvNLEzCQ1vHXJ7b2OhD_5LltBdIjky3fnynIjjuKV8hSYEpme9mgWjsCpcSdH5ai1IYbd2hu6dlm6Ut441jldGDovwxbqu1RjKZK38tJE0XJxa_RluOoUuZTOe254YeRE8Dcr6kSkbuADV4mTou1Lfl4aR85qEc51Vzs1bLL4WjV-Lad2X_xnTGdLe3WnHexN6bWrPEDWz1BN6m0ZtmVXt0bHbNeO5uwZF6WHqFInnBpjaEidQFQqDXDm8eQlLdawr_IKdejkLcSVY3MWVYOlgI3znrFXfPSfYRKJZnPLURonnOXWUTz2yvoFxF53Q1YEflyI764dxXp0AWObf5FMX-CCrtcqvFavnpZbKBl5rwa8BBehdq1NWIsqQ5p18fNW00SemRxWJcmh82-TEpbMWYBqYnCWDxcUp9Fe1aS8EZ0VtU7Qf7V1Y_wIZ8P8tOv60qjtdVt3aMpub58VGjqfKi6unPfrcCyp9vze2LWP6L-lyZ_rBEPkOW3p_pPjyxcpPIdistu9Vw5PQVtr5JZxdH9mOuQ0muhjH-UQHE0f2fnPFxdnHeN00eZgK3npNujab-vEs-T0nRFMTH1OWbjTIU8TmhZuv8eBp7LmUQj0_vJ9P8Wnp-f3vfwA) · Fingerprint `7ebf7e`

**Team**: Chloe Copping · **Total**: 105 / 100

| Type | Item | Pts | Owner | Where | Done when | Partial |
| --- | --- | --- | --- | --- | --- | --- |
| Core | Global state machine | 10 |  | `src/states/` | Every transition in the game state diagram can be triggered in the game, so the victory, game over, title page, play, and the instructions for the game. | Title, play and game over work. But victory, and instructions cannot be reached. |
| Core | Instructions | 5 |  | `src/states/InstructionsState.js` | Pressing I (for instruction) shows the instructions page containing the different controls that you you use to play the game (w a s d to move, Enter to attack (to collect the reward, fairy dust) and Esc to return back to the title screen) | Screen shows with the control, but no explanation of the game is given. |
| Core | Git usage | 5 |  |  | One branch per feature merged into main, with commits on at least 10 different days. | Branches are used, but most commits are in the last week. |
| Core | Inheritance | 10 |  | `src/entities/Entity.js, and src/entities/Pickup.js` | Entity is the player and the man fairy. Pickup is for the fairy dust pouch and the health stone. | Only entity file structure is in place. |
| Core | Types & JSDoc | 10 |  |  | The Checks workflow passes on the final commit, every function and class has a JSDoc block, and typedefs shared by more than one file live in src/globals.d.ts. | The Checks workflow passes, but some functions or classes have no JSDoc block. |
| Feature | Wand Attack and Fairy Dust | 10 | Chloe Copping | `src/states/player/PlayerAttackState.js, and src/states/player/FairyDustPouch.js` | Pressing Enter makes the want swing in front of the character and damages the enemy. Walking on the pouch, increases your damage by 1 and removes it from the screen. | Wand swings with damage, but the pouch is collected and does not change the the damage. |
| Feature | Man Fairy and HealthStone | 10 | Chloe Copping | `src/entities/ManFairy.js, and src/entities/HealthStone.js` | The Man Fairy follows the player through rooms, using the a* algorithm or another similar one, every time he touches the player the health decreases by 1 (if its 0, then the player dies).  The health stone is given when the Fairy is at 0 health then, dies. You will then be given a health stone which makes your maximum health an additional 1. You will then have to kill the second enemy (there are 8 in total). | Man Fairy works and can switch rooms, but the health stone is picked up but does not change the health status. |
| Technique | AI / pathfinding | 10 |  | `src/strategies/AStarStrategy.js` | While a fairy is still alive, this algorithm will be running non-stop. | Fairy finds the player, but never looses the player and starts wandering. |
| Technique | Observer | 5 |  | `src/ui/HeartDisplay.js, and src/entities/Player.js` | The heart display add to to the player, and will show when the player will have a new max health. | Hearts update when having damage, but not when the max health increases. |
| Technique | HUD & fonts | 5 |  | `src/ui/HeartDisplay.js and src/ui/DustCounter.js` | Heart and dust counter are visible when plating. The rest of the screens will not show this. | Hearts are shown, but not the DustCounter |
| Technique | Sprites | 5 |  | `src/assets/images/` | The player, Man Fairy, pouches and the stone will use sprites. | Player and Man Fairy are sprites, but pouch and stone are not. |
| Technique | Animations | 5 |  | `src/entities/Player.js, and  src/entities/ManFairy.js` | The player animates when walking, attacking or when getting rewards. The Man Fairy will animate when attacking you. | Only the player has an animation. |
| Technique | Goal structure | 5 |  | `src/ui/HeartDisplay.js and src/ui/DustCounter.js` | Hearts and dust counter are visible when playing. The rest will not show this. | Hearts are shown but the dust counter is not there. |
| Technique | Entity state machine | 10 |  | `src/states/game/PlayState.js, VictoryState.js and GameOverState.js` | Loosing full health goes to game over state, killing all the enemies or getting rewards goes to victory state, and the play state will be when the user is still playing the general game. | Victory works, but not the Game Over state. |



## 🤖 State Diagram

This contract doesn't include **Entity state machine**, so only the game states need a diagram.

### Game States 
```mermaid
stateDiagram-v2
    [*] --> Title
    Title --> Play: Enter
    Title --> Instructions: I
    Instructions --> Title: Escape
    Play --> GameOver: hearts == 0
    Play --> Victory: fairy defeated or stone collected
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
| Power-up         | `PowerUp`  | `FairyDust`, `HealthStone`, | Position, sprite, collision with the player, `collect()`  |
| Character            | Entity          | `Player`  `ManFairy` |  Position, size, health, sprite, state machine hitbox `takeDamage()`| 
Tile | — | — | Sprite, or blocked movements

## 🧵 Wireframes

![Title screen](./docs/wireframes/title.png)

The font will be more whimsical, but this was the best of given options.

![Gameplay](./docs/wireframes/play.png)

The level and score sit in the top corners, with the hearts next to the score, so the middle of the screen stays clear for the player and Main Fairy.

## 🎨 Assets


### 🖼️ Images

- All the player, Man Fairy, heart, weapons, pouches sprites are generated by Claude AI, more could be used, but these will be the basic ones used:

![Player](./assets/images/player.png)
![Man Fairy](./assets/images/man-fairy.png)
![Fairy dust pouch](./assets/images/fairy-dust-pouch.png)
![Health stone](./assets/images/health-stone.png)
![Full heart](./assets/images/heart-full.png)
![Empty heart](./assets/images/heart-empty.png)
![Fairy dust icon](./assets/images/fairy-dust-icon.png)
![Grass tile](./assets/images/tile-grass.png)
![Path tile](./assets/images/tile-path.png)
![Tree tile](./assets/images/tile-tree.png)
![Wall tile](./assets/images/tile-wall.png)

### ✏️ Fonts

- [Fabela](https://www.dafont.com/fabela.font) by Typodermic Fonts for all the text.

### 🔊 Sounds

- The sound effects and music come from [CS50's Breakout](https://github.com/games50/zelda) by Colton Ogden. The game is inspired by the Zelda Ocarina of Time, so I wanted to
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
