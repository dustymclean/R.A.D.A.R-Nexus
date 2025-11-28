import React from 'react';
import { CheckCircle, Circle, Clock } from 'lucide-react';
import { RoadmapPhase } from '../types';

const roadmapData: RoadmapPhase[] = [
  {
    id: 1,
    phase: "Foundation & IP Protection",
    duration: "Month 1-2",
    items: ["File Provisional Patent", "Trademark R.A.D.A.R.", "Map to NIST/ISO Standards"],
    status: "completed"
  },
  {
    id: 2,
    phase: "MVP Development",
    duration: "Month 2-4",
    items: ["Build API Core", "Develop Compliance Dashboard", "Deploy to AWS/Azure"],
    status: "current"
  },
  {
    id: 3,
    phase: "Validation & Benchmarking",
    duration: "Month 4-6",
    items: ["Pilot Testing (3 Orgs)", "Publish IEEE White Paper", "Gather Performance Metrics"],
    status: "future"
  },
  {
    id: 4,
    phase: "Market Entry",
    duration: "Month 6-9",
    items: ["Launch SaaS Subscription", "Start Certification Program", "Consulting Services"],
    status: "future"
  },
  {
    id: 5,
    phase: "Scale & Standardization",
    duration: "Month 9-12",
    items: ["NIST/ISO Submission", "Open Source Toolkit", "AI Advisory Integration"],
    status: "future"
  }
];

const Roadmap: React.FC = () => {
  return (
    <div className="relative border-l-2 border-slate-700 ml-4 space-y-12">
      {roadmapData.map((phase, index) => (
        <div key={phase.id} className="relative pl-8">
          {/* Timeline Dot */}
          <div className={`absolute -left-[9px] top-0 w-4 h-4 rounded-full border-2 
            ${phase.status === 'completed' ? 'bg-green-500 border-green-500' : 
              phase.status === 'current' ? 'bg-blue-500 border-blue-500 animate-pulse' : 
              'bg-slate-900 border-slate-600'}`} 
          />
          
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-2">
            <div>
              <h4 className={`text-lg font-bold ${phase.status === 'current' ? 'text-blue-400' : 'text-slate-200'}`}>
                Phase {phase.id}: {phase.phase}
              </h4>
              <span className="text-sm text-slate-400 font-mono flex items-center gap-1 mt-1">
                <Clock size={14} /> {phase.duration}
              </span>
            </div>
            <div className="mt-2 sm:mt-0">
               {phase.status === 'completed' && <span className="text-xs bg-green-900/30 text-green-400 px-2 py-1 rounded border border-green-800">Completed</span>}
               {phase.status === 'current' && <span className="text-xs bg-blue-900/30 text-blue-400 px-2 py-1 rounded border border-blue-800">In Progress</span>}
               {phase.status === 'future' && <span className="text-xs bg-slate-800 text-slate-500 px-2 py-1 rounded border border-slate-700">Planned</span>}
            </div>
          </div>

          <ul className="mt-3 space-y-2">
            {phase.items.map((item, idx) => (
              <li key={idx} className="flex items-center text-slate-300 text-sm">
                {phase.status === 'completed' ? 
                  <CheckCircle size={16} className="text-green-500 mr-2" /> :
                  <Circle size={16} className="text-slate-600 mr-2" />
                }
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default Roadmap;
