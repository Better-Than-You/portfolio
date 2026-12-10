# Spec Delta

## Purpose

Defines the project archive: which of Sujatro's real projects are shown, how they are grouped and filtered, and the rule that every number on a project page can be traced to his resume or repository.

## ADDED Requirements

### Requirement: Real project list
The archive SHALL list exactly these projects: Dex, Live News RAG, Smart MCQ Solver, Recovr, Battle Policy Competition, and TrekBase. No invented project and no open-source contribution entry (Atlas, Wormhole) SHALL appear.

#### Scenario: Archive count
- **WHEN** a visitor opens `#/projects` with no filters
- **THEN** six projects are listed and the result count reads 6

### Requirement: Sourced metrics only
Every metric and quantitative highlight SHALL match a figure in the resume blocks or the project's repository. Figures marked unverified in the resume (Smart MCQ MAP@3, Live News RAG latency and test count beyond "350+") SHALL be left off until confirmed.

#### Scenario: Live News RAG metrics
- **WHEN** a visitor opens the Live News RAG detail page
- **THEN** it shows Hit@1 0.883 → 0.957 on 94 questions and 350+ tests, and no latency figure

#### Scenario: Smart MCQ metrics
- **WHEN** a visitor opens the Smart MCQ Solver detail page
- **THEN** no MAP@3 score is shown

### Requirement: Real links
Each project SHALL link to its real GitHub repository. Projects with a live demo (Live News RAG, Smart MCQ Solver) SHALL also link to it. Dex SHALL link to its `showcase` branch.

#### Scenario: Dex repository link
- **WHEN** a visitor clicks the repository link on the Dex project
- **THEN** github.com/Better-Than-You/dex/tree/showcase opens in a new tab

### Requirement: Four domains
Projects SHALL be grouped into four domains: AI & LLM Systems, Data Science & Evaluation, Linux & C++ Systems, Full-Stack & Automation. Each domain SHALL keep its colour, Pokémon type and weave pattern from the design, and each SHALL contain at least one project.

#### Scenario: Domain filter
- **WHEN** a visitor selects the "Linux & C++ Systems" domain filter
- **THEN** only projects in that domain are listed and none of the four domains returns zero results

### Requirement: Stack filter reflects real stacks
The stack filter options SHALL be derived from the stacks of the listed projects, so every option matches at least one project.

#### Scenario: Stack option
- **WHEN** a visitor selects the "C++" stack filter
- **THEN** only Dex is listed

### Requirement: Existing archive behaviour kept
Keyword search, combined filters, the empty state with reset, and the per-project detail route `#/projects/:id` SHALL keep working as in the template.

#### Scenario: Empty search
- **WHEN** a visitor searches for a word no project contains
- **THEN** the empty state appears and "Reset filters" restores all six projects
