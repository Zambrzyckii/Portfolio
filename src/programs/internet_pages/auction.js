export const auctionPage = {
    title: "Auction System",
    date: "November 24, 2026",
    theme: "theme-hypnospace",
    content: `
<div style="background-color: #000; color: #0f0; padding: 20px; border: 3px solid #333; font-family: 'Courier New', monospace;">
    <center>
        <img src="https://img.pokemondb.net/sprites/black-white/anim/normal/meowth.gif" width="160" style="border: 3px ridge #0f0; margin-bottom: 10px; image-rendering: pixelated;">
        <h1 style="color: #0f0; text-shadow: 2px 2px #005500; letter-spacing: 2px;">[ PROJECT: AUCTION ]</h1>
        <h2 class="blink" style="color: #ff00ff;">> Buy junk cheap, flip it, and pay the bank back_</h2>
    </center>

    <hr style="border: 1px dashed #0f0;">

    <p style="color: #ccc;">> MARKET OPENING BELL... SUCCESS.<br>
    > UNLEASHING 100 SCRIPTED BOTS INTO THE FLOOR...</p>

    <div style="background: #111; border-left: 4px solid #0f0; padding: 10px; margin-bottom: 20px;">
        <h3 style="color: #fff; margin-top: 0;">:: Project Overview ::</h3>
        <p style="color: #ccc;">Auction is a browser game about buying junk cheap and flipping it for profit. You start with $300, craft items, sell them in timed auctions, bid on hidden stock in warehouse wars, borrow from the bank, run a pawnshop and gamble at roulette and blackjack. A fleet of a hundred scripted bots keeps the market moving around the clock, so the floor is never empty when you show up.</p>
    </div>

    <h2 style="color: #ff00ff; border-bottom: 1px solid #ff00ff;">[01] The Street</h2>
    <p style="color: #ccc;">The game is drawn in pixel art, with a 1990s street at dusk as the hub. Every building opens a canvas scene of its own, from the auction hall to the casino cage. It is a small economy with a coat of neon and CRT dust on top.</p>

    <h2 style="color: #ff00ff; border-bottom: 1px solid #ff00ff;">[02] The Economy</h2>
    <ul style="color: #ccc;">
        <li><b style="color: #0f0;">Timed auctions with anti-sniping:</b> last-second bids do not steal the lot, they extend the clock.</li>
        <li><b style="color: #0f0;">Warehouse wars:</b> bid on hidden stock without knowing exactly what is inside.</li>
        <li><b style="color: #0f0;">Bank and pawnshop:</b> borrow to grow, pawn what you cannot sell.</li>
        <li><b style="color: #0f0;">Casino:</b> roulette and blackjack for players who believe in momentum.</li>
    </ul>

    <h2 style="color: #ff00ff; border-bottom: 1px solid #ff00ff;">[03] The Architecture</h2>
    <p style="color: #ccc;">Behind the storefronts runs a .NET 10 modular monolith on PostgreSQL with an Angular 22 client. Its nine modules never call each other directly, they talk only through integration events, with a transactional outbox on the sending side and an apply-once inbox on the receiving side. The whole thing is built to survive a bot army without dropping a coin.</p>

    <div style="background: #002200; border: 1px solid #0f0; padding: 15px; margin-top: 30px;">
        <h3 style="color: #0f0; margin-top: 0; text-align: center;">/// TECH_STACK ///</h3>
        <table style="width: 100%; color: #ccc; font-size: 14px;">
            <tr>
                <td style="vertical-align: top; width: 33%;">
                    <b style="color: #fff;">[ CORE ]</b><br>
                    - C# / .NET 10<br>
                    - Modular monolith<br>
                    - PostgreSQL
                </td>
                <td style="vertical-align: top; width: 33%;">
                    <b style="color: #fff;">[ CLIENT ]</b><br>
                    - Angular 22<br>
                    - Pixel-art canvas scenes
                </td>
                <td style="vertical-align: top; width: 33%;">
                    <b style="color: #fff;">[ EVENTS ]</b><br>
                    - Transactional outbox<br>
                    - Apply-once inbox<br>
                    - 100 scripted bots
                </td>
            </tr>
        </table>
    </div>

    <br>

    <center>
        <a href="https://github.com/Zambrzyckii/Auction" target="_blank" style="display: inline-block; padding: 10px 20px; background: #0f0; color: #000; font-weight: bold; text-decoration: none; border: 2px solid #fff;">
            ACCESS REPOSITORY
        </a>
        <a href="https://auction-game.com" target="_blank" style="display: inline-block; padding: 10px 20px; background: #0f0; color: #000; font-weight: bold; text-decoration: none; border: 2px solid #fff; margin-left: 10px;">
            PLAY LIVE
        </a>
        <br><br>
        <i style="color: #555;">Copyright © 2026 Bob. <span style="color: #0f0;">Market is open.</span></i>
    </center>

    <br><br>
    <center>
        <img src="https://cyber.dabamos.de/88x31/cogs.gif" style="border: 1px solid #333;">
    </center>
</div>
    `
};
