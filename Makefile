# Build resume.pdf using latexmk if available, otherwise pdflatex

PDF=resume.pdf
TEX=resume.tex

all: $(PDF)

$(PDF): $(TEX)
	@set -e; \
	if command -v latexmk >/dev/null 2>&1; then \
	  latexmk -pdf -quiet $(TEX); \
	else \
	  pdflatex -interaction=nonstopmode -halt-on-error $(TEX) >/dev/null; \
	  pdflatex -interaction=nonstopmode -halt-on-error $(TEX) >/dev/null; \
	fi

clean:
	@rm -f *.aux *.bbl *.blg *.brf *.fls *.fdb_latexmk *.log *.out *.synctex* *.toc
	@rm -f $(PDF)

.PHONY: all clean