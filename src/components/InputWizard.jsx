import { useState, useRef } from 'react';
import { Upload, FileText, Briefcase, ArrowRight, Loader2, File as FileIcon, X, CheckCircle, AlertCircle } from 'lucide-react';
import * as pdfjsLib from 'pdfjs-dist';
import mammoth from 'mammoth';

// Set up PDF.js worker correctly for Vite
pdfjsLib.GlobalWorkerOptions.workerSrc = new URL(
  'pdfjs-dist/build/pdf.worker.mjs',
  import.meta.url
).toString();

const MAX_FILE_SIZE = 5 * 1024 * 1024; // 5MB

export default function InputWizard({ onComplete }) {
  const [file, setFile] = useState(null);
  const [resumeText, setResumeText] = useState('');
  const [selectedRole, setSelectedRole] = useState('');
  const [customRole, setCustomRole] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [error, setError] = useState('');
  const [progress, setProgress] = useState(0);
  const inputRef = useRef(null);

  const targetRole = selectedRole === 'Other' ? customRole : selectedRole;

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const validateAndProcessFile = async (selectedFile) => {
    setError('');
    setProgress(0);
    if (!selectedFile) return;

    if (selectedFile.size > MAX_FILE_SIZE) {
      setError("File is too large. Maximum size is 5MB.");
      return;
    }

    const validTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'application/msword', 'text/plain'];
    const validExtensions = ['pdf', 'docx', 'doc', 'txt'];
    const extension = selectedFile.name.split('.').pop().toLowerCase();

    if (!validTypes.includes(selectedFile.type) && !validExtensions.includes(extension)) {
      setError("Unsupported file format. Please upload PDF, DOCX, or TXT.");
      return;
    }

    setFile(selectedFile);
    setProgress(20);

    try {
      let extractedText = '';
      if (extension === 'pdf' || selectedFile.type === 'application/pdf') {
        extractedText = await extractTextFromPDF(selectedFile);
      } else if (extension === 'docx' || extension === 'doc' || selectedFile.type.includes('wordprocessingml')) {
        extractedText = await extractTextFromDOCX(selectedFile);
      } else if (extension === 'txt' || selectedFile.type === 'text/plain') {
        extractedText = await extractTextFromTXT(selectedFile);
      }
      
      setProgress(100);
      setResumeText(extractedText);
    } catch (err) {
      console.error("Extraction error:", err);
      setError("Failed to extract text from the file. Please try another file or paste text manually.");
      setFile(null);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndProcessFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    e.preventDefault();
    if (e.target.files && e.target.files[0]) {
      validateAndProcessFile(e.target.files[0]);
    }
  };

  const extractTextFromTXT = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => resolve(e.target.result);
      reader.onerror = (e) => reject(e);
      reader.readAsText(file);
    });
  };

  const extractTextFromPDF = async (file) => {
    const arrayBuffer = await file.arrayBuffer();
    const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
    let text = "";
    for (let i = 1; i <= pdf.numPages; i++) {
      setProgress(20 + Math.floor((i / pdf.numPages) * 50));
      const page = await pdf.getPage(i);
      const content = await page.getTextContent();
      text += content.items.map(item => item.str).join(" ") + "\n";
    }
    return text;
  };

  const extractTextFromDOCX = async (file) => {
    const arrayBuffer = await file.arrayBuffer();
    setProgress(50);
    const result = await mammoth.extractRawText({ arrayBuffer });
    return result.value;
  };

  const handleRemoveFile = () => {
    setFile(null);
    setResumeText('');
    setProgress(0);
    setError('');
    if (inputRef.current) inputRef.current.value = '';
  };

  const handleAnalyze = async () => {
    if (!resumeText) {
      setError("Please provide your resume text or upload a valid document.");
      return;
    }
    if (!targetRole) {
      setError("Please select or enter a target career role.");
      return;
    }
    
    setIsAnalyzing(true);
    setError('');
    await new Promise(resolve => setTimeout(resolve, 3000)); // Simulate Deep Analysis
    
    // Expanded Mock Data for Hackathon Scope
    const mockData = {
      targetRole,
      atsScore: Math.floor(Math.random() * 20) + 70, // 70-90
      jobMatchScore: Math.floor(Math.random() * 25) + 65,
      skillGapScore: Math.floor(Math.random() * 30) + 50,
      formatScore: Math.floor(Math.random() * 20) + 80,
      keywordMatchScore: Math.floor(Math.random() * 25) + 60,
      
      industryAlignment: "High Alignment",
      missingKeywords: ["Agile", "Kubernetes", "Data Visualization", "Cross-functional Leadership"],
      
      strengths: [
        "Strong fundamental knowledge in target domain",
        "Clear progression in past roles",
        "Action-oriented bullet points"
      ],
      weaknesses: [
        "Missing industry-standard tooling keywords",
        "Lack of quantified business impact (ROI, metrics)",
        "Summary does not clearly state intent for " + targetRole
      ],
      
      // Detailed Skill Gaps
      technicalSkills: [
        { skill: "Cloud Architecture", current: 40, required: 90 },
        { skill: "CI/CD Pipelines", current: 20, required: 80 },
        { skill: "Advanced Analytics", current: 50, required: 85 }
      ],
      softSkills: [
        { skill: "Stakeholder Management", current: 60, required: 90 },
        { skill: "Strategic Planning", current: 40, required: 85 }
      ],
      
      // Google Certifications Engine
      certifications: [
        {
          name: "Google Cloud Professional Cloud Architect",
          provider: "Google",
          url: "https://cloud.google.com/learn/certification/cloud-architect",
          impact: "High",
          time: "3-6 months"
        },
        {
          name: "Google Data Analytics Professional Certificate",
          provider: "Coursera",
          url: "https://www.coursera.org/professional-certificates/google-data-analytics",
          impact: "Medium",
          time: "1-3 months"
        }
      ],

      // AI Summary Optimizer
      originalSummary: resumeText.substring(0, 150) + "...",
      optimizedSummary: `Results-driven ${targetRole} with a proven track record of optimizing processes and delivering scalable solutions. Adept at leveraging modern technologies and cross-functional collaboration to drive business value. Ready to leverage analytical skills and leadership capabilities to make an immediate impact.`,

      roadmap: [
        {
          title: "Complete Google Cloud Certification",
          duration: "3 Months",
          type: "Certification",
          description: "Earn the Google Cloud Professional Certification to validate technical expertise."
        },
        {
          title: "Build Scalable Portfolio Project",
          duration: "1 Month",
          type: "Experience",
          description: "Deploy a full-stack application on Google Cloud Run utilizing Cloud SQL."
        },
        {
          title: "Optimize LinkedIn Profile",
          duration: "1 Week",
          type: "Personal Branding",
          description: "Update headline and summary to align with the optimized AI suggestions."
        }
      ],
      interviewQuestions: [
        "Tell me about a time you had to pivot a strategy due to changing requirements.",
        `What specific skills do you bring to a ${targetRole} position?`,
        "Describe a challenging technical problem you solved and the impact it had.",
        "How do you prioritize tasks when managing multiple deadlines?"
      ]
    };

    setIsAnalyzing(false);
    onComplete(mockData);
  };

  return (
    <div className="card" style={{ maxWidth: '800px', margin: '0 auto', marginTop: '2rem' }}>
      <div className="card-header" style={{ marginBottom: '1.5rem' }}>
        <div style={{ backgroundColor: 'rgba(79, 70, 229, 0.1)', padding: '0.75rem', borderRadius: '50%' }}>
          <Upload color="var(--primary)" size={24} />
        </div>
        <div>
          <h2 className="card-title" style={{ fontSize: '1.5rem', margin: 0 }}>CareerPilot Input</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '0.25rem' }}>
            Upload your resume and define your target role for a comprehensive AI analysis.
          </p>
        </div>
      </div>

      <div className="input-group" style={{ marginBottom: '2rem' }}>
        <label className="input-label flex items-center gap-2" style={{ fontSize: '1rem', marginBottom: '0.5rem', color: 'var(--text-main)' }}>
          <FileText size={18} /> Upload Resume Document
        </label>
        
        {!file ? (
          <div 
            className={`upload-zone ${dragActive ? 'upload-zone-active' : ''} ${error ? 'upload-zone-error' : ''}`}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            onClick={() => inputRef.current.click()}
          >
            <input 
              ref={inputRef}
              type="file" 
              accept=".pdf,.doc,.docx,.txt"
              onChange={handleChange}
              style={{ display: 'none' }}
            />
            <Upload size={32} color={dragActive ? "var(--primary)" : "var(--text-muted)"} style={{ marginBottom: '1rem' }} />
            <p style={{ fontWeight: '500', marginBottom: '0.5rem' }}>
              Drag & drop your resume here, or <span style={{ color: 'var(--primary)', cursor: 'pointer' }}>browse files</span>
            </p>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Supports PDF, DOC, DOCX, TXT (Max 5MB)
            </p>
          </div>
        ) : (
          <div className="file-preview-card">
            <div className="flex items-center gap-4">
              <div style={{ backgroundColor: 'var(--bg-darker)', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
                <FileIcon size={24} color="var(--primary)" />
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ fontWeight: '600', color: 'var(--text-main)', marginBottom: '0.25rem' }}>{file.name}</p>
                <div className="flex items-center gap-2">
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{(file.size / 1024 / 1024).toFixed(2)} MB</span>
                  {progress === 100 ? (
                    <span className="badge badge-success" style={{ padding: '0.1rem 0.5rem', fontSize: '0.7rem' }}>Extracted</span>
                  ) : (
                    <span className="badge badge-warning" style={{ padding: '0.1rem 0.5rem', fontSize: '0.7rem' }}>Extracting {progress}%</span>
                  )}
                </div>
              </div>
              <button className="btn-icon" onClick={handleRemoveFile} title="Remove file">
                <X size={20} color="var(--text-muted)" />
              </button>
            </div>
            {progress > 0 && progress < 100 && (
              <div className="progress-container" style={{ marginTop: '1rem', height: '0.25rem' }}>
                <div className="progress-bar" style={{ width: `${progress}%`, backgroundColor: 'var(--primary)' }}></div>
              </div>
            )}
          </div>
        )}
        
        {error && (
          <div className="flex items-center gap-2" style={{ color: 'var(--danger)', marginTop: '0.75rem', fontSize: '0.9rem' }}>
            <AlertCircle size={16} /> {error}
          </div>
        )}

        <div style={{ marginTop: '1.5rem' }}>
          <label className="input-label flex items-center gap-2" style={{ fontSize: '0.9rem', marginBottom: '0.5rem', color: 'var(--text-muted)' }}>
            Extracted Text / Manual Input
          </label>
          <textarea 
            className="input-field" 
            style={{ width: '100%', minHeight: '150px', backgroundColor: 'var(--bg-dark)' }}
            placeholder="Extracted text will appear here. You can also paste your resume text manually..."
            value={resumeText}
            onChange={(e) => setResumeText(e.target.value)}
          />
        </div>
      </div>

      <div className="input-group" style={{ marginBottom: '2.5rem' }}>
        <label className="input-label flex items-center gap-2" style={{ fontSize: '1rem', marginBottom: '0.5rem', color: 'var(--text-main)' }}>
          <Briefcase size={18} /> Target Career Role
        </label>
        <select 
          className="input-field" 
          style={{ padding: '1rem', fontSize: '1.05rem', cursor: 'pointer' }}
          value={selectedRole}
          onChange={(e) => setSelectedRole(e.target.value)}
        >
          <option value="" disabled>Select your target role...</option>
          <option value="Software Engineer">Software Engineer</option>
          <option value="Frontend Developer">Frontend Developer</option>
          <option value="Backend Developer">Backend Developer</option>
          <option value="Full Stack Developer">Full Stack Developer</option>
          <option value="Data Scientist">Data Scientist</option>
          <option value="Data Analyst">Data Analyst</option>
          <option value="Product Manager">Product Manager</option>
          <option value="UI/UX Designer">UI/UX Designer</option>
          <option value="Cloud Architect">Cloud Architect</option>
          <option value="DevOps Engineer">DevOps Engineer</option>
          <option value="Cybersecurity Analyst">Cybersecurity Analyst</option>
          <option value="Other">Other (Type your own)</option>
        </select>
        
        {selectedRole === 'Other' && (
          <input 
            type="text" 
            className="input-field" 
            style={{ padding: '1rem', fontSize: '1.05rem', marginTop: '0.5rem' }}
            placeholder="e.g., Marketing Director, Game Developer..."
            value={customRole}
            onChange={(e) => setCustomRole(e.target.value)}
          />
        )}
      </div>

      <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem', display: 'flex', justifyContent: 'flex-end' }}>
        <button 
          className="btn btn-primary" 
          style={{ padding: '0.875rem 2rem', fontSize: '1.05rem' }}
          onClick={handleAnalyze}
          disabled={isAnalyzing}
        >
          {isAnalyzing ? (
            <>
              <Loader2 size={20} style={{ animation: 'spin 2s linear infinite' }} />
              Running Deep AI Analysis...
            </>
          ) : (
            <>
              Generate Full Career Plan <ArrowRight size={20} />
            </>
          )}
        </button>
      </div>

      <style>{`
        @keyframes spin { 100% { transform: rotate(360deg); } }
        .upload-zone {
          border: 2px dashed var(--border-color);
          border-radius: var(--radius-lg);
          padding: 3rem 2rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background-color: var(--bg-darker);
          transition: all 0.2s ease;
          cursor: pointer;
        }
        .upload-zone:hover, .upload-zone-active {
          border-color: var(--primary);
          background-color: rgba(79, 70, 229, 0.05);
        }
        .upload-zone-error {
          border-color: var(--danger);
          background-color: rgba(239, 68, 68, 0.05);
        }
        .file-preview-card {
          border: 1px solid var(--primary);
          background-color: rgba(79, 70, 229, 0.05);
          border-radius: var(--radius-lg);
          padding: 1rem 1.5rem;
        }
        .btn-icon {
          background: none;
          border: none;
          cursor: pointer;
          padding: 0.5rem;
          border-radius: 50%;
          transition: background-color 0.2s;
        }
        .btn-icon:hover {
          background-color: rgba(255, 255, 255, 0.1);
        }
      `}</style>
    </div>
  );
}
