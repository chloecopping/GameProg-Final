# Final Project

- [x] Read the [project requirements](http://game.singh.gg/docs/project/requirements).
- [ ] Replace the sample proposal below with the one for your game idea.
- [ ] Submit your proposal by November 17 @ 23:59 and get it greenlit by Vik.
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

[Open in the contract builder](https://game.singh.gg/docs/project/contract/#c=pVhRj-PGDf4rhJ52C8W7-1b4Lbm7tika3AJ76KEo8kBLtDSxNBSGIytGkP9ekDOWbO8uGl0eFmtbQw7n48ePHP1WHCmIY19sn8oiuthRsS1-Qg9_QxdOUJRFT_2OghTb_xYf2o4JPvAwON8UP5fF0dXExbYoyiLwpGt-K1ykvtgWjfRFWXjsKT3nyVMott89lcXAzkcpto9lMbUUdIGE6kEiRpKHoixq9vS1JV9si09HCieIAb246NiD8xBbggZ7ArOA2mETsIcKPewIYnBNQ4Hqy6UlCNuXo6sih1OZHPCRQgl2bBiwoRKGDk8loK9ttfMSw1jpxgJ7DrO_TVEWA4bosCu2xRd1kGzNdPYNE4fDBn4Y47KxLrjyW6H3HDX0QFi1VKvz6HqSiP2Q0Ku4zjgKdXv99Hs5Q-28fBvUP16E8aI_bX6Ra_ifA4k438CPcKfnvwj8HqTlSV7jpEBCxT6i82qqC2q331MgH-1B4E7tMMKJR_sbhSByQnBO790ECAK1Pun5SCV88pGCfsUYsTrAXWSouOuoimYWaMJQl7A38tajxHvD-5NUahUojsHDTk1j4kPKvVSByN9fJfXFfsuHnFxsbX0Ov4TdGMEz0K9Dhx6NmrxfYncCjTuSX5vLxsUVubxO1mdPsAvoqxYGCrAnjGMg6Ck0Vg0KIzpfptNU3PcuCrAHjNARSoSnx4tM1XiSa57_YM5JAANpyuoEQ88SZ3f6KBdepy4nosN6QrcrCU0-uuhIHj7ph9PmF0mFdvXs2VWHcXjF8WSiGdOglYIUZgXo0Sc2bSCZ67qzEiw0g4HHqp2tWsIutiCR_Y1UfPbdCSjtuHdKPSsczZMTBW7osKK1gMXT8M2s-dISfGipOoip1b7jCQYUIaOGHdN57HKCSyBT5P3ordztyFWHItCiAMI_Xz5yBbuOq0PW0dNANe0FpEVV5d0Jeg6k9e-BPSUYOnc03mjCmo532Mmm3sQbAr4fa2KicE9zaAIcUmikwR1J6_UivLUg53pagP6qx_s-KZF-TC3zo9JhycHj_xPhRLiHZ_uXvJ21eOHw9VrbSPd5Vta9L9pJLns8UOL2hD6CTPrIedgH9vEsWlWLAauYmV9jj002Ik_9aQNfsTuoYeaE8b0E56tAqACfeAzZTlP8ZH4CqW4LuKi79WaZtPY6r4akBZalNjlKSZ230wrJak91ipNJQJtn1aJvKCm6thsz_9MJXuYg3ewfVtQvWtN_KL-z7vyE3ry8rUoXbl9lUvm-BLHnrjt33CxTsQ08Ni0E5l5KGOXccPEvgF3DwcW21zpAz7GlAOJ612HQwjuXskIECpxiTDfuZy2r6Zxpy-6d24PK_WOpi_ylUe1I7jcAX26EcO6JMJ0t0rmcaAd6PC9Wf6V52cB_eITJdV3aZEfZAV47nlpXtZnnxsMef3X92J9XoQesa5sfsYOnW7emDZHhkH8BoYp9nZgPd4obWV_7q3U2jtjdX_N3yZHKkiRRRK-UjtWcnTOZb0EZXHWgGsbBVrzF6dkC4yhraY1u9XQYMFKj5Pz-JWJ4Sd9Pr-j5tVXpxtwHnYBEhRBVzJUXmtiZhIa3Drmjt7HQs_9OIg_XSGamO19fEjGPW8pX6JiFXvVqiRiiqMLVFJxv1oLEu7Uz9Oi0dEP86ETjeGfksAjfrOtWjaFO1spPG0n56tTqz3DTKXQpm3xue2LkRfA0KeszUzZwBarFKTAOtd6Xpsx5TcKlzirn5i0WX4vGr8W0Hetvnkqu4l-5rwxhZS51Rojy4KzrPbzO1Tkfc52XqSORzCNfViJNiV5mZAgu0s348rzw9aK1hHl1ysMySiafusBzXF32fm3dv2ZtYiC8183eAwrQu14HlsSnKY0OZb612RQR0qOGYtTv6eImG7jueAZndpYMFhcnHm9obrP1RX3YQOqzveP1dzHGP60JsySM7kEntg886lD2CrxcojbUjHadsnWW_KMTt-syAOpX9c2QCqQ3LAVJi9dEQlV381b1G89anvzch642cqnpWLNbCxR967sevSob25aJ99_pPcn5B0Pk79jT5yOFt99R_IvZxp79qHKYNKvRJhr54k2M7Vhaj9fFmFu99nhHdlW44eLsI7-5OXs4F7zJdnoDdW5ts3qOkhBN_TCnLL0cIE8BuzdeIuWDpwliUWQ10vPD5_kUfyw9P__-Pw) · Fingerprint `6254e0`

**Team**: Chloe Copping · **Total**: 105 / 100

| Type | Item | Pts | Owner | Where | Done when | Partial |
| --- | --- | --- | --- | --- | --- | --- |
| Core | Global state machine | 10 |  | `src/states/` | Every transition in the game state diagram can be triggered in the game, so the victory, game over, title page, play, and the instructions for the game. | Title, play and game over work. But victory, and instructions cannot be reached. |
| Core | Instructions | 5 |  | `src/states/InstructionsState.js` | Pressing I (for instruction) shows the instructions page containing the different controls that you you use to play the game (w a s d to move, Enter to attack (to collect the reward, fairy dust) and Esc to return back to the title screen) | Screen shows with the control, but no explanation of the game is given. |
| Core | Git usage | 5 |  |  | One branch per feature merged into main, with commits on at least 10 different days. The proposal can be done in main through git hub or vs code. | Branches are used, but most commits are in the last week. The proposal can be done through main in github or vs code.|
| Core | Inheritance | 10 |  | `src/entities/Entity.js, and src/entities/Pickup.js` | Entity is the player and the man fairy. Pickup is for the fairy dust pouch and the health stone. | Only entity file structure is in place. |
| Core | Types & JSDoc | 10 |  |  | The Checks workflow passes on the final commit, every function and class has a JSDoc block, and typedefs shared by more than one file live in src/globals.d.ts. | The Checks workflow passes, but some functions or classes have no JSDoc block. |
| Feature | Wand Attack and Fairy Dust | 10 | Chloe Copping | `src/states/player/PlayerAttackState.js, and src/states/player/FairyDustPouch.js` | Pressing Enter makes the want swing in front of the character and damages the enemy. Walking on the pouch (which have a rarity), increases your damage by 1 and removes it from the screen. | Wand swings with damage, but the pouch is collected and does not change the the damage. |
| Feature | Man Fairy and HealthStone | 10 | Chloe Copping | `src/entities/ManFairy.js, and src/entities/HealthStone.js` | The Man Fairy follows the player through the forest, using the a* algorithm or another similar one, every time he touches the player the health decreases by 1 (if its 0, then the player dies).  The health stone is given when the Fairy is at 0 health then, dies. You will then be given a health stone which makes your maximum health an additional 1, and gives you full health. You will then have to kill the second enemy (there are 8 in total). | Man Fairy works, but the health stone is picked up but does not change the health status. |
| Technique | AI / pathfinding | 10 |  | `src/strategies/AStarStrategy.js` | While a fairy is still alive, this algorithm will be running non-stop. | Fairy finds the player, but never looses the player and starts wandering. |
| Technique | Observer | 5 |  | `src/ui/HeartDisplay.js, and src/entities/Player.js` | The heart display add to to the player, and will show when the player will have a new max health. | Hearts update when having damage, but not when the max health increases. |
| Technique | HUD & fonts | 5 |  |  |  |  |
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
