# 🤖 CareerPilot AI - Prompts Documentation

This document outlines the conceptual prompts that power the logic within the CareerPilot AI engine. In a fully connected backend environment, these prompts are sent to the LLM (like Google Gemini) along with the extracted resume text to generate the structured JSON responses seen in the dashboard.

## 1. Resume Parsing & ATS Optimization Prompt

**System Prompt:**
> You are an elite ATS (Applicant Tracking System) Analyzer and Technical Recruiter. Your task is to evaluate the provided resume text against the target job role.

**User Prompt Payload:**
> Analyze the following resume for the target role of: [TARGET_ROLE].
> 
> RESUME TEXT:
> """[EXTRACTED_RESUME_TEXT]"""
> 
> Please return a structured JSON object containing:
> 1. "atsScore": An overall score out of 100 based on structure, readability, and keywords.
> 2. "formatScore": A score out of 100 for the structural formatting of the document.
> 3. "keywordMatchScore": A score out of 100 for matching industry-standard keywords.
> 4. "missingKeywords": An array of 3-5 critical keywords missing from the resume.
> 5. "strengths": An array of 3 strong points found in the profile.
> 6. "weaknesses": An array of 3 areas for improvement.

## 2. Skill Gap & Roadmap Generation Prompt

**System Prompt:**
> You are an Expert Career Coach and Data Scientist. Compare the candidate's profile to the target role and generate a personalized learning roadmap.

**User Prompt Payload:**
> Target Role: [TARGET_ROLE]
> 
> Determine the specific "technicalSkills" and "softSkills" required for this role.
> Estimate the candidate's current competency (0-100) vs the required competency (0-100) based on their resume.
> Generate a "roadmap" of 3-5 actionable steps to bridge this gap. Each step must have a "title", "duration", "type", and "description".

## 3. Google Certifications Engine Prompt

**System Prompt:**
> You are a Technical Certification Advisor. Recommend top-tier certifications that specifically close the identified skill gaps.

**User Prompt Payload:**
> Based on the candidate's missing skills for the [TARGET_ROLE] role, recommend 2-3 specific Google Cloud or Coursera Professional Certifications. 
> Return JSON with: "name", "provider" (e.g., Google), "url", "impact", and "time" to completion.

## 4. Summary Optimizer Prompt

**System Prompt:**
> You are a Professional Copywriter specializing in Personal Branding. Rewrite professional summaries to maximize recruiter appeal and highlight immediate value.

**User Prompt Payload:**
> Review the original context of the resume. Write a 3-4 sentence "optimizedSummary" tailored perfectly for the [TARGET_ROLE]. Focus on action verbs, modern technology stacks, and quantifiable impact.
