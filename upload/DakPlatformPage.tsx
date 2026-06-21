import React, { useState, useEffect } from 'react';
import { BookOpen, Video, Award, Search, FileText } from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { IndiaPostDataStore } from '../data/IndiaPostDataStore';
import { PostalIntelligence } from '../engines/DAKEngines';

export default function DakPlatformPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') === 'exams' ? 'exams' : 'manuals';
  const [activeTab, setActiveTab] = useState<'manuals' | 'exams'>(initialTab);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const tab = searchParams.get('tab') === 'exams' ? 'exams' : 'manuals';
    setActiveTab(tab);
  }, [searchParams]);

  const handleTabChange = (tab: 'manuals' | 'exams') => {
    setActiveTab(tab);
    setSearchParams({ tab });
  };

  const filteredManuals = IndiaPostDataStore.manuals.filter(manual => 
    manual.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    manual.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredExams = IndiaPostDataStore.exams.filter(exam =>
    exam.examName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <header className="mb-8 border-b border-slate-200 dark:border-slate-800 pb-6">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white font-sans tracking-tight mb-2">
          DAK Platform
        </h1>
        <p className="text-slate-600 dark:text-slate-400 max-w-2xl text-lg">
          India Post Postal Intelligence Platform. Access postal regulations, manuals, exam materials, and IPPB data governed by the AI Core.
        </p>
      </header>

      {/* Tabs */}
      <div className="flex flex-wrap gap-4 border-b border-slate-200 dark:border-slate-800 pb-px mb-8">
        <button
          onClick={() => handleTabChange('manuals')}
          className={`px-4 py-2 text-sm font-semibold border-b-2 transition-colors ${
            activeTab === 'manuals' 
            ? 'border-blue-600 text-blue-600 dark:border-blue-400 dark:text-blue-400' 
            : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'
          }`}
        >
          <BookOpen className="inline-block w-4 h-4 mr-2" />
          Postal Manuals
        </button>
        <button
           onClick={() => handleTabChange('exams')}
           className={`px-4 py-2 text-sm font-semibold border-b-2 transition-colors ${
             activeTab === 'exams' 
             ? 'border-blue-600 text-blue-600 dark:border-blue-400 dark:text-blue-400' 
             : 'border-transparent text-slate-500 hover:text-slate-800 dark:hover:text-slate-300'
           }`}
        >
          <Award className="inline-block w-4 h-4 mr-2" />
          Exam Preparation
        </button>
      </div>

      {/* Search */}
      <div className="relative mb-8 max-w-2xl">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <Search className="h-5 w-5 text-slate-400" />
        </div>
        <input
          type="text"
          placeholder="Search India Post knowledge base..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white rounded-lg pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 font-medium"
        />
      </div>

      {/* Content Area */}
      {activeTab === 'manuals' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredManuals.map((manual) => (
            <div key={manual.id} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="w-10 h-10 rounded-lg bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 dark:text-blue-400">
                  <FileText className="w-5 h-5" />
                </div>
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{manual.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 line-clamp-3">
                {manual.description}
              </p>
              <div className="mt-4 border-t border-slate-100 dark:border-slate-800 pt-4">
                 <h4 className="text-xs uppercase font-bold text-slate-500 tracking-wider mb-2">Key Sections</h4>
                 <div className="flex flex-wrap gap-2">
                    {manual.sections.slice(0,3).map(sec => (
                       <span key={sec} className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-2 py-1 rounded text-xs font-medium">
                         {sec}
                       </span>
                    ))}
                    {manual.sections.length > 3 && <span className="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 px-2 py-1 rounded text-xs font-medium">+{manual.sections.length - 3}</span>}
                 </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'exams' && (
        <div className="space-y-8">
          {filteredExams.map((exam, idx) => (
            <div key={idx} className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 md:p-8">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">{exam.examName}</h2>
              <p className="text-slate-600 dark:text-slate-400 font-medium mb-6">Eligibility: {exam.eligibility}</p>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Syllabus Section */}
                <div>
                   <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200 mb-4 flex items-center">
                     <BookOpen className="w-5 h-5 mr-2 text-indigo-500" />
                     Exam Syllabus
                   </h3>
                   <div className="space-y-4">
                     {exam.syllabus.map((syll, sIdx) => (
                       <div key={sIdx} className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4 border border-slate-100 dark:border-slate-700/50">
                         <h4 className="font-bold text-slate-900 dark:text-white mb-2">{syll.paper}</h4>
                         <ul className="list-disc pl-5 space-y-1 text-sm text-slate-600 dark:text-slate-300">
                           {syll.topics.map((t, tIdx) => (
                             <li key={tIdx}>{t}</li>
                           ))}
                         </ul>
                       </div>
                     ))}
                   </div>
                </div>

                {/* Video Resources Section */}
                <div>
                   <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200 mb-4 flex items-center">
                     <Video className="w-5 h-5 mr-2 text-rose-500" />
                     Recommended Video Resources
                   </h3>
                   <div className="space-y-3">
                     {exam.videoResources.map((vid, vIdx) => (
                        <a 
                          key={vIdx} 
                          href={vid.url} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="group flex items-start p-3 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl hover:border-red-400 transition-colors"
                        >
                           <div className="w-10 h-10 rounded-lg bg-red-100 dark:bg-red-900/30 flex items-center justify-center text-red-600 dark:text-red-400 mr-4 flex-shrink-0">
                             <Video className="w-5 h-5 group-hover:scale-110 transition-transform" />
                           </div>
                           <div>
                             <h4 className="font-bold text-slate-900 dark:text-white text-sm mb-1 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors">{vid.title}</h4>
                             <p className="text-xs text-slate-500 dark:text-slate-400">{vid.channel} &middot; {vid.topic}</p>
                           </div>
                        </a>
                     ))}
                   </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
