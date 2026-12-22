# Sites archive migration

The archive is the source of truth. Its homepage is `1:578`; there are no CMS collections, CMS routes, or original code-layer files. The rebuild is frontend-only.

| Page | Source page | Desktop | Tablet | Mobile |
| --- | --- | --- | --- | --- |
| `/` | `1:578` | `1:579` | `1:640` | `1:701` |
| `/gallery` | `1:57` | `1:58` | `1:176` | `1:294` |
| `/services` | `1:412` | `1:413` | `1:468` | `1:523` |

All nine frame trees are implemented using the archive's generated React components. Every frame passed a static React rendering check at its archived width: the correct frame was selected, all resolved source text was present, and the rendered local image paths existed. Nested generated frames and instances are identified by `data-node-id`, not exposed as additional routes. The archive's image checksums passed; original assets and font aliases are bundled.

| Source component | Implemented behavior | Verification |
| --- | --- | --- |
| Button `1:789` (`1:790`, `1:792`) | Default and hover colors, plus equivalent keyboard focus styling; service CTA preserves its new-tab setting. | Markup and style definitions checked; live interaction unverified. |
| Project information `1:794` (`1:795`, `1:800`) | Preserves project labels and source destinations; hover changes the panel color without reflow. | Markup and link destinations checked; live interaction unverified. |
| Navigation `1:805` (`1:806`, `1:822`, `1:845`, `1:864`) | Fixed responsive navigation and mobile disclosure with Escape dismissal. | Breakpoint markup and link destinations checked; live keyboard and click interactions unverified. |

Browser captures, computed fonts, intermediate viewport checks, and browser history checks were blocked because the managed preview was unavailable. The public `patryan.com` site did not serve the archived design, so it could not supply an independent source-browser comparison. The bundled native PNGs were reviewed as references, not proof of browser fidelity.

External destinations are retained from the archive. Figma Sites currently redirects to a notice about the beta ending. Facebook redirects to sign-in; Instagram redirected to sign-in and rate-limited verification. The YouTube destination returned HTTP 200.
