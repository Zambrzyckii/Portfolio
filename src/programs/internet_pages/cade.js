export const cadePage = {
    title: "CADE",
    date: "October 22, 2026",
    theme: "theme-hypnospace",
    content: `
<div style="background-color: #000; color: #0f0; padding: 20px; border: 3px solid #333; font-family: 'Courier New', monospace;">
    <center>
        <img src="https://img.pokemondb.net/sprites/black-white/anim/normal/porygon.gif" width="160" style="border: 3px ridge #0f0; margin-bottom: 10px; image-rendering: pixelated;">
        <h1 style="color: #0f0; text-shadow: 2px 2px #005500; letter-spacing: 2px;">[ PROJECT: CADE ]</h1>
        <h2 class="blink" style="color: #ff00ff;">> A software factory that writes the pull requests for you_</h2>
    </center>

    <hr style="border: 1px dashed #0f0;">

    <p style="color: #ccc;">> WAKING UP PLANNER AGENT... SUCCESS.<br>
    > HANDING A BACKLOG ITEM TO THE MACHINE...</p>

    <div style="background: #111; border-left: 4px solid #0f0; padding: 10px; margin-bottom: 20px;">
        <h3 style="color: #fff; margin-top: 0;">:: Project Overview ::</h3>
        <p style="color: #ccc;">CADE (Controlled Agent Development Engine) is a self-hosted software factory. You feed it an issue or a backlog item, and a gang of narrow-minded agents turns it into a real pull request. The work is not done by one clever brain, it is passed down an assembly line of specialists who each know exactly one job and refuse to learn another.</p>
    </div>

    <h2 style="color: #ff00ff; border-bottom: 1px solid #ff00ff;">[01] The Assembly Line</h2>
    <ul style="color: #ccc;">
        <li><b style="color: #0f0;">Planner:</b> reads the issue and writes a plan. Then forgets about it.</li>
        <li><b style="color: #0f0;">Writer:</b> takes the plan and writes the code. Does not ask questions.</li>
        <li><b style="color: #0f0;">Reviewer:</b> reads the code and complains, as reviewers do.</li>
        <li><b style="color: #0f0;">Night Sweep:</b> patrols the repo at night for stale work and loose ends.</li>
        <li><b style="color: #0f0;">Triage:</b> sorts the incoming chaos into a neat little queue.</li>
    </ul>
    <p style="color: #ccc;">Every role is configured on its own, so one agent can run on the cheap model while the reviewer runs on the expensive, judgmental one.</p>

    <h2 style="color: #ff00ff; border-bottom: 1px solid #ff00ff;">[02] The Sandbox, Because Trust Is Earned</h2>
    <p style="color: #ccc;">No agent gets to run wild on your machine. Every task runs inside an isolated Docker sandbox with a fixed 4 GiB and 2 CPUs. Outbound network access goes through an allowlisted proxy, so the robot can fetch what it needs and nothing it should not. Every change is secret-scanned before it leaves the box.</p>

    <div style="background: #330000; border: 1px solid #ff0000; padding: 10px; margin: 20px 0;">
        <h3 style="color: #ff0000; margin-top: 0;" class="blink">[!] The Human Gate</h3>
        <p style="color: #ccc; margin-bottom: 0;">Even when everything is green, pull requests default to waiting for a human to say yes. The factory builds, but Bob still signs off. Some traditions are load-bearing.</p>
    </div>

    <h2 style="color: #ff00ff; border-bottom: 1px solid #ff00ff;">[03] What Runs It</h2>
    <p style="color: #ccc;">CADE is a .NET/C# solution. Tasks flow from a worker through the sandbox to GitHub, where the agents post their work as issues and pull requests. The whole loop is designed so a single machine can quietly produce code while you do something more interesting with your afternoon.</p>

    <div style="background: #002200; border: 1px solid #0f0; padding: 15px; margin-top: 30px;">
        <h3 style="color: #0f0; margin-top: 0; text-align: center;">/// TECH_STACK ///</h3>
        <table style="width: 100%; color: #ccc; font-size: 14px;">
            <tr>
                <td style="vertical-align: top; width: 50%;">
                    <b style="color: #fff;">[ ENGINE ]</b><br>
                    - C# / .NET<br>
                    - Worker-driven tasks
                </td>
                <td style="vertical-align: top; width: 50%;">
                    <b style="color: #fff;">[ RUNTIME ]</b><br>
                    - Docker sandbox (4 GiB / 2 CPU)<br>
                    - Allowlisted proxy<br>
                    - Secret scanning
                </td>
            </tr>
        </table>
    </div>

    <br>

    <center>
        <a href="https://github.com/Zambrzyckii/CADE" target="_blank" style="display: inline-block; padding: 10px 20px; background: #0f0; color: #000; font-weight: bold; text-decoration: none; border: 2px solid #fff;">
            ACCESS REPOSITORY
        </a>
        <a href="https://cade.team" target="_blank" style="display: inline-block; padding: 10px 20px; background: #0f0; color: #000; font-weight: bold; text-decoration: none; border: 2px solid #fff; margin-left: 10px;">
            VISIT CADE.TEAM
        </a>
        <br><br>
        <i style="color: #555;">Copyright © 2026 Bob. <span style="color: #0f0;">Assembly line running.</span></i>
    </center>

    <br><br>
    <center>
        <img src="https://cyber.dabamos.de/88x31/cogs.gif" style="border: 1px solid #333;">
    </center>
</div>
    `
};
