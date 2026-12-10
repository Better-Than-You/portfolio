# Spec Delta

## Purpose

Defines how a visitor reaches Sujatro from the site: a form that hands off to their own mail app, copyable contact details and public profile links, with no backend and no fake sends.

## ADDED Requirements

### Requirement: Form opens the visitor's mail app
On valid submit the contact form SHALL open a `mailto:` link to sujatrochakraborty99@gmail.com with the subject and body filled from the form, URL-encoded. It SHALL NOT claim the message was sent.

#### Scenario: Valid submit
- **WHEN** a visitor fills name, email and message and submits
- **THEN** the browser opens a mailto link with those values and the page says the draft was opened in their mail app

#### Scenario: Special characters
- **WHEN** the message contains `&`, `?`, `#` or line breaks
- **THEN** the mail draft shows the full message unchanged

### Requirement: Validation kept
Name, a valid email and a non-empty message SHALL be required, with inline accessible errors as in the template.

#### Scenario: Missing email
- **WHEN** a visitor submits without an email
- **THEN** the email field shows an error and no mailto link opens

### Requirement: Copy buttons
Copy buttons SHALL copy his email and GitHub URL to the clipboard and confirm with a toast.

#### Scenario: Copy email
- **WHEN** a visitor clicks copy next to the email
- **THEN** sujatrochakraborty99@gmail.com is on the clipboard and a toast confirms it
