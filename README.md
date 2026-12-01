# Yongjoon Cho | Personal Portfolio

Static HTML, CSS and vanilla JavaScript. No build or external resources required. Open `index.html` locally or serve it on GitHub Pages.

## GitHub Pages
1. Create a public repository named `<your-github-username>.github.io` (or another repository name).
2. Upload the **contents** of this folder, preserving the directory structure. Ensure `index.html` is at the root.
3. In Settings → Pages, choose Deploy from a branch, select `main` and `/ (root)`, then Save.
4. Open the URL shown in Settings → Pages after deployment.

## Before publishing
- Confirm permission to publish client names and descriptions, academic results and code. Remove anything confidential.
- Add verified LinkedIn/GitHub links and presentation/video links, currently shown as text placeholders.
- Public contact email is included; telephone is omitted. No profile photo was provided.
- The résumé is available as HTML and can be printed to PDF. A downloadable PDF is included if generated.
- Homepage counts use the supplied 19 projects, including Audi Korea, and 15+ financial institutions/financial-sector organizations (including guarantee and specialized finance institutions). Research is separate.

## Research report
`research/employee-attrition/index.html` is a static portfolio report based on supplied findings, not an executed R Markdown knit. `employee-attrition.Rmd` is a refactored portfolio edition of the supplied R Markdown, not a verbatim copy; it requires both original CSVs, R, R Markdown, Pandoc and ggplot2/caret/class/e1071. It has not been executed. Do not commit raw employee-level data or individual predictions. To publish a full rendered report, place both CSVs beside the Rmd locally and run:

```r
rmarkdown::render('employee-attrition.Rmd', output_file='full-analysis.html')
```

Review the generated report for confidential information before publishing it; replace or link it from the static summary page. No R runtime is required by visitors.

## Agentic AI presentation
`research/agentic-ai-credit-risk/index.html` contains an editorial summary of the supplied September 2026 MSDS 6306 presentation. `presentation.pdf` is the unchanged original, and `cover.png` is its first page. External adoption figures are attributed to the slides; conceptual examples are not production deployments. Verify publication permission before making the repository public.

## Version 3 — professional profile update
Expanded the professional introduction and employer-level responsibilities, added early Bank of Korea experience without an inferred title, and updated English proficiency. Employment dates follow the latest supplied networking profile (EY May 2022–Oct 2023; PwC Sep 2021–Apr 2022; first KPMG Dec 2018–Sep 2021), which differs from the earlier résumé. Confirm these dates before publishing. Degree title and promotion date follow the earlier résumé. Project periods and research files remain unchanged. The 8+ years headline is retained as supplied, not recalculated. Private recruiting information is excluded.
