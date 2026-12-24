# YPC OFFICIAL — KR OFFICIAL Migration

## Open
Open `index.html` in a modern browser. For best compatibility, serve this folder with a local static web server.

## Included
- New YPC OFFICIAL identity and ICE BLUE & PRISM design system
- Home, Contents, Product Details, Cart, Checkout, Order Complete, Downloads, Omikuji, Access & Achievements, Creator, Terms
- LocalStorage-based demo cart, demo orders and sample text downloads (no payment processing)
- Existing supplied games: Blackjack, Minesweeper, Number Guessing (100 / 1,000 / 10,000), Othello
- Existing Omikuji modes and history
- Former two-step demo login preserved as `login-demo.html` (not real authentication)
- Achievement tracking with legacy progress data read support

## Important migration notes
The upload contained the source files listed above, but did not contain the original implementation files for Sudoku, Idaline Travel Achievements, Sig Project 2026, Digital Staff Simulation, Train Simulator, nor the original `js/common.js`. Their catalogue entries are preserved and currently lead to clearly marked migration placeholders. Supply those original files to migrate their exact behavior.

The previous `index.html` was a demo login page. The new `index.html` is the public YPC home page; the former login demo is preserved at `login-demo.html`. It remains client-side demonstration logic, not server-backed authentication.

## Data
Existing game progress is read from several legacy localStorage keys where available. New progress is saved under `krOfficialProgress` and `ypcProgress`. Existing Omikuji history key is retained. Cart/orders are local to the browser (`ypcCart`, `ypcOrders`).


## Shared game demo login
- Game Portal: `downloads.html`
- Shared demo ID: `YPC-DEMO`
- Shared demo password: `YPC2026`
- Each game has its own login page (`login-*.html`).
- This is client-side demo authentication only. Credentials are visible in source; do not use for real security or payment protection.


## Visual refresh
- Reworked the shared site palette around icy whites, pale blues and cyan, with restrained prism accents in pink, lime and violet.
- Updated shared navigation, responsive mobile menu, active-page indication, cart shortcut, card surfaces, forms, focus states and footer contrast.
- Existing game logic, catalogue data, localStorage keys and checkout demo behavior are retained.

## 更新(マイページ・ゲーム別ログイン)
上の「Shared game demo login」は廃止。ID・パスワードはゲームごとに js/game-auth.js で設定し、購入後に mypage.html に表示されます。
ブラウザだけのデモ認証のため、公開して実際に販売する場合はサーバー側の認証と決済が必要です。
