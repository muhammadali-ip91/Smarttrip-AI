import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import { User, Mail, Shield, Settings, LogOut, ArrowLeft, Save } from 'lucide-react';

export default function Profile() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'details' | 'preferences'>('details');

  // We could implement state for form fields to handle updates
  // but for the sake of the UI structure:
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    travelStyle: user?.travelStyle || 'balanced',
    budgetRange: user?.budgetRange || 'moderate',
    interests: user?.interests?.join(', ') || '',
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate save functionality
    alert('Profile preferences updated (UI Mockup)');
  };

  return (
    <div className="min-h-screen bg-mesh">
      {/* Top Bar */}
      <nav className="sticky top-0 z-50 glass-card" style={{ borderRadius: 0, borderTop: 'none', borderLeft: 'none', borderRight: 'none' }}>
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <button onClick={() => navigate('/dashboard')} className="btn btn-ghost btn-sm flex items-center gap-2 hover:bg-blue-500/10 hover:text-blue-400">
            <ArrowLeft size={16} /> Dashboard
          </button>
          <span className="text-lg font-bold text-gradient font-display">Your Profile</span>
          <button onClick={() => { logout(); navigate('/'); }} className="btn btn-ghost btn-sm flex items-center gap-2 text-red-400 hover:bg-red-500/10">
            <LogOut size={16} /> Logout
          </button>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-6 py-10">
        <div className="grid md:grid-cols-3 gap-8">
          
          {/* Sidebar */}
          <div className="md:col-span-1 space-y-4">
            <div className="glass-card p-6 text-center animate-slide-up">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mx-auto mb-4 text-4xl font-bold shadow-lg hover:shadow-xl transition-shadow">
                {user?.name?.charAt(0).toUpperCase() || 'U'}
              </div>
              <h2 className="text-xl font-bold font-display">{user?.name}</h2>
              <p className="text-sm text-slate-400 mb-4">{user?.email}</p>
              <div className="badge badge-primary uppercase text-xs tracking-wider px-3 py-1 font-semibold">
                {user?.role}
              </div>
            </div>

            <div className="glass-card p-2 animate-slide-up delay-100 flex flex-col gap-1">
              <button 
                onClick={() => setActiveTab('details')}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${activeTab === 'details' ? 'bg-blue-500/20 text-blue-300' : 'text-slate-400 hover:bg-slate-700/30'}`}
              >
                <User size={18} /> Account Details
              </button>
              <button 
                onClick={() => setActiveTab('preferences')}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all font-medium ${activeTab === 'preferences' ? 'bg-emerald-500/20 text-emerald-300' : 'text-slate-400 hover:bg-slate-700/30'}`}
              >
                <Settings size={18} /> Travel Preferences
              </button>
              <button 
                className="flex items-center gap-3 px-4 py-3 rounded-xl text-slate-400 hover:bg-slate-700/30 transition-all font-medium"
              >
                <Shield size={18} /> Security
              </button>
            </div>
          </div>

          {/* Main Content */}
          <div className="md:col-span-2">
            <div className="glass-card p-8 animate-fade-in delay-200">
              
              {activeTab === 'details' && (
                <div>
                  <h3 className="text-xl font-bold mb-6">Account Details</h3>
                  <form onSubmit={handleSave} className="space-y-5">
                    <div className="form-group">
                      <label className="form-label">Full Name</label>
                      <div className="relative">
                        <User size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                        <input 
                          type="text" className="input" style={{ paddingLeft: '36px' }}
                          value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})}
                        />
                      </div>
                    </div>
                    
                    <div className="form-group">
                      <label className="form-label">Email Address</label>
                      <div className="relative">
                        <Mail size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
                        <input 
                          type="email" className="input" style={{ paddingLeft: '36px' }}
                          value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})}
                        />
                      </div>
                    </div>
                    
                    <div className="flex justify-end pt-4">
                      <button type="submit" className="btn btn-primary">
                        <Save size={16} /> Save Changes
                      </button>
                    </div>
                  </form>
                </div>
              )}

              {activeTab === 'preferences' && (
                <div>
                  <h3 className="text-xl font-bold mb-6">Travel Preferences</h3>
                  <p className="text-sm text-slate-400 mb-6">
                    These preferences help Google Gemini AI tailor itineraries to your liking by default.
                  </p>
                  <form onSubmit={handleSave} className="space-y-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div className="form-group">
                        <label className="form-label">Default Travel Style</label>
                        <select 
                          className="input" 
                          value={formData.travelStyle} 
                          onChange={e => setFormData({...formData, travelStyle: e.target.value})}
                        >
                          <option value="adventure">Adventure</option>
                          <option value="relaxation">Relaxation</option>
                          <option value="cultural">Cultural</option>
                          <option value="luxury">Luxury</option>
                          <option value="budget">Budget-Friendly</option>
                          <option value="balanced">Balanced</option>
                        </select>
                      </div>
                      
                      <div className="form-group">
                        <label className="form-label">Default Budget Range</label>
                        <select 
                          className="input" 
                          value={formData.budgetRange} 
                          onChange={e => setFormData({...formData, budgetRange: e.target.value})}
                        >
                          <option value="budget">Budget / Backpacker</option>
                          <option value="moderate">Moderate / Standard</option>
                          <option value="premium">Premium</option>
                          <option value="luxury">Luxury</option>
                        </select>
                      </div>
                    </div>
                    
                    <div className="form-group">
                      <label className="form-label">Favorite Interests (Comma Separated)</label>
                      <textarea 
                        className="input min-h-[100px]" 
                        placeholder="e.g. History, Foodie, Museums, Hiking, Beaches"
                        value={formData.interests} 
                        onChange={e => setFormData({...formData, interests: e.target.value})}
                      />
                    </div>
                    
                    <div className="flex justify-end pt-4">
                      <button type="submit" className="btn btn-primary">
                        <Save size={16} /> Update Preferences
                      </button>
                    </div>
                  </form>
                </div>
              )}

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
