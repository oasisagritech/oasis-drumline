# Drumline — ants are talking

**Concept (TRL 2)** · Vibration detector: software checked on synthetic data only ([checks and limits](SOFTWARE-EVIDENCE.md)). No physical build, real data or field trial yet.

**First question** Can a contact pickup on a wooden strip detect video-confirmed carpenter-ant alarm drumming, and does replaying it change what other ants do, compared with matched artificial taps and silence?

Drumline listens to vibration travelling through a solid. Its first job is ant communication: carpenter ants drum on wood when disturbed, and nestmates that only hear a recording freeze or run ([Renyard and Gries](https://pmc.ncbi.nlm.nih.gov/articles/PMC11824887/)). The same pulse-train detector is the base for finding insect pests hidden inside plants and timber. The first pest target is red palm weevil larvae in date palms, where field work rated trees by their rate of larval sound bursts ([Mankin et al. 2016](https://www.ars.usda.gov/ARSUserFiles/3559/publications/redpalmweevil16jee.pdf)).

Live page: https://oasisagritech.org/products/drumline/

## What is here

| Path | Contents |
| --- | --- |
| `index.html`, `css/`, `js/` | Drumline Lab: simulated sender and receiver bridges, live trace, alarm-drumming detector, recorder, replay, blinded trials, microphone / piezo input, WAV and CSV export |
| `tests/` | 7 detector tests (`node --test tests/`), no hardware needed |
| `sim/` | Virtual wood strip: a ringing strip can hide real drumming ([findings](sim/README.md)) |
| `kit/` | Parts list (`BOM.csv`), build manual, field protocols, printable probe clip (`probe-clip.scad`) |
| `docs/` | Design and implementation plan |
| `website/` | Product page for oasisagritech.org and the `oasis-drumline` Cloudflare Worker that serves it |

## Run the lab

Open `index.html` in Chrome or Edge, or serve the folder with `python -m http.server 8765` and open http://localhost:8765. Press **Real wood (mic)** to listen through a piezo pressed to a thin strip of wood.

## Status and limits

Concept. The lab works with simulated ants; their behaviour is a toy model for testing the instrument, not data about real ants. Detector settings are placeholders until tuned on video-confirmed recordings and tested on held-out sessions. Microphone mode has not been tested on hardware. A palm rating will mean activity that warrants inspection, not a diagnosis.

## Website deployment

`website/worker/` is a small Cloudflare Worker on routes in front of the main site. It serves `/products/drumline/*` and adds Drumline to `/data/products.json` and `/assets/js/home.js` on the fly. To deploy, copy `website/products/drumline` into `website/worker/public/products/`, then run `npx wrangler deploy` in `website/worker`. Roll back by deleting the Worker's routes; the main site Worker is not modified.

## Cite

Haddad H. (2026). Drumline v0.2.0 [Software]. Oasis Agritech. https://doi.org/10.5281/zenodo.24847329

This DOI always resolves to the latest archived version.

## Use of AI

Much of this repository (code, designs and documentation) was produced with generative AI tools, including Anthropic's Claude, OpenAI Codex and Google Gemini, under the direction of the author. Check anything here before you rely on it. See [AI-USE.md](.github/AI-USE.md) and [how generative AI was used](https://oasisagritech.org/pricing/#ai).

[`okh.toml`](okh.toml) lists where the parts list, build instructions and design files are, in the machine-readable Open Know-How format, so that open hardware search engines and reviewers (for example under DIN SPEC 3105) can find them.

## License

- Software: MIT, see [LICENSE](LICENSE).
- Hardware design (the probe clip CAD and parts list in [kit/](kit/)): CERN Open Hardware Licence Version 2, Permissive (CERN-OHL-P-2.0), see [LICENSE-HARDWARE.txt](LICENSE-HARDWARE.txt).
- Documentation (this README and the other written guides, protocols and data sheets): Creative Commons Attribution 4.0 (CC BY 4.0), see [LICENSE-DOCS.txt](LICENSE-DOCS.txt).

The [`LICENSES/`](LICENSES/) folder and [`REUSE.toml`](REUSE.toml) record which licence covers each file, in the machine-readable [REUSE](https://reuse.software/) format. Security problems: see [SECURITY.md](.github/SECURITY.md). Contributions: see [CONTRIBUTING.md](.github/CONTRIBUTING.md).

## 3D-printable parts

OpenSCAD source and STL files are in [`kit/`](kit/). [Turn them in 3D](https://oasisagritech.org/designs/drumline/). CAD only: not yet sliced, printed or fit-checked.
