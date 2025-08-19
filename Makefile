# LaTeX Resume Makefile

# Variables
MAIN = resume
TEX = $(MAIN).tex
PDF = $(MAIN).pdf

# Default target
all: $(PDF)

# Build PDF from LaTeX source
$(PDF): $(TEX)
	@echo "Compiling LaTeX resume..."
	pdflatex $(TEX)
	@echo "Cleaning up auxiliary files..."
	$(MAKE) clean-aux
	@echo "Resume compiled successfully: $(PDF)"

# Clean auxiliary files (keep PDF)
clean-aux:
	@echo "Cleaning auxiliary files..."
	rm -f *.aux *.log *.out *.fdb_latexmk *.fls *.synctex.gz

# Clean all generated files including PDF
clean:
	@echo "Cleaning all generated files..."
	rm -f *.aux *.log *.out *.fdb_latexmk *.fls *.synctex.gz $(PDF)

# Force rebuild
rebuild: clean all

# View PDF (Linux)
view: $(PDF)
	@if command -v xdg-open > /dev/null 2>&1; then \
		xdg-open $(PDF); \
	elif command -v evince > /dev/null 2>&1; then \
		evince $(PDF); \
	elif command -v okular > /dev/null 2>&1; then \
		okular $(PDF); \
	else \
		echo "No PDF viewer found. Please install evince, okular, or another PDF viewer."; \
	fi

# Check if required packages are installed
check-deps:
	@echo "Checking LaTeX installation..."
	@if command -v pdflatex > /dev/null 2>&1; then \
		echo "✓ pdflatex found"; \
	else \
		echo "✗ pdflatex not found. Please install texlive-latex-base or texlive-full"; \
		exit 1; \
	fi
	@echo "✓ All dependencies satisfied"

# Help target
help:
	@echo "Available targets:"
	@echo "  all        - Compile the resume (default)"
	@echo "  clean      - Remove all generated files"
	@echo "  clean-aux  - Remove auxiliary files only"
	@echo "  rebuild    - Clean and rebuild"
	@echo "  view       - Open PDF in default viewer"
	@echo "  check-deps - Check if required packages are installed"
	@echo "  help       - Show this help message"

# Declare phony targets
.PHONY: all clean clean-aux rebuild view check-deps help