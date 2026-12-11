# Alexander Guido — Professional portfolio design
## Design direction
A research and engineering studio, not a SaaS landing page. The defining visual is the real Trinity demonstrator CAD, paired with a concise introduction and direct routes to technical evidence. The work leads; the portrait provides identity without dominating the opening. The pages use a project-led editorial grid, restrained technical metadata, full-size figures, and clear links to simulations and supporting documents.

## Reference material and implementation decisions
- [UI UX Pro Max](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill): read the README, skill and UI reasoning data. The portfolio and research-lab patterns favor storytelling, high-quality work imagery, clear hierarchy, responsive layout, keyboard focus and reduced motion. Applied the guidance manually rather than running third-party scripts.
- [Anthropic frontend-design](https://github.com/anthropics/skills/tree/main/skills/frontend-design): read SKILL.md. Used subject-specific art direction, consistent typography, restrained motion, real project imagery, and removed generic repeated all-caps metadata.
- [shadcn/ui](https://github.com/shadcn-ui/ui): read README and Button/Dialog source. Adapted the concepts of consistent component variants, visible focus and modal image inspection to native HTML/CSS/JS. No React components, package imports, or copied library source are required.

## Tokens
- Canvas #f7f9fb, surface #ffffff
- Ink #172b3d, muted #4c6274
- Deep navy #142c42, action blue #075b8c
- Border #d5dfe7, soft blue #e6f1f8
- System-local Avenir Next / Helvetica Neue display and Helvetica Neue / Arial body, no font downloads.
- 44px minimum interactive control height where practical; visible keyboard focus; native links and dialog semantics; reduced motion supported.
- 1320px maximum outer frame, 76-character reading width for narrative paragraphs; one-column mobile layout.

## Layout
Homepage: introduction + featured telescope CAD; quantitative proof strip; asymmetric featured project + supporting work; two interactive tools; methodology and experience.
Project index: filterable categories and skill search; all projects remain visible if JavaScript is unavailable.
Case studies: image-led title and quick links; role/date/tool metadata; numeric results; on-page navigation and reading progress; original long-form text; accessible full-size image gallery; next project.
Other pages: unified header/footer, typography, button states, timeline, printable résumé.

## Preview checks
`python3 -m http.server 8000` from repository root. Visit http://localhost:8000/.
Test at 375, 768, 1024 and 1440px widths. Verify project filters, keyboard menu, image modal (Escape and arrow keys), original image links, PDF and workbook downloads, local blade explorer, external Trinity studio, and print résumé. Check zoom to 200% and reduced-motion preferences. Existing simulation internals and binary assets are intentionally untouched. This branch is not deployed until merged by the owner.
