export const stertaPage = {
    title: "Sterta",
    date: "December 10, 2026",
    theme: "theme-hypnospace",
    content: `
<div style="background-color: #000; color: #0f0; padding: 20px; border: 3px solid #333; font-family: 'Courier New', monospace;">
    <center>
        <img src="https://img.pokemondb.net/sprites/black-white/anim/normal/trubbish.gif" width="160" style="border: 3px ridge #0f0; margin-bottom: 10px; image-rendering: pixelated;">
        <h1 style="color: #0f0; text-shadow: 2px 2px #005500; letter-spacing: 2px;">[ PROJECT: STERTA ]</h1>
        <h2 class="blink" style="color: #ff00ff;">> A student system, rebuilt as a proper heap_</h2>
    </center>

    <hr style="border: 1px dashed #0f0;">

    <p style="color: #ccc;">> MOUNTING SERVER NODE... SUCCESS.<br>
    > POINTING CODE VERIFIER AT A MACHINE YOU CANNOT REACH...</p>

    <div style="background: #111; border-left: 4px solid #0f0; padding: 10px; margin-bottom: 20px;">
        <h3 style="color: #fff; margin-top: 0;">:: Project Overview ::</h3>
        <p style="color: #ccc;">Sterta is the new generation of a student platform, built by a team instead of one tired soul. The old system was called STOS, which means "stack". So naturally the replacement is named Sterta, which means "heap". Memory jokes, but the architecture is the real punchline: it is spread across more than one machine, like grown-up software.</p>
    </div>

    <h2 style="color: #ff00ff; border-bottom: 1px solid #ff00ff;">[01] Distributed On Purpose</h2>
    <ul style="color: #ccc;">
        <li><b style="color: #0f0;">Server:</b> the main application, an ASP.NET backend with a React client over PostgreSQL.</li>
        <li><b style="color: #0f0;">Code Verifier:</b> a separate machine that judges submissions, so grading happens somewhere you cannot poke.</li>
        <li><b style="color: #0f0;">Telemetry:</b> watches the whole thing and tattles when something misbehaves.</li>
    </ul>

    <h2 style="color: #ff00ff; border-bottom: 1px solid #ff00ff;">[02] Why It Exists</h2>
    <p style="color: #ccc;">Student systems are the kind of legacy software everyone uses and nobody wants to touch. Sterta is the group-project answer: a clean rebuild that keeps the lights on while learning how to run a real distributed platform, with documentation and design kept in their own places so the next team does not inherit a mystery.</p>

    <div style="background: #002200; border: 1px solid #0f0; padding: 15px; margin-top: 30px;">
        <h3 style="color: #0f0; margin-top: 0; text-align: center;">/// TECH_STACK ///</h3>
        <table style="width: 100%; color: #ccc; font-size: 14px;">
            <tr>
                <td style="vertical-align: top; width: 50%;">
                    <b style="color: #fff;">[ SERVER ]</b><br>
                    - C# / ASP.NET<br>
                    - React client<br>
                    - PostgreSQL
                </td>
                <td style="vertical-align: top; width: 50%;">
                    <b style="color: #fff;">[ PLATFORM ]</b><br>
                    - Code verifier node<br>
                    - Telemetry<br>
                    - Docker Compose
                </td>
            </tr>
        </table>
    </div>

    <br>

    <center>
        <a href="https://sterta.eti.pg.gda.pl/" target="_blank" style="display: inline-block; padding: 10px 20px; background: #0f0; color: #000; font-weight: bold; text-decoration: none; border: 2px solid #fff;">VISIT STERTA</a>
        <br><br>
        <i style="color: #555;">Copyright © 2026 Bob. <span style="color: #0f0;">Heap allocated, stack cleaned up.</span></i>
    </center>

    <br><br>
    <center>
        <img src="https://cyber.dabamos.de/88x31/cogs.gif" style="border: 1px solid #333;">
    </center>
</div>
    `
};
