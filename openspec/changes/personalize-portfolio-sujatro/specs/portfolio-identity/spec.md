# Spec Delta

## Purpose

Defines who the portfolio presents and where that identity comes from, so the site always shows Sujatro Chakraborty's real, resume-consistent details and never template placeholders.

## ADDED Requirements

### Requirement: Single identity source
All identity text shown anywhere on the site (header, hero, about, footer, terminal, contact, page metadata) SHALL be read from one profile configuration, so changing a field there changes it everywhere.

#### Scenario: Name change propagates
- **WHEN** the display name in the profile configuration is edited and the site is rebuilt
- **THEN** the header, footer, terminal `whoami` output and contact page all show the new name

### Requirement: No template placeholders remain
The built site SHALL NOT contain the template persona or its fake details, including "Alex", "ALEX/ML", "alex-ml", "example.dev", "State University of Technology" or the fake SSH fingerprint.

#### Scenario: Placeholder search
- **WHEN** the source and the production build are searched case-insensitively for "alex" and "example.dev"
- **THEN** no visitor-facing match is found

### Requirement: Hero wordmark
The header logo and the hero pixel canvas SHALL show the wordmark "SUJATRO". Clicking the hero canvas SHALL cycle through SUJATRO and at least two other states that describe his work, each with a caption, and return to SUJATRO.

#### Scenario: Hero cycle
- **WHEN** a visitor clicks the hero canvas repeatedly
- **THEN** the canvas steps through each configured state in order and wraps back to SUJATRO

#### Scenario: Mobile layout
- **WHEN** the hero is shown on a viewport narrower than 768px
- **THEN** each state uses its mobile line split and no glyph is clipped

### Requirement: Resume-consistent profile facts
Education SHALL read "BS in Data Science and Applications, IIT Madras, 2024 – present". The site SHALL NOT show a CGPA or a phone number. The teaching-assistant role (System Commands, Sep 2026 – present) SHALL appear in the about or contact profile.

#### Scenario: Education block
- **WHEN** a visitor opens the contact/profile view
- **THEN** it shows IIT Madras and the BS degree, the TA role, and no CGPA or phone number

### Requirement: Public links
The site SHALL link to GitHub (github.com/Better-Than-You), LinkedIn (linkedin.com/in/sujatro-chakraborty-b389b8337) and Kaggle (kaggle.com/sujatrochakraborty), each opening in a new tab with `rel="noopener"`.

#### Scenario: Footer links
- **WHEN** a visitor clicks the LinkedIn link in the footer
- **THEN** his LinkedIn profile opens in a new tab

### Requirement: Page metadata
The document title, meta description and Open Graph tags SHALL name Sujatro Chakraborty and describe an AI/ML, data science and Linux systems portfolio.

#### Scenario: Shared link preview
- **WHEN** the page's Open Graph title is read
- **THEN** it contains "Sujatro" and not "ALEX"

### Requirement: No achievements or open-source claims
The site SHALL NOT show academic ranks, medals, competition awards, scholarships or open-source contribution claims.

#### Scenario: Achievement search
- **WHEN** the source and the production build are searched case-insensitively for "class rank", "rank 1", "rank 5", "sherlock", "scholarship", "medal", "atlas" and "wormhole"
- **THEN** no visitor-facing match is found
