// Drumline probe clip: holds a piezo disc against a wooden strip (or frame)
// with repeatable pressure from a captive M3 screw.
// Print in PETG, 0.2 mm layers, 4 perimeters. Export to STL from OpenSCAD.

// ---------- material profile: https://oasisagritech.org/designs/print-guide/ ----------
// Starting values, not print-tested. Export mating parts with the same profile.
material_profile = "PLA_BENCH";  // "PLA_BENCH" (geometry as drawn) | "PETG_FIELD" | "ASA_FIELD"
shrink_comp = -1;                // added size in percent; -1 = profile value (ASA 0.3, others 0)
fit_clearance = -1;              // added radial clearance in mm on sliding and snap fits; -1 = profile value
mat_shrink = shrink_comp >= 0 ? shrink_comp : material_profile == "ASA_FIELD" ? 0.3 : 0;
mat_fit = fit_clearance >= 0 ? fit_clearance : material_profile == "ASA_FIELD" ? 0.2 : material_profile == "PETG_FIELD" ? 0.1 : 0;
assert(material_profile == "PLA_BENCH" || material_profile == "PETG_FIELD" || material_profile == "ASA_FIELD", "unknown material_profile");
module mat_scale() { scale((1 + mat_shrink / 100) * [1, 1, 1]) children(); }

/* [Strip] */
strip_width     = 25;    // mm, width of the veneer strip or frame bar
strip_thickness = 0.5;   // mm, veneer thickness (use frame thickness for the reference clip)

/* [Piezo] */
piezo_diameter  = 27;    // mm, brass disc diameter
piezo_pad       = 3;     // mm, foam or felt pad thickness between screw plate and disc

/* [Clip] */
wall            = 3;     // mm
gap_clearance   = 0.6 + mat_fit;   // mm, extra room for the strip
screw_d         = 3.3;   // mm, M3 clearance
nut_w           = 5.7;   // mm, M3 nut across flats
nut_h           = 2.6;   // mm

inner_w = max(strip_width, piezo_diameter) + 2 * gap_clearance;
inner_h = strip_thickness + piezo_pad + 1.2 + gap_clearance;
outer_w = inner_w + 2 * wall;
outer_h = inner_h + 2 * wall;
depth   = piezo_diameter + 2 * wall;

$fn = 64;
part = "all";

// revision 3 helper: rounded rectangle, corner at the origin; solid even when r is half a side
module rr2d(w, d, r) { hull() for (x = [r, w - r], y = [r, d - r]) translate([x, y]) circle(r = r); }

module clip_body() {
  difference() {
    // revision 3: 2 mm rounded corners seen from the end; prints best standing on one end (no bridging)
    translate([0, depth, 0]) rotate([90, 0, 0]) linear_extrude(height = depth) rr2d(outer_w, outer_h, 2);
    // slot for strip + piezo, open on both ends along the strip
    translate([wall, -1, wall]) cube([inner_w, depth + 2, inner_h]);
    // screw hole through the bottom, centred under the piezo
    translate([outer_w / 2, depth / 2, -1]) cylinder(d = screw_d, h = wall + 2);
    // captive nut pocket in the bottom wall
    translate([outer_w / 2, depth / 2, -0.01]) cylinder(d = nut_w / cos(30), h = nut_h, $fn = 6);
    // cable exit for the piezo leads
    translate([outer_w - wall - 1, depth / 2 - 2, wall]) cube([wall + 2, 4, 3]);
    // revision 3: arched windows in the side walls, clear of the cable exit
    for (y = [[4.6, 10.5], [depth - 12.5, depth - 6.5]])
      translate([-1, 0, wall + 0.6]) rotate([90, 0, 90]) linear_extrude(height = outer_w + 2)
        hull() {   // pointed at the upper end when printed on end: no flat ceiling
          for (yy = y) translate([yy, (inner_h - 1.2) / 2]) circle(d = inner_h - 1.2);
          translate([y[1] + (inner_h - 1.2) * 0.75, (inner_h - 1.2) / 2]) circle(d = 0.2);
        }
  }
}

// Pressure plate: sits under the piezo; the screw pushes it up evenly.
module pressure_plate() {
  translate([outer_w + 6, 0, 0]) cylinder(d = piezo_diameter - 1, h = 1.2);
}

// part: "all" (default, what stl/probe-clip.stl holds), "clip" or "plate"
mat_scale() if (part != "plate") clip_body();
mat_scale() if (part != "clip") pressure_plate();
