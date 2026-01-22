# CLAUDE.md - AI Assistant Guide

## Repository Overview

This is a **documentation-only repository** that provides a comprehensive guide on "How to share data with a statistician." Created by Jeff Leek and maintained by the community, this repository serves as an educational resource for researchers, students, and collaborators who need to prepare data for statistical analysis.

**Repository**: datasharing
**Primary File**: README.md
**Type**: Educational documentation
**Language**: Markdown
**License**: Not specified in repository

## Repository Structure

```
datasharing/
├── README.md          # Main guide document
└── .git/             # Git repository metadata
```

### File Details

- **README.md** (12.7 KB): The complete guide covering data sharing best practices, including:
  - Raw data handling
  - Tidy data principles
  - Code book creation
  - Reproducibility requirements
  - Variable coding conventions
  - Collaboration expectations

## Core Content and Principles

### Key Concepts Covered

1. **Raw Data**: Emphasizes preserving unmodified, original data formats
2. **Tidy Data**: Follows Hadley Wickham's principles:
   - Each variable in one column
   - Each observation in one row
   - One table per "kind" of variable
   - Linkable tables via common columns

3. **Code Books**: Documentation of variables, units, summary choices, and study design

4. **Reproducibility**: Complete instruction lists/scripts to transform raw to tidy data

5. **Variable Types**: Continuous, ordinal, categorical, missing (NA), and censored data

### Target Audiences

- Scientific collaborators needing statistical analysis
- Students/postdocs seeking consulting advice
- Junior statistics students collating/cleaning data

## Development Workflow

### Contribution History

The repository has a clean, linear history with community contributions via pull requests:
- PR #9: Typo fix by nikai3d
- PR #8: Content update by rpglover64
- PR #6: Content update by snoldak924
- PR #7: Link fixes by jimktrains
- PR #5: Encoding section added by nickreich
- PR #3: Typos/links fixed by lcolladotor
- PR #1: Terminology corrections by mmparker

### Branching Strategy

- **Main Branch**: `master` (historically used, though modern repos use `main`)
- **Feature Branches**: Use `claude/` prefix (e.g., `claude/add-claude-documentation-mw7eD`)
- **Workflow**: Create feature branch → Make changes → Commit → Push → Create PR

### Git Operations

```bash
# Standard workflow
git checkout -b claude/descriptive-name-xxxxx
git add README.md
git commit -m "Clear, concise description of changes"
git push -u origin claude/descriptive-name-xxxxx
```

## AI Assistant Guidelines

### When Working on This Repository

#### DO:

1. **Preserve Content Integrity**
   - This is an educational resource read by many researchers
   - Maintain accuracy of statistical and data science concepts
   - Verify any changes against best practices in data science

2. **Follow Established Style**
   - Use clear, accessible language (target: non-statisticians)
   - Maintain consistent markdown formatting
   - Keep examples practical and domain-general
   - Use second-person perspective ("you should...")

3. **Maintain Structure**
   - Keep hierarchical heading structure
   - Preserve existing section organization
   - Ensure cross-references and links remain valid

4. **Focus on Clarity**
   - Fix typos and grammatical errors
   - Improve readability without changing meaning
   - Add clarifying examples when helpful
   - Link to authoritative sources

5. **Version Control**
   - Write descriptive commit messages
   - Keep changes atomic and focused
   - Reference issues/PRs when applicable

#### DON'T:

1. **Add Unnecessary Files**
   - Don't create package.json, config files, or build tools
   - Don't add code examples unless they enhance the guide
   - Don't create supplementary documentation without discussion
   - This is intentionally a single-file guide

2. **Change Core Message**
   - Don't alter the fundamental data sharing principles
   - Don't remove important warnings or caveats
   - Don't introduce bias toward specific tools/platforms
   - Keep the guide tool-agnostic (mentions R/Python generically)

3. **Over-engineer**
   - Don't split into multiple files
   - Don't add automation or scripts
   - Don't create complex directory structures
   - Simplicity is a feature, not a bug

4. **Make Unilateral Major Changes**
   - Don't reorganize entire sections without review
   - Don't add substantial new sections without discussion
   - Don't remove contributor attributions

### Common Tasks

#### 1. Fixing Typos or Grammar

```bash
# Read the file
# Use Edit tool to fix specific typos
# Commit with message like: "Fix typo in tidy data section"
```

**Example commit message**: `Fix typo: 'workbook' → 'worksheet' in Excel terminology`

#### 2. Updating Links

- Verify link validity before changing
- Use Internet Archive for dead links when appropriate
- Maintain link text clarity
- Test that markdown link syntax is correct

**Example commit message**: `Update broken link to Hadley Wickham's tidy data paper`

#### 3. Adding Clarifications

- Keep additions concise
- Match existing tone and style
- Provide concrete examples
- Ensure statistical accuracy

**Example commit message**: `Add clarification on handling censored data in code books`

#### 4. Improving Formatting

- Maintain consistent markdown style
- Ensure proper list formatting
- Keep code blocks properly delimited
- Verify rendering compatibility

**Example commit message**: `Improve markdown formatting in variable types section`

### Key Conventions

#### Writing Style

- **Tone**: Instructive, clear, slightly informal but professional
- **Perspective**: Second-person ("you")
- **Voice**: Active voice preferred
- **Audience**: Assume smart but non-technical readers

#### Markdown Conventions

- H2 (`##`) for major sections
- H3 (`###`) for subsections
- Numbered lists for sequential steps
- Bullet lists for non-sequential items
- Inline code backticks for: `variable names`, `file extensions`, `software names`
- Code blocks rare; used only for pseudocode examples

#### Terminology

- "Statistician" (not "data scientist" or "analyst" - keeps original context)
- "Tidy data" (specific term from Hadley Wickham's framework)
- "Code book" (not "data dictionary" - though similar)
- "Raw data" (unprocessed, unmodified original)
- Spell out acronyms on first use

#### Link Style

- Use descriptive link text: `[tidy data set](url)` not `[click here](url)`
- External links preferred for authoritative sources
- Wikipedia acceptable for general concepts
- Link to papers, not paywalled versions when possible

### Reviewing Changes

When reviewing AI-generated changes to this repository, verify:

1. **Accuracy**: Statistical concepts are correct
2. **Clarity**: Language is accessible to target audience
3. **Consistency**: Style matches existing content
4. **Completeness**: All cross-references still work
5. **Attribution**: Contributors section maintained
6. **Scope**: Changes are focused and justified

### Testing Changes

Since this is documentation-only:

1. **Visual Review**: Render markdown to verify formatting
2. **Link Checking**: Verify all URLs are accessible
3. **Readability**: Read aloud to check flow
4. **Examples**: Verify examples are accurate and helpful
5. **Cross-references**: Check internal section links

### Pull Request Guidelines

When creating PRs for this repository:

1. **Title**: Clear, specific (e.g., "Fix typo in code book section")
2. **Description**:
   - What changed
   - Why it changed
   - Reference any issues if applicable
3. **Scope**: Keep focused; one logical change per PR
4. **Review**: Self-review before submitting

## Important Context for AI Assistants

### What This Repository Is

- **Educational resource**: Used by researchers worldwide
- **Living document**: Accepts community improvements
- **Best practices guide**: Authoritative but not prescriptive
- **Bridge document**: Connects data collectors with analysts
- **Simple by design**: Intentionally minimal structure

### What This Repository Is Not

- Not a software project (no code to run)
- Not a template repository (not meant to be forked for use)
- Not a tool/library (documentation only)
- Not domain-specific (applies across scientific fields)
- Not opinionated about tools (mentions R, Python, Excel generically)

### Historical Context

- Created by Jeff Leek (Johns Hopkins Biostatistics)
- Stems from real collaboration pain points
- Community-refined through small, focused contributions
- Widely referenced in data science education
- Emphasis on reproducibility predates current emphasis

### Philosophical Stance

The guide takes a balanced position:
- Acknowledges statisticians should handle messy data
- Recognizes preprocessing can accelerate collaboration
- Emphasizes transparency over perfection
- Values reproducibility and documentation
- Respects both data collectors' and analysts' time

## Red Flags to Watch For

When assisting with this repository, be cautious of:

1. **Scope Creep**: Requests to add code, tools, or multiple files
2. **Tool Bias**: Changes that favor specific software/platforms
3. **Oversimplification**: Removing important nuances or caveats
4. **Jargon Introduction**: Adding statistical terms without explanation
5. **Format Changes**: Proposals to restructure into multiple files
6. **Contradictions**: Changes that conflict with tidy data principles
7. **Link Rot**: New links that may not be stable long-term

## Quick Reference Commands

```bash
# Check repository status
git status

# View recent commits
git log --oneline -10

# Search for content
grep -n "search term" README.md

# Count lines/words
wc -l README.md

# View file in less
less README.md

# Check for common issues
# - Trailing whitespace
grep -n " $" README.md

# - Inconsistent line endings
file README.md
```

## Collaboration Tips

### Working with Users

When a user asks you to modify this repository:

1. **Understand Intent**: Why is this change needed?
2. **Verify Scope**: Is this appropriate for this repository?
3. **Check Accuracy**: Are statistical concepts correct?
4. **Suggest Alternatives**: Sometimes a better approach exists
5. **Preserve Voice**: Maintain the guide's established tone

### Making Recommendations

- Suggest specific improvements with examples
- Explain the reasoning behind suggestions
- Acknowledge trade-offs in different approaches
- Defer to user on subjective style choices
- Research unclear statistical concepts before advising

## Summary

This repository serves as a crucial educational resource for the data science community. As an AI assistant, your role is to:

- **Preserve** the integrity and accuracy of the content
- **Enhance** clarity and accessibility where possible
- **Maintain** the simple, focused structure
- **Respect** the established style and conventions
- **Support** the community-driven improvement process

Remember: This guide has helped countless researchers improve their data sharing practices. Treat each change with the care it deserves, knowing your modifications may be read by thousands of people seeking to do better science.

---

**Last Updated**: 2026-01-22
**Repository**: https://github.com/daveaakhus/datasharing
**Current Branch**: claude/add-claude-documentation-mw7eD
