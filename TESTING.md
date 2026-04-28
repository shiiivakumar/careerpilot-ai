# 🧪 CareerPilot AI - Testing & QA Guide

This document outlines the testing procedures and validation strategies implemented in CareerPilot AI to ensure a flawless, robust, and secure user experience.

## 1. Document Upload & Parsing Verification

### 1.1 Supported File Types
- **Test:** Drag and drop `.pdf`, `.docx`, `.doc`, and `.txt` files into the upload zone.
- **Expected Result:** The application should successfully accept the file, display the file icon, name, and size. It should then parse the text client-side, showing a progress bar from 0% to 100%, and finally state "Extracted".

### 1.2 Unsupported File Types
- **Test:** Attempt to upload a `.png`, `.jpg`, or `.csv` file.
- **Expected Result:** The UI should immediately reject the file, turning the drop zone red, and displaying the specific error message: "Unsupported file format. Please upload PDF, DOCX, or TXT."

### 1.3 File Size Limits
- **Test:** Attempt to upload a file larger than 5MB.
- **Expected Result:** The application should reject the file to protect client-side performance, displaying: "File is too large. Maximum size is 5MB."

## 2. Dashboard Rendering & Data Integrity

### 2.1 Missing Data Handing
- **Test:** Click the "Generate Full Career Plan" button without uploading a document AND without entering a Target Role.
- **Expected Result:** The button should remain disabled. The application should not proceed or crash.

### 2.2 Progress Bar Accuracy
- **Test:** Analyze the ATS Score, Job Match Score, and Skill Gap Score cards.
- **Expected Result:** Ensure the colored width of the progress bar exactly matches the percentage text above it. Ensure the color logically maps to the score (e.g., >80% is Green/Success, <60% is Red/Danger).

## 3. UI / UX Responsiveness

### 3.1 Mobile View (Viewport < 768px)
- **Test:** Resize the browser window to mobile width.
- **Expected Result:** Grid layouts (like the 3-column metrics row) should gracefully collapse into a single column. The dashboard header should adjust padding appropriately.

### 3.2 Loading States
- **Test:** Initiate an analysis.
- **Expected Result:** The button should transform into a loading state with a spinning indicator and text "Running Deep AI Analysis...", providing immediate feedback that the AI engine is processing.

## 4. Google Integrations Testing

### 4.1 Google Calendar Add
- **Test:** Click "Add to Google Calendar" on a roadmap step.
- **Expected Result:** A new tab should open to `calendar.google.com` with the event title and description perfectly pre-filled, ready for the user to save.

### 4.2 Google Docs Export
- **Test:** Click "Export to Google Docs" in the dashboard header.
- **Expected Result:** The simulated export flow should trigger, proving the architectural readiness for the Google Docs API implementation.
