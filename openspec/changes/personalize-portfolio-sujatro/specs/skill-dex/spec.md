# Spec Delta

## Purpose

Defines the Pokédex-style skill index: which of Sujatro's real skills it lists, how each maps to a Pokémon entry, and how entries connect to his projects and the rest of the Pokémon features.

## ADDED Requirements

### Requirement: Real skills only
The Skill Dex SHALL have 12 entries, each naming a skill or tool cluster that appears in his resume skills or in at least one listed project. No skill he has not used SHALL appear (for example Proxmox, Nix, nftables, eBPF, Polars).

#### Scenario: Dex review
- **WHEN** each entry's skill name is checked against the resume skills and project stacks
- **THEN** every entry matches at least one of them

### Requirement: Entries link to real projects
Each entry's related projects SHALL refer only to project ids in the archive, and each entry SHALL have at least one related project unless it is a general skill (for example Linux shell, taught as a TA).

#### Scenario: Related projects resolve
- **WHEN** a visitor opens a Skill Dex entry's detail panel
- **THEN** every related project link opens an existing project page

### Requirement: Pokémon features kept
The partner Pokémon, terminal `scan`/`catch`/`pokedex`/`inspect`/`party`/`partner` commands, Caught Only filter, type filter and the four hidden grid Easter eggs SHALL keep working with the remapped entries.

#### Scenario: Catch updates the Dex
- **WHEN** a visitor catches a Pokémon in the terminal
- **THEN** that entry shows as caught on `#/pokedex` and in the home Dex matrix without a reload

### Requirement: Progress storage namespaced to Sujatro
Visitor progress (caught entries, partner, eggs, history, motion preference) SHALL be stored under a key that does not name the template persona.

#### Scenario: Fresh visit
- **WHEN** a visitor who used the template version loads the new site
- **THEN** progress starts fresh and no error appears
