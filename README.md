## LaTeX Resume Template

Quick-start template for a clean, ATS-friendly one-page resume.

### Files
- `resume.tex`: Main LaTeX source. Edit your name, contact, and sections.
- `Makefile`: Build helper. Uses `latexmk` if present, else `pdflatex`.
- `.gitignore`: Ignores common LaTeX artifacts and the PDF.

### Build
- With make:
```bash
make
```
- Directly with `pdflatex`:
```bash
pdflatex -interaction=nonstopmode -halt-on-error resume.tex
pdflatex -interaction=nonstopmode -halt-on-error resume.tex
```

The output `resume.pdf` will be created in the same directory.

### Tips
- Keep to one page; trim bullets before reducing font size.
- Use measurable impact (numbers, percentages, time/cost saved).
- Mirror keywords from the job description in your Skills and Experience.
