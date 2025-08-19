# LaTeX Resume Template

A professional, ATS-friendly LaTeX resume template designed for job applications. This template features a clean, modern design that's easily customizable and optimized for both human readers and Applicant Tracking Systems (ATS).

## Features

- **ATS-Friendly**: Machine-readable format that passes through applicant tracking systems
- **Modern Design**: Clean, professional layout with proper spacing and typography
- **Customizable**: Easy to modify sections, colors, and formatting
- **Font Awesome Icons**: Professional icons for contact information and social links
- **Multiple Sections**: Comprehensive template including all standard resume sections
- **Easy Compilation**: Simple Makefile for quick PDF generation

## Prerequisites

You need a LaTeX distribution installed on your system:

### Ubuntu/Debian
```bash
sudo apt-get update
sudo apt-get install texlive-latex-base texlive-fonts-recommended texlive-latex-extra
```

### CentOS/RHEL/Fedora
```bash
# Fedora
sudo dnf install texlive-scheme-basic texlive-collection-fontsrecommended texlive-collection-latexextra

# CentOS/RHEL
sudo yum install texlive-scheme-basic texlive-collection-fontsrecommended texlive-collection-latexextra
```

### macOS
```bash
# Using MacTeX (recommended)
brew install --cask mactex

# Or using BasicTeX (smaller)
brew install --cask basictex
```

### Windows
Download and install MiKTeX or TeX Live from their official websites.

## Quick Start

1. **Clone or download** this template
2. **Check dependencies**:
   ```bash
   make check-deps
   ```
3. **Edit the resume**:
   - Open `resume.tex` in your favorite text editor
   - Replace placeholder information with your details
4. **Compile the PDF**:
   ```bash
   make
   ```
5. **View the result**:
   ```bash
   make view
   ```

## Customization Guide

### Personal Information
Replace the following placeholders in the header section:
- `Your Name` - Your full name
- `123-456-7890` - Your phone number
- `your.email@example.com` - Your email address
- `linkedin.com/in/yourusername` - Your LinkedIn profile
- `github.com/yourusername` - Your GitHub profile
- `yourwebsite.com` - Your personal website

### Sections

The template includes these sections:
- **Professional Summary** - Brief overview of your experience
- **Experience** - Work history with achievements
- **Projects** - Personal or professional projects
- **Education** - Academic background
- **Technical Skills** - Programming languages, frameworks, tools
- **Certifications** - Professional certifications
- **Achievements** - Awards and recognitions

### Adding/Removing Sections

To add a new section:
```latex
\section{New Section Name}
  \resumeSubHeadingListStart
    \resumeSubheading
      {Item Title}{Date}
      {Subtitle}{Location}
      \resumeItemListStart
        \resumeItem{Description of achievement or responsibility}
      \resumeItemListEnd
  \resumeSubHeadingListEnd
```

To remove a section, simply delete or comment out the entire section block.

### Customizing Colors

To change the section title color, modify this line:
```latex
}{}{0em}{}[\color{black}\titlerule \vspace{-5pt}]
```

Replace `black` with any color from the `dvipsnames` color package (e.g., `NavyBlue`, `DarkGreen`, etc.).

### Font Options

The template includes several font options (commented out by default):

**Sans-serif fonts:**
```latex
\usepackage[sfdefault]{FiraSans}
\usepackage[sfdefault]{roboto}
\usepackage[sfdefault]{noto-sans}
\usepackage[default]{sourcesanspro}
```

**Serif fonts:**
```latex
\usepackage{CormorantGaramond}
\usepackage{charter}
```

Uncomment your preferred font and comment out or remove others.

## Makefile Commands

- `make` or `make all` - Compile the resume
- `make clean` - Remove all generated files including PDF
- `make clean-aux` - Remove only auxiliary files (keep PDF)
- `make rebuild` - Clean and rebuild from scratch
- `make view` - Open PDF in default viewer
- `make check-deps` - Check if LaTeX is properly installed
- `make help` - Show all available commands

## Tips for Success

### ATS Optimization
- Use standard section headings (Experience, Education, Skills)
- Avoid graphics, tables, or complex formatting in critical sections
- Use simple bullet points for lists
- Include relevant keywords from job descriptions

### Content Best Practices
- Use action verbs (Led, Developed, Implemented, Achieved)
- Quantify achievements with numbers and percentages
- Keep bullet points concise (1-2 lines maximum)
- Tailor content for each job application
- Proofread carefully for grammar and spelling errors

### Formatting Guidelines
- Keep resume to 1-2 pages maximum
- Use consistent formatting throughout
- Ensure adequate white space for readability
- Use a professional email address
- Include only relevant information

## Troubleshooting

### Common Issues

**"Command not found: pdflatex"**
- Install a LaTeX distribution (see Prerequisites section)

**Missing packages error**
- Install the full LaTeX distribution: `texlive-full` (Ubuntu) or equivalent

**PDF not generating**
- Check for syntax errors in the .tex file
- Run `pdflatex resume.tex` manually to see detailed error messages

**Font issues**
- Make sure you have the required font packages installed
- Try using the default font by commenting out custom font imports

## File Structure

```
resume-template/
├── resume.tex          # Main LaTeX resume file
├── Makefile           # Build automation
└── README.md          # This file
```

## Contributing

Feel free to fork this template and customize it for your needs. If you have improvements or bug fixes, contributions are welcome!

## License

This template is provided as-is for personal and professional use. Feel free to modify and distribute as needed.

---

**Good luck with your job applications!** 🚀