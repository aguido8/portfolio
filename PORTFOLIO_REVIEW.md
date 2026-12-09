# Portfolio review and evidence checklist

This branch is a reviewable draft. Original image files are retained. Existing pictures were identified by their filenames and original page captions; confirm they are accurate, yours to share, and not stock or unrelated images. Replace inaccurate images rather than retaining them for visual polish. Do not publish internal CAD, research plots, team reports or client information without permission.

## Fast editing

1. Upload a real image to assets/ using the exact suggested filename below.
2. In the corresponding HTML page, find the figure with data-asset matching the filename.
3. Replace the placeholder's inner div with the markup below, keeping the caption and updating it with actual context.

    <div class="image-frame"><img src="assets/your-image.jpg" alt="Specific description of the image" loading="lazy" decoding="async"></div>

Add actual test conditions, units, material, dimensions or plot labels to captions where relevant. Screenshots of CAD and simulations are strongest when the reader can tell what they prove. Keep plots readable on mobile. Compress large photos and remove sensitive metadata.

## Current asset checklist

Use [ASSET_UPLOAD_GUIDE.md](ASSET_UPLOAD_GUIDE.md) as the single authoritative list of filenames and folders. All image slots use JPEG (.jpg). Trinity includes gravity and thermal deformation plus D-90 and RMS optical metrics; wind and mirror-angular deformation slots are removed. Wind turbine CFD content remains, but CFD images are deferred.

## Facts to verify before publishing

- Trinity: final optics coordinate conventions, benchmark validation, loading and restraint assumptions, Monte Carlo distributions, quantitative alignment requirements; do not publish unresolved numerical spot sizes as final.
- Off-Road: final bolt diameter and grade, reducer material/dimensions, preload, bearing/tear-out results and factors of safety; do not use illustrative dimensions as as-built specifications. Verify team permission for release.
- ME 2110: actual final score and cost, reliability by sprint and competition placement, final mechanism revisions and individual contributions. The $120 and 60-point figures in the case study are early sprint targets only.
- Wind turbine: test wind speed and electrical load, current/voltage measurement method, curve axes, CFD mesh/boundaries and paper sharing permission. The 15–20 W output is from the résumé, not an inferred rated power.
- GSU: verify plot and apparatus labels, data-sharing permissions; no accuracy or calibration metric asserted without results.
- FIRST Robotics: original site reports $10k+ sponsorship and team awards; confirm these are correct and approved to mention.
- Maker Spaces: keep prospective status until formal appointment. Solar Racing and CubeSat were on the original site but not in the latest résumé; their original images are preserved. Restore substantive descriptions only after confirming role and actual contributions.
- Contact: current email and LinkedIn are retained; personal phone is omitted from the public contact page.
- Résumé: HTML version follows the supplied résumé and can print to PDF; upload the original PDF only if you want it available publicly.

## Preview and publish

Check the homepage and every case study on desktop and mobile. Test navigation, anchor links, image captions, print layout and email link. Search for pending-media to see remaining visible placeholder figures. Remove a slot if you cannot provide a useful public artifact; the text remains readable without it. Merge the review branch only when satisfied. The live site remains untouched until your normal deployment process runs.


## Expanded project evidence galleries

The four main case studies now include categorized upload slots for the files described in [ASSET_UPLOAD_GUIDE.md](ASSET_UPLOAD_GUIDE.md). The guide is the authoritative filename and folder map. It covers the Trinity demonstrator, CAD, shutters, Python and Monte Carlo outputs, deformation graphs and simulation app link; Off-Road vehicle photos, reducer CAD/FBD and calculation workbook; ME 2110 HOQ, matrices, arm iterations, final robot/field CAD, competition photo and reports; and wind-turbine blade designs, CFD plots, performance graphs and final paper.

Upload assets into `assets/trinity/`, `assets/offroad/`, `assets/me2110/` and `assets/wind-turbine/` on the review branch. Do not upload to `main`. The simulation app is linked at https://trinity-simulation-studio.onrender.com. Confirm the hosted application loads and its public-facing workflow is ready before merging.
