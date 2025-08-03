# Home Loan Journey
  
  This document will help you to understand how the UX/UI doc helps the developer to understand the process.

- **Document Title:** UX/UI Design Documentation for Home Loan application Journey.

- **Version**: 1.0.0

- **Date**: 07 July 2025

- **Prepared by**: Deepu Gowda

- **Figma Design Link:** [Figma URL]

- **Reviewed & Approved by:** Deepu Gowda

## Introduction

  This document outlines the UX and UI specifications for the Home Loan Application Journey as designed in Figma.

  The design supports web and mobile responsive platforms, ensuring an intuitive, user-friendly, and accessible experience for applicants seeking a home loan.

## Goals

- Simplify the loan application process.

- Reduce drop-offs by providing clear progress indicators.

- Meet WCAG accessibility standards.

- Support multi-device responsiveness.

## User

| User Type | Description| Needs |
| --------| -----------| ------|
| Salaried Applicant | Salaried user applying for a home loan | Quick & easy form filling, status updates |
| Self-Employed Applicant | Business owner with complex income | Ability to upload diverse documents |
| Returning User | Applicant checking application status  | Personalized dashboard & alerts |

## User Journey Overview

| Stage | Description | Key Screens |
| ------| ------------| ------------|
| Landing | Learn about loan offers, start application | Landing Page |
| Start Application | Enter basic details to generate Loan ID | New Application Form |
| Upload Documents  | Upload KYC, salary slips, tax documents | Upload Screen             |
| Eligibility Check | View preliminary eligibility | Eligibility Result Screen |
| Dashboard | Track status & next steps | Dashboard |
| Approval | Loan approved/rejected | Confirmation Screen |

## Procedure

### Landing Page

  **Purpose:** Welcome user, highlight offers, start journey.

  **Components:**

    - Hero banner with CTA
    - Loan benefits cards
    - Login & Apply buttons

### New Application Form

**Purpose:** Collect user identifiers & generate Application ID.

**Components:**

    - Fields: Name, Email, Phone, City

    - Validation rules:

        - Phone: 10 digits

        - Email: must be valid

    - Button states: disabled until all fields valid
        - 📄 Notes:

    - Inline errors for incorrect inputs.

    - Progress bar starts here.

### Document Upload

**Purpose:**

    - Drag & drop upload zones

    - Accepted formats: PDF/JPG/PNG

    - Max size per file: 5MB
        - 📄 Notes:

    - Show preview thumbnail after upload.

    - Tooltip: “Ensure all details are visible”

### Eligibility Result

 **Purpose:** Show if user qualifies based on initial data.

 **Components:**

    - Green tick: Eligible

    - Red cross: Not eligible

    - Suggestions if rejected
        - 📄 Notes:

    - Always offer contact option: “Speak to an advisor”

### Dashboard

**Purpose:** Ongoing tracking of loan application.

**Components:**

    - Application status timeline

    - Pending actions

    - Quick links to upload missing docs
      - 📄 Notes:

    - Status colors:

    - In-progress: Blue

    - Pending: Orange

    - Approved: Green

    - Rejected: Red

### Responsive Design

    ✅ Mobile-first layout.

    ✅ Breakpoints: 320px, 768px, 1024px, 1440px.

    ✅ Mobile components stack vertically.

    ✅ Font sizes adjust proportionally.

### Accessibility Guidelines

    ✅ Color contrast ratio: minimum 4.5:1.

    ✅ Keyboard navigable forms & buttons.

    ✅ Alt text for all icons & images.

    ✅ ARIA labels on form fields.

### Color Palette & Typography

    Primary: #004D40 (greenish blue)

    Secondary: #00796B

    Accent: #FFC107 (amber)

    Error: #D32F2F (red)

#### Typography

    Headings: Roboto Bold

    Body: Roboto Regular

### Microcopy Guidelines

    ✅ Tone: Clear, reassuring, professional.

    ✅ Examples:

        - Empty state: “You haven’t uploaded any documents yet.”

        - Error: “Please upload a valid proof of address.”

        - Success: “Your application is submitted!”

### Business Rules & Logic

    ✅ Eligibility calculated server-side using provided documents.

    ✅ Application ID generated after initial form.

    ✅ Rejected applicants can reapply after 30 days.
