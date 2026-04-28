import { useState } from 'react';
import { Rocket, LayoutDashboard, Target, Briefcase, FileText } from 'lucide-react';
import Dashboard from './components/Dashboard';
import InputWizard from './components/InputWizard';

function App() {
  const [appState, setAppState] = useState('input'); // 'input', 'dashboard'
  const [userData, setUserData] = useState(null);

  const handleDataGenerated = (data) => {
    setUserData(data);
    setAppState('dashboard');
  };

  return (
    <div className="app-container">
      <header>
        <div className="logo">
          <Rocket size={32} color="var(--primary)" />
          <span className="text-gradient">CareerPilot AI</span>
        </div>
        <nav className="flex gap-4">
          <button 
            className={`btn ${appState === 'input' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setAppState('input')}
          >
            <FileText size={18} /> New Analysis
          </button>
          <button 
            className={`btn ${appState === 'dashboard' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => {
              if (userData) setAppState('dashboard');
            }}
            disabled={!userData}
          >
            <LayoutDashboard size={18} /> Dashboard
          </button>
        </nav>
      </header>

      <main>
        {appState === 'input' && (
          <InputWizard onComplete={handleDataGenerated} />
        )}
        
        {appState === 'dashboard' && userData && (
          <Dashboard data={userData} />
        )}
      </main>
    </div>
  );
}

export default App;
