# Project asset upload guide

This guide matches the evidence galleries on the engineering portfolio branch. Upload your files into the named folders under `assets/` on the `portfolio-engineering-rebuild` branch. The website currently displays labeled upload slots; once the real files are added, the slots will be converted into image previews and working download links.

## Folder structure

```
assets/
  trinity/
  offroad/
  me2110/
  wind-turbine/
```

Use the exact names below. All image previews, photos, CAD screenshots and plots use real JPEG files with the lowercase .jpg extension. Export or convert to JPEG; do not just rename a PNG or GIF extension. Keep PDF, XLSX and STEP files in their original formats.

## Trinity

| Filename | File to put there |
|---|---|
| `trinity-demonstrator-model.jpg` | Demonstrator scale model photo |
| `trinity-demonstrator-rotated-mirrors.jpg` | Demonstrator scale model with rotated mirrors |
| `trinity-demonstrator-cad-preview.jpg` | Demonstrator CAD screenshot / exported view |
| `trinity-demonstrator-cad.step` | Optional portable CAD assembly export |
| `trinity-mechanical-shutters-cad-preview.jpg` | Mechanical shutters CAD screenshot |
| `trinity-mechanical-shutters-cad.step` | Optional portable shutters CAD export |
| `trinity-python-simulation.jpg` | Python simulation visualization |
| `trinity-monte-carlo-cloud-rays.jpg` | Monte Carlo cloud rays |
| `trinity-16-mirror-orientation.jpg` | 16-mirror changing-orientation still image or composite |
| `trinity-monte-carlo-centroid-ray-tracing.jpg` | Monte Carlo centroid ray tracing |
| `trinity-deformation-gravity.jpg` | Gravity deformation graph, if available |
| `trinity-deformation-thermal.jpg` | Thermal deformation graph, if available |
| `trinity-d90-graph.jpg` | D-90 optical spot-size graph |
| `trinity-rms-graph.jpg` | RMS optical spread graph |

**Simulation web application:** [Trinity Simulation Studio](https://trinity-simulation-studio.onrender.com) is now linked from the Trinity case study, homepage and project index. No separate asset upload is required for the URL.

## Off-Road

| Filename | File to put there |
|---|---|
| `offroad-car-front.jpg` | Full vehicle front / three-quarter photo |
| `offroad-car-side.jpg` | Vehicle side photo |
| `offroad-suspension-detail.jpg` | Close-up of suspension / shock mount |
| `offroad-reducer-cad-preview.jpg` | Reducer CAD screenshot |
| `offroad-reducer-cad.step` | Optional neutral CAD export |
| `offroad-reducer-fbd.jpg` | Reducer free-body diagram |
| `offroad-reducer-calculations.xlsx` | Calculation workbook |

If the reducer CAD is a native SolidWorks `.SLDPRT` file, you can upload it too; the STEP export is just more portable for people who do not use SolidWorks.

## ME 2110 autonomous robot

| Filename | File to put there |
|---|---|
| `me2110-final-robot-cad.jpg` | Final robot CAD screenshot |
| `me2110-final-robot.step` | Optional neutral CAD export |
| `me2110-house-of-quality.jpg` | HOQ |
| `me2110-decision-matrix.jpg` | Decision matrix |
| `me2110-concept-evaluation-matrix.jpg` | Concept evaluation matrix |
| `me2110-mermaid-arm-iteration-01.jpg` | First Mermaid target-arm iteration |
| `me2110-mermaid-arm-iteration-02.jpg` | Second iteration |
| `me2110-mermaid-arm-iteration-03.jpg` | Third iteration |
| `me2110-mermaid-arm-final.jpg` | Final arm design |
| `me2110-competition-field-cad.jpg` | Competition field CAD |
| `me2110-final-robot-competition.jpg` | Final robot in competition |
| `me2110-final-report.pdf` | Final project paper / report |
| `me2110-design-documentation.pdf` | Optional additional final paper or appendix |

If you have more than two final papers, keep each one as a separate PDF and give it a descriptive title. I can add as many document cards as needed.

## Wind turbine

| Filename | File to put there |
|---|---|
| `wind-turbine-final-paper.pdf` | Final paper as PDF |
| `wind-turbine-blade-design-01.jpg` | First blade CAD / test design |
| `wind-turbine-blade-design-02.jpg` | Second blade CAD / test design |
| `wind-turbine-blade-design-03.jpg` | Third blade CAD / test design |
| `wind-turbine-blade-final.jpg` | Final / selected blade CAD |
| `wind-turbine-blade-final.step` | Optional portable CAD model |
| `wind-turbine-power-output.jpg` | Power output graph |
| `wind-turbine-performance-curve.jpg` | Main performance graph |
| `wind-turbine-test-comparison.jpg` | Test / blade comparison graph |

CFD figures are deferred for now; the turbine page retains the technical CFD discussion without empty image slots.

## File format recommendations

- **All images:** high-quality JPEG (.jpg), including CAD screenshots, plots and photos. Export at a resolution that preserves labels and legends; use a white or clean background for CAD and plots.
- **16-mirror orientation:** export a still image or montage to JPEG; JPEG does not support animation.
- **Reports:** searchable PDF. Preserve DOCX as a source copy if you want, but the site should link to PDF for reliable viewing.
- **Spreadsheets:** original XLSX. Remove private information, hidden tabs or internal team data that should not be public.
- **CAD downloads:** STEP is the most portable option. Native SolidWorks files can be included when you explicitly want to share them; assemblies may need their referenced part files packaged together.

Try to keep individual images under about 5 MB and documents under about 15 MB for a fast website. GitHub rejects ordinary repository files above 100 MB. If a native CAD package or video is larger, tell me before uploading and we can use a suitable external download location instead.

## How to upload to GitHub

1. Open the portfolio repository and switch the branch selector to `portfolio-engineering-rebuild`.
2. Open the matching folder, for example `assets/trinity/`.
3. Choose **Add file → Upload files** and drag in the files for that project.
4. Commit the upload directly to `portfolio-engineering-rebuild`, not `main`.
5. Repeat for the other project folders.
6. Send me the filenames you uploaded. I can then replace each placeholder with the real image or document link and update captions, layout and cross-links.

You can also attach the files directly in this chat instead of uploading them yourself. If you do, group them by project and preserve their original file extensions. I can help identify and place them.

## Before making anything public

Check that you have permission to share team, lab and course materials. Remove personal information, internal notes, API keys, unpublished or confidential research, and any non-public project details. For technical plots, keep axes, units, legends, load cases and simulation conditions visible. For papers, confirm that course or research sharing rules permit public posting.
