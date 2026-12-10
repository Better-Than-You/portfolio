# Spec Delta

## Purpose

Defines what the interactive Linux and Pokémon shell tells visitors about Sujatro, so its identity commands reflect his real setup and projects rather than the template's.

## ADDED Requirements

### Requirement: Shell identity
The prompt SHALL read `sujatro@<host>:~$`, where the host comes from the profile configuration. The welcome banner SHALL name the SUJATRO shell.

#### Scenario: Prompt
- **WHEN** a visitor opens `#/terminal`
- **THEN** the prompt starts with `sujatro@`

### Requirement: whoami and neofetch
`whoami` SHALL print his name, role headline, IIT Madras degree and availability. `neofetch` SHALL print his real workstation (CachyOS/Arch Linux, Hyprland, fish shell) and core stack, with no invented hardware.

#### Scenario: neofetch
- **WHEN** a visitor runs `neofetch`
- **THEN** the output lists CachyOS and Hyprland and does not mention Proxmox, Nix or CUDA homelab

### Requirement: Content commands use real data
`projects`, `skills`, `ls` and `cat README.md` SHALL list the real projects and Skill Dex entries from the shared data, and `cat README.md` SHALL summarise him in two to four lines.

#### Scenario: projects command
- **WHEN** a visitor runs `projects`
- **THEN** the six archive projects are printed by name

### Requirement: Contact commands
A new `contact` command, listed in `help` and tab completion, SHALL print his email, GitHub, LinkedIn and Kaggle. No SSH fingerprint SHALL be shown anywhere in the shell.

#### Scenario: contact
- **WHEN** a visitor runs `contact`
- **THEN** the output contains sujatrochakraborty99@gmail.com and github.com/Better-Than-You
