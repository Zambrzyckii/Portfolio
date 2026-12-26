export const attractorsPage = {
    title: "Attractors",
    date: "September 15, 2026",
    theme: "theme-hypnospace",
    content: `
<div style="background-color: #000; color: #0f0; padding: 20px; border: 3px solid #333; font-family: 'Courier New', monospace;">
    <center>
        <img src="https://img.pokemondb.net/sprites/black-white/anim/normal/butterfree.gif" width="160" style="border: 3px ridge #0f0; margin-bottom: 10px; image-rendering: pixelated;">
        <h1 style="color: #0f0; text-shadow: 2px 2px #005500; letter-spacing: 2px;">[ PROJECT: ATTRACTORS ]</h1>
        <h2 class="blink" style="color: #ff00ff;">> Chaos, but with a really good screensaver_</h2>
    </center>

    <hr style="border: 1px dashed #0f0;">

    <p style="color: #ccc;">> COMPILING GLSL SHADERS... SUCCESS.<br>
    > RELEASING A MILLION PARTICLES INTO THE FOG...</p>

    <div style="background: #111; border-left: 4px solid #0f0; padding: 10px; margin-bottom: 20px;">
        <h3 style="color: #fff; margin-top: 0;">:: Project Overview ::</h3>
        <p style="color: #ccc;">Attractors renders strange attractors as a glowing cloud of GPU-driven particles. You pick a system, Lorenz or Halvorsen, and the browser turns differential equations into a fog of light that never repeats twice. It is math, but framed like a lava lamp for people who said they would never need calculus.</p>
    </div>

    <h2 style="color: #ff00ff; border-bottom: 1px solid #ff00ff;">[01] What You Can Do</h2>
    <ul style="color: #ccc;">
        <li><b style="color: #0f0;">Pick a system:</b> Lorenz and Halvorsen, each with its own way of refusing to settle down.</li>
        <li><b style="color: #0f0;">Slide the parameters:</b> a rule you drag around, and the whole cloud reshapes live.</li>
        <li><b style="color: #0f0;">Fly the camera:</b> orbits through the fog instead of just staring at it.</li>
        <li><b style="color: #0f0;">Color by Lyapunov:</b> the exponent paints the cloud, so chaos becomes a color scheme.</li>
    </ul>

    <h2 style="color: #ff00ff; border-bottom: 1px solid #ff00ff;">[02] The Serious Part</h2>
    <p style="color: #ccc;">Under the pretty fog there is a real rendering stack: WebGL2 and GLSL ES 3.00 pushing particles on the GPU, a dedicated viewer, and a statistics page that keeps the history of the Lyapunov exponent with histograms. It is built as an Angular app, so the chaos is organized.</p>

    <div style="background: #002200; border: 1px solid #0f0; padding: 15px; margin-top: 30px;">
        <h3 style="color: #0f0; margin-top: 0; text-align: center;">/// TECH_STACK ///</h3>
        <table style="width: 100%; color: #ccc; font-size: 14px;">
            <tr>
                <td style="vertical-align: top; width: 50%;">
                    <b style="color: #fff;">[ RENDERING ]</b><br>
                    - WebGL2<br>
                    - GLSL ES 3.00<br>
                    - GPU particles
                </td>
                <td style="vertical-align: top; width: 50%;">
                    <b style="color: #fff;">[ APP ]</b><br>
                    - Angular / TypeScript<br>
                    - Node 22+
                </td>
            </tr>
        </table>
    </div>

    <br>

    <center>
        <a href="https://github.com/Zambrzyckii/Attractors" target="_blank" style="display: inline-block; padding: 10px 20px; background: #0f0; color: #000; font-weight: bold; text-decoration: none; border: 2px solid #fff;">
            ACCESS REPOSITORY
        </a>
        <br><br>
        <i style="color: #555;">Copyright © 2026 Bob. <span style="color: #0f0;">The butterfly effect, on demand.</span></i>
    </center>

    <br><br>
    <center>
        <img src="https://cyber.dabamos.de/88x31/linux.gif" style="border: 1px solid #333;">
    </center>
</div>
    `
};
