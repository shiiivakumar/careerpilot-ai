import { 
  BarChart, Target, Crosshair, Award, Map, Calendar, 
  Zap, MessageSquare, Briefcase, FileText, CheckCircle, 
  AlertCircle, Star, BookOpen, Download 
} from 'lucide-react';

export default function Dashboard({ data }) {
  const getScoreColor = (score) => {
    if (score >= 80) return 'var(--success)';
    if (score >= 60) return 'var(--warning)';
    return 'var(--danger)';
  };

  const getCalendarUrl = (item) => {
    const text = encodeURIComponent(item.title);
    const details = encodeURIComponent(item.description);
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${text}&details=${details}`;
  };

  const simulateDocsExport = () => {
    alert("This simulates exporting the comprehensive career analysis report to Google Docs using the Google Docs API. In a production environment, this would authenticate the user and generate a formatted document.");
  };

  return (
    <div className="flex-col gap-8" style={{ display: 'flex', paddingBottom: '3rem' }}>
      
      {/* Header Info */}
      <div className="flex justify-between items-center" style={{ marginBottom: '1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1.5rem' }}>
        <div>
          <h2 style={{ fontSize: '2rem', fontWeight: '700', marginBottom: '0.25rem' }}>AI Career Analysis Report</h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
            Target Role: <strong style={{ color: 'var(--text-main)' }}>{data.targetRole}</strong> | Industry Alignment: <strong style={{ color: 'var(--success)' }}>{data.industryAlignment}</strong>
          </p>
        </div>
        <div className="flex gap-4">
          <button className="btn btn-secondary" onClick={simulateDocsExport}>
            <FileText size={18} /> Export to Google Docs
          </button>
        </div>
      </div>

      {/* Primary Metrics Row */}
      <div className="grid grid-cols-3 gap-6">
        <div className="card" style={{ borderTop: `4px solid ${getScoreColor(data.atsScore)}` }}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="card-title text-muted">ATS Compatibility</h3>
            <Award color={getScoreColor(data.atsScore)} />
          </div>
          <div style={{ fontSize: '3rem', fontWeight: '800', color: getScoreColor(data.atsScore) }}>
            {data.atsScore}%
          </div>
          <div className="progress-container">
            <div className="progress-bar" style={{ width: `${data.atsScore}%`, backgroundColor: getScoreColor(data.atsScore) }}></div>
          </div>
          <p style={{ marginTop: '1rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Format Score: {data.formatScore}% | Keyword Match: {data.keywordMatchScore}%
          </p>
        </div>

        <div className="card" style={{ borderTop: `4px solid ${getScoreColor(data.jobMatchScore)}` }}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="card-title text-muted">Job Match Score</h3>
            <Target color={getScoreColor(data.jobMatchScore)} />
          </div>
          <div style={{ fontSize: '3rem', fontWeight: '800', color: getScoreColor(data.jobMatchScore) }}>
            {data.jobMatchScore}%
          </div>
          <div className="progress-container">
            <div className="progress-bar" style={{ width: `${data.jobMatchScore}%`, backgroundColor: getScoreColor(data.jobMatchScore) }}></div>
          </div>
          <div style={{ marginTop: '1rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {data.missingKeywords.slice(0, 3).map(kw => (
              <span key={kw} className="badge badge-danger" style={{ fontSize: '0.7rem' }}>Missing: {kw}</span>
            ))}
          </div>
        </div>

        <div className="card" style={{ borderTop: `4px solid ${getScoreColor(data.skillGapScore)}` }}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="card-title text-muted">Skill Gap Score</h3>
            <Crosshair color={getScoreColor(data.skillGapScore)} />
          </div>
          <div style={{ fontSize: '3rem', fontWeight: '800', color: getScoreColor(data.skillGapScore) }}>
            {data.skillGapScore}%
          </div>
          <div className="progress-container">
            <div className="progress-bar" style={{ width: `${data.skillGapScore}%`, backgroundColor: getScoreColor(data.skillGapScore) }}></div>
          </div>
          <p style={{ marginTop: '1rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Lower score indicates larger gap to target role.
          </p>
        </div>
      </div>

      {/* AI Summary Optimizer */}
      <div className="card" style={{ background: 'linear-gradient(145deg, var(--bg-card) 0%, rgba(79, 70, 229, 0.05) 100%)' }}>
        <div className="card-header">
          <Zap color="var(--primary)" />
          <h3 className="card-title">AI Summary Optimizer</h3>
        </div>
        <div className="grid grid-cols-2 gap-8" style={{ marginTop: '1rem' }}>
          <div>
            <h4 style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '0.5rem', textTransform: 'uppercase' }}>Original Profile Context</h4>
            <p style={{ color: 'var(--text-main)', opacity: 0.7, fontStyle: 'italic', fontSize: '0.95rem' }}>"{data.originalSummary}"</p>
          </div>
          <div style={{ borderLeft: '2px solid var(--border-color)', paddingLeft: '2rem' }}>
            <h4 style={{ fontSize: '0.9rem', color: 'var(--primary)', marginBottom: '0.5rem', textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Star size={14} /> Optimized Summary (Copy & Paste)
            </h4>
            <p style={{ color: 'var(--text-main)', fontSize: '1.05rem', lineHeight: '1.6', fontWeight: '500' }}>
              {data.optimizedSummary}
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* Strengths & Weaknesses */}
        <div className="card">
          <div className="card-header">
            <BarChart color="var(--primary)" />
            <h3 className="card-title">Profile Deep Dive</h3>
          </div>
          <div className="flex-col gap-6" style={{ display: 'flex', marginTop: '1rem' }}>
            <div>
              <h4 style={{ color: 'var(--success)', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <CheckCircle size={18} /> Key Strengths
              </h4>
              <ul style={{ paddingLeft: '0', listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {data.strengths.map((s, i) => (
                  <li key={i} style={{ padding: '0.5rem', backgroundColor: 'rgba(16, 185, 129, 0.05)', borderRadius: 'var(--radius-sm)', color: 'var(--text-main)', fontSize: '0.95rem' }}>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 style={{ color: 'var(--warning)', marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <AlertCircle size={18} /> Critical Weaknesses
              </h4>
              <ul style={{ paddingLeft: '0', listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {data.weaknesses.map((w, i) => (
                  <li key={i} style={{ padding: '0.5rem', backgroundColor: 'rgba(245, 158, 11, 0.05)', borderRadius: 'var(--radius-sm)', color: 'var(--text-main)', fontSize: '0.95rem' }}>
                    {w}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Detailed Skill Gap Analysis */}
        <div className="card">
          <div className="card-header">
            <Crosshair color="var(--primary)" />
            <h3 className="card-title">Competency Gap Matrix</h3>
          </div>
          <div className="flex-col gap-6" style={{ display: 'flex', marginTop: '1rem' }}>
            
            <div>
              <h4 style={{ fontSize: '1rem', marginBottom: '1rem', color: 'var(--text-muted)' }}>Technical Skills</h4>
              <div className="flex-col gap-4" style={{ display: 'flex' }}>
                {data.technicalSkills.map((skill, index) => (
                  <div key={index}>
                    <div className="flex justify-between" style={{ fontSize: '0.9rem', marginBottom: '0.35rem' }}>
                      <span style={{ fontWeight: '500' }}>{skill.skill}</span>
                      <span style={{ color: 'var(--text-muted)' }}>{skill.current}% / {skill.required}% req</span>
                    </div>
                    <div className="progress-container" style={{ height: '0.5rem', backgroundColor: 'var(--bg-darker)' }}>
                      <div 
                        className="progress-bar" 
                        style={{ 
                          width: `${skill.current}%`, 
                          backgroundColor: skill.current < (skill.required * 0.7) ? 'var(--danger)' : 'var(--primary)',
                          borderRight: '2px solid var(--bg-card)'
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 style={{ fontSize: '1rem', marginBottom: '1rem', color: 'var(--text-muted)' }}>Soft Skills</h4>
              <div className="flex-col gap-4" style={{ display: 'flex' }}>
                {data.softSkills.map((skill, index) => (
                  <div key={index}>
                    <div className="flex justify-between" style={{ fontSize: '0.9rem', marginBottom: '0.35rem' }}>
                      <span style={{ fontWeight: '500' }}>{skill.skill}</span>
                      <span style={{ color: 'var(--text-muted)' }}>{skill.current}% / {skill.required}% req</span>
                    </div>
                    <div className="progress-container" style={{ height: '0.5rem', backgroundColor: 'var(--bg-darker)' }}>
                      <div 
                        className="progress-bar" 
                        style={{ 
                          width: `${skill.current}%`, 
                          backgroundColor: skill.current < (skill.required * 0.7) ? 'var(--warning)' : 'var(--success)'
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Certifications Recommendation Engine */}
      <div className="card" style={{ border: '1px solid rgba(16, 185, 129, 0.3)' }}>
        <div className="card-header">
          <BookOpen color="var(--success)" />
          <h3 className="card-title">Google & Partner Certifications</h3>
        </div>
        <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>Highly recommended credentials to bridge your skill gap for {data.targetRole}.</p>
        <div className="grid grid-cols-2 gap-4">
          {data.certifications.map((cert, index) => (
            <div key={index} style={{ padding: '1.5rem', backgroundColor: 'var(--bg-darker)', borderRadius: 'var(--radius-md)', borderLeft: `3px solid var(--success)` }}>
              <h4 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>{cert.name}</h4>
              <div className="flex gap-2 mb-4">
                <span className="badge badge-primary">{cert.provider}</span>
                <span className="badge badge-warning">Impact: {cert.impact}</span>
                <span className="badge badge-secondary" style={{ backgroundColor: 'transparent', border: '1px solid var(--border-color)', color: 'var(--text-muted)' }}>{cert.time}</span>
              </div>
              <a href={cert.url} target="_blank" rel="noopener noreferrer" className="btn btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>
                View Program <ArrowRight size={14} />
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Roadmap */}
      <div className="card">
        <div className="card-header">
          <Map color="var(--primary)" />
          <h3 className="card-title">Personalized Career Roadmap</h3>
        </div>
        <div className="flex-col gap-4" style={{ display: 'flex', marginTop: '1.5rem' }}>
          {data.roadmap.map((step, index) => (
            <div key={index} className="flex gap-6 p-4 items-center" style={{ backgroundColor: 'var(--bg-darker)', borderRadius: 'var(--radius-md)', padding: '1.5rem' }}>
              <div style={{
                width: '48px', height: '48px', borderRadius: '50%', backgroundColor: 'var(--primary)', 
                display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold',
                color: 'white', flexShrink: 0, fontSize: '1.25rem', boxShadow: 'var(--shadow-glow)'
              }}>
                {index + 1}
              </div>
              <div style={{ flex: 1 }}>
                <div className="flex justify-between items-center mb-2">
                  <h4 style={{ fontSize: '1.2rem', fontWeight: '600' }}>{step.title}</h4>
                  <span className="badge badge-warning">{step.duration}</span>
                </div>
                <p style={{ color: 'var(--text-muted)', marginBottom: '1rem', fontSize: '1rem' }}>{step.description}</p>
                <div className="flex justify-between items-center">
                  <span className="badge badge-primary">{step.type}</span>
                  <a href={getCalendarUrl(step)} target="_blank" rel="noopener noreferrer" className="btn btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>
                    <Calendar size={16} /> Add to Google Calendar
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interview Prep */}
      <div className="card">
        <div className="card-header">
          <MessageSquare color="var(--primary)" />
          <h3 className="card-title">Interview Readiness</h3>
        </div>
        <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
          AI-generated behavioral and technical questions tailored to your gaps and target role.
        </p>
        <div className="grid grid-cols-2 gap-4">
          {data.interviewQuestions.map((q, i) => (
            <div key={i} style={{ 
              padding: '1.25rem', borderLeft: '4px solid var(--primary)', 
              backgroundColor: 'var(--bg-darker)', borderRadius: '0 var(--radius-md) var(--radius-md) 0',
              fontSize: '1rem', lineHeight: '1.5', display: 'flex', gap: '1rem'
            }}>
              <strong style={{ color: 'var(--primary)' }}>Q{i + 1}</strong> 
              <span style={{ color: 'var(--text-main)' }}>{q}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
