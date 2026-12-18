# Drumline: 3D-printable parts

Probe clip that presses a piezo disc on a wooden strip with a captive M3 screw.

**Status:** CAD available: drafted in OpenSCAD and rendered to STL. Not sliced, printed or fit-checked.

Source: `probe-clip.scad` (OpenSCAD 2021.01 or later). Board and sensor sizes are nominal: measure yours and edit the source before printing.

| File | Size X × Y × Z (mm) | Solid volume, before (cm³) | Revision 3 (cm³) | Saved |
|---|---|---|---|---|
| `stl/probe-clip.stl` (clip) | 34.2 × 33 × 11.3 | 7.7 | 7.1 | 8% |
| `stl/probe-clip.stl` (pressure plate) | 26 × 26 × 1.2 | 0.6 | 0.6 | 0% |
| **Both** (one file, 53.2 × 46 × 11.3) | | 8.3 | 7.8 | 7% |

**Revision 3 (2026-12-18):** the clip gets 2 mm rounded corners seen from the end and four arched windows in its side walls (pointed at one end, clear of the cable exit). It now prints best standing on one end of the slot: the slot then needs no bridging. The slot, top face, screw hole, captive-nut pocket, cable exit and the pressure plate are unchanged (checked by `parts_check.json` with `tools/parts_check/parts_check.py` from the website repo; `part="clip"` or `part="plate"` renders one piece, the default renders both as before). It is a small part, so the saving is small. Volumes are solid volumes; actual filament depends on infill.

3D view: https://oasisagritech.org/designs/drumline/

Licence: CERN-OHL-P-2.0 (hardware).
