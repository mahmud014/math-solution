
import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authService } from '../services/authService';
import { dbService } from '../services/dbService';
import { StrategicInsight, User } from '../types';

type DashboardTab = 'ACTIVITY' | 'PLANNER' | 'FAVORITES' | 'USER_MGT';

const Dashboard: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [insights, setInsights] = useState<StrategicInsight[]>([]);
  const [usersList, setUsersList] = useState<User[]>([]);
  const [activeTab, setActiveTab] = useState<DashboardTab>('ACTIVITY');
  const [tasks, setTasks] = useState<{id: string, text: string, completed: boolean}[]>(() => {
    const saved = localStorage.getItem('student_tasks');
    return saved ? JSON.parse(saved) : [
      { id: '1', text: 'ক্যালকুলাস অ্যাসাইনমেন্ট শেষ করা', completed: false },
      { id: '2', text: 'ম্যাট্রিক্সের সূত্রগুলো রিভিশন দেওয়া', completed: true }
    ];
  });
  
  const navigate = useNavigate();

  useEffect(() => {
    const currentUser = authService.getCurrentUser();
    if (!currentUser) {
      navigate('/login');
      return;
    }
    setUser(currentUser);
    setInsights(dbService.getInsightsForUser(currentUser));
    if (currentUser.role === 'ADMIN') {
      setUsersList(dbService.getAllUsers());
    }
  }, [navigate]);

  useEffect(() => {
    localStorage.setItem('student_tasks', JSON.stringify(tasks));
  }, [tasks]);

  const handleLogout = () => {
    authService.logout();
    navigate('/login');
  };

  const toggleTask = (id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  if (!user) return null;

  return (
    <div className="min-h-screen pt-20 flex bg-slate-50 flex-col lg:flex-row">
      {/* Dashboard Sidebar */}
      <aside className="w-full lg:w-80 bg-white border-r border-slate-200 p-10 flex flex-col">
        <div className="mb-12 text-center lg:text-left">
           <div className="w-20 h-20 bg-blue-600 rounded-3xl mb-6 mx-auto lg:mx-0 flex items-center justify-center text-4xl shadow-xl shadow-blue-600/20">🎓</div>
           <h2 className="text-xl font-black text-slate-900">{user.name}</h2>
           <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mt-1">{user.role} Member</p>
        </div>

        <nav className="space-y-4 flex-grow">
           <button onClick={() => setActiveTab('ACTIVITY')} className={`w-full text-left px-6 py-4 rounded-2xl flex items-center space-x-4 transition-all ${activeTab === 'ACTIVITY' ? 'bg-blue-600 text-white font-black' : 'text-slate-600 hover:bg-slate-50 font-bold'}`}>
              <span>📊</span><span className="text-sm">Activity Hub</span>
           </button>
           <Link to="/history" className="w-full text-left px-6 py-4 rounded-2xl flex items-center space-x-4 transition-all text-slate-600 hover:bg-indigo-50 hover:text-indigo-600 font-bold">
              <span>📜</span><span className="text-sm">Full History</span>
           </Link>
           <button onClick={() => setActiveTab('PLANNER')} className={`w-full text-left px-6 py-4 rounded-2xl flex items-center space-x-4 transition-all ${activeTab === 'PLANNER' ? 'bg-blue-600 text-white font-black' : 'text-slate-600 hover:bg-slate-50 font-bold'}`}>
              <span>📅</span><span className="text-sm">Study Planner</span>
           </button>
           <button onClick={() => setActiveTab('FAVORITES')} className={`w-full text-left px-6 py-4 rounded-2xl flex items-center space-x-4 transition-all ${activeTab === 'FAVORITES' ? 'bg-blue-600 text-white font-black' : 'text-slate-600 hover:bg-slate-50 font-bold'}`}>
              <span>⭐</span><span className="text-sm">Favorites</span>
           </button>
           {user.role === 'ADMIN' && (
             <button onClick={() => setActiveTab('USER_MGT')} className={`w-full text-left px-6 py-4 rounded-2xl flex items-center space-x-4 transition-all ${activeTab === 'USER_MGT' ? 'bg-blue-600 text-white font-black' : 'text-slate-600 hover:bg-slate-50 font-bold'}`}>
                <span>👥</span><span className="text-sm">User Management</span>
             </button>
           )}
        </nav>

        <button onClick={handleLogout} className="mt-auto px-6 py-4 bg-slate-100 text-slate-600 rounded-2xl font-black text-sm text-center hover:bg-rose-50 hover:text-rose-600 transition-all border border-transparent hover:border-rose-100">
          Sign Out
        </button>
      </aside>

      {/* Main Content Area */}
      <main className="flex-grow p-10 lg:p-20 overflow-y-auto">
         <header className="mb-16 flex justify-between items-end">
            <div>
              <h1 className="text-5xl font-black text-slate-900 tracking-tighter capitalize">{activeTab.replace('_', ' ').toLowerCase()}</h1>
              <p className="text-slate-500 font-medium italic mt-2">Personalize your academic journey effortlessly.</p>
            </div>
            {activeTab === 'ACTIVITY' && (
              <Link to="/history" className="hidden md:flex items-center space-x-2 text-[10px] font-black uppercase tracking-widest text-blue-600 hover:underline">
                <span>View Full Archive</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M14 5l7 7m0 0l-7 7m7-7H3" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg>
              </Link>
            )}
         </header>

         {activeTab === 'ACTIVITY' && (
           <div className="space-y-12 animate-fade-in">
              {/* Progress & Streak Grid */}
              <div className="grid md:grid-cols-3 gap-8">
                 <div className="bg-indigo-950 p-10 rounded-[3.5rem] text-white shadow-2xl shadow-indigo-900/20 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
                    <p className="text-xs font-black text-indigo-400 uppercase tracking-widest mb-4">Questions Answered</p>
                    <p className="text-6xl font-black group-hover:scale-110 transition-transform inline-block">{insights.length}</p>
                 </div>
                 <div className="bg-white p-10 rounded-[3.5rem] border border-slate-100 shadow-sm flex flex-col justify-between">
                    <div>
                      <p className="text-xs font-black text-slate-400 uppercase tracking-widest mb-4">Mastery Progress</p>
                      <p className="text-6xl font-black text-blue-600">72%</p>
                    </div>
                    <div className="w-full bg-slate-100 h-2 rounded-full mt-6 overflow-hidden">
                       <div className="bg-blue-600 h-full rounded-full w-[72%]"></div>
                    </div>
                 </div>
                 <div className="bg-amber-500 p-10 rounded-[3.5rem] text-indigo-950 shadow-2xl shadow-amber-500/20 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-8 text-6xl opacity-20">🔥</div>
                    <p className="text-xs font-black text-indigo-950/40 uppercase tracking-widest mb-4">Active Streak</p>
                    <p className="text-6xl font-black">5 Days</p>
                 </div>
              </div>

              <div className="bg-white p-12 rounded-[4rem] border border-slate-100 shadow-sm">
                 <div className="flex justify-between items-center mb-10">
                    <h3 className="text-2xl font-black flex items-center">
                      <span className="w-2 h-8 bg-blue-600 rounded-full mr-4"></span>
                      Solving History
                    </h3>
                    <Link to="/history" className="text-xs font-black text-blue-600 hover:bg-blue-50 px-4 py-2 rounded-xl transition-all">See All</Link>
                 </div>
                 <div className="space-y-6">
                    {insights.length === 0 ? (
                      <div className="py-20 text-center text-slate-400 italic font-medium">No activity yet. Use the solver to start tracking!</div>
                    ) : (
                      insights.map(i => (
                        <div key={i.id} className="flex items-center justify-between p-8 bg-slate-50 rounded-[2.5rem] border border-slate-100 group cursor-pointer hover:bg-white hover:shadow-2xl transition-all">
                           <div className="flex items-center space-x-6">
                              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-2xl shadow-sm border border-slate-50">🧩</div>
                              <div>
                                 <h4 className="font-black text-slate-900 group-hover:text-blue-600 line-clamp-1">{i.problemDescription}</h4>
                                 <div className="flex items-center space-x-4 mt-2">
                                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{new Date(i.timestamp).toLocaleDateString()}</span>
                                    <span className={`px-2 py-0.5 rounded-full text-[8px] font-black uppercase ${i.riskLevel === 'Low' ? 'bg-emerald-50 text-emerald-600' : 'bg-rose-50 text-rose-600'}`}>{i.riskLevel} Complexity</span>
                                 </div>
                              </div>
                           </div>
                           <button className="p-4 bg-white text-slate-300 rounded-2xl group-hover:text-blue-600 group-hover:shadow-lg transition-all"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg></button>
                        </div>
                      ))
                    )}
                 </div>
              </div>
           </div>
         )}

         {activeTab === 'PLANNER' && (
           <div className="max-w-2xl bg-white p-12 rounded-[4rem] border border-slate-100 shadow-xl animate-fade-in">
             <div className="flex justify-between items-center mb-12">
               <h3 className="text-2xl font-black">Study Tracker</h3>
               <span className="px-4 py-2 bg-blue-50 text-blue-600 rounded-2xl text-xs font-black uppercase tracking-widest">{tasks.filter(t => t.completed).length}/{tasks.length} Done</span>
             </div>
             <div className="space-y-4">
                {tasks.map(t => (
                  <div key={t.id} onClick={() => toggleTask(t.id)} className={`flex items-center p-8 rounded-3xl border cursor-pointer transition-all ${t.completed ? 'bg-slate-50 border-slate-100 opacity-60' : 'bg-white border-slate-200 hover:border-blue-600 shadow-sm'}`}>
                    <div className={`w-8 h-8 rounded-2xl border-2 mr-6 flex items-center justify-center transition-all ${t.completed ? 'bg-blue-600 border-blue-600' : 'border-slate-300'}`}>
                      {t.completed && <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M5 13l4 4L19 7"/></svg>}
                    </div>
                    <span className={`text-lg font-bold ${t.completed ? 'line-through text-slate-400 font-medium' : 'text-slate-800'}`}>{t.text}</span>
                  </div>
                ))}
             </div>
             <button className="w-full mt-12 py-5 bg-slate-900 text-white rounded-[2rem] font-black text-sm hover:bg-blue-600 transition-colors shadow-2xl shadow-slate-900/10">+ New Learning Goal</button>
           </div>
         )}

         {activeTab === 'FAVORITES' && (
           <div className="grid md:grid-cols-2 gap-8 animate-fade-in">
              <div className="bg-white p-10 rounded-[3.5rem] border border-slate-100 flex items-center justify-between group cursor-pointer hover:border-blue-600 transition-all shadow-sm hover:shadow-2xl">
                 <div className="flex items-center space-x-6">
                    <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-[2rem] flex items-center justify-center text-4xl">📐</div>
                    <div>
                       <h4 className="text-xl font-black text-slate-900">Matrices & Determinants</h4>
                       <p className="text-xs font-bold text-slate-400 mt-1">Class 11-12 | Higher Math</p>
                    </div>
                 </div>
                 <span className="text-amber-500 text-3xl animate-pulse">⭐</span>
              </div>
              <div className="bg-slate-100 border-4 border-dashed border-slate-200 rounded-[3.5rem] p-12 flex flex-col items-center justify-center text-center text-slate-400 font-black">
                 <span className="text-5xl mb-6 grayscale">📚</span>
                 <p className="max-w-[150px]">Mark lessons as favorites to see them here.</p>
              </div>
           </div>
         )}

         {activeTab === 'USER_MGT' && user.role === 'ADMIN' && (
            <div className="bg-white rounded-[3.5rem] border border-slate-100 overflow-hidden animate-fade-in shadow-lg">
               <table className="w-full text-left">
                  <thead className="bg-slate-50 border-b border-slate-100">
                    <tr>
                       <th className="px-10 py-8 text-[10px] font-black uppercase text-slate-400 tracking-widest">User Details</th>
                       <th className="px-10 py-8 text-[10px] font-black uppercase text-slate-400 tracking-widest">Access Role</th>
                       <th className="px-10 py-8 text-[10px] font-black uppercase text-slate-400 tracking-widest">Date Joined</th>
                    </tr>
                  </thead>
                  <tbody>
                    {usersList.map(u => (
                      <tr key={u.id} className="border-t border-slate-50 hover:bg-slate-50/50 transition-colors">
                        <td className="px-10 py-8">
                           <p className="font-black text-slate-900 text-lg">{u.name}</p>
                           <p className="text-xs text-slate-400 font-medium">{u.email}</p>
                        </td>
                        <td className="px-10 py-8">
                           <span className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase border ${u.role === 'ADMIN' ? 'bg-blue-50 text-blue-600 border-blue-100' : 'bg-slate-50 text-slate-600 border-slate-200'}`}>
                              {u.role}
                           </span>
                        </td>
                        <td className="px-10 py-8 text-slate-500 text-sm font-bold">{new Date(u.joinedAt).toLocaleDateString()}</td>
                      </tr>
                    ))}
                  </tbody>
               </table>
            </div>
         )}
      </main>
    </div>
  );
};

export default Dashboard;
