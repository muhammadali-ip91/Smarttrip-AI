import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '@/contexts/AuthContext';
import api from '@/api/axios';
import type { Trip, ApiResponse } from '@/types';
import { Plus, MapPin, Calendar, DollarSign, Copy, Trash2, Edit2, Plane, LogOut, Sparkles, Search, LayoutGrid } from 'lucide-react';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [trips, setTrips] = useState<Trip[]>([]);
  const [loading, setLoading] = useState(true);
  const [showCreate, setShowCreate] = useState(false);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({
    title: '', destination: '', description: '', startDate: '', endDate: '',
    budget: '', travelStyle: 'balanced', groupSize: '1', interests: '',
  });

  const fetchTrips = async () => {
    try {
      const res = await api.get<ApiResponse<Trip[]>>('/trips');
      setTrips(res.data.data || []);
    } catch { setTrips([]); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchTrips(); }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/trips', {
        title: form.title, destination: form.destination, description: form.description,
        startDate: form.startDate, endDate: form.endDate,
        budget: form.budget ? parseFloat(form.budget) : null,
        travelStyle: form.travelStyle, groupSize: parseInt(form.groupSize),
        interests: form.interests ? form.interests.split(',').map(s => s.trim()) : [],
      });
      setShowCreate(false);
      setForm({ title: '', destination: '', description: '', startDate: '', endDate: '', budget: '', travelStyle: 'balanced', groupSize: '1', interests: '' });
      fetchTrips();
    } catch (err) { console.error(err); }
  };

  const deleteTrip = async (id: string) => {
    if (!confirm('Delete this trip?')) return;
    await api.delete(`/trips/${id}`);
    fetchTrips();
  };

  const duplicateTrip = async (id: string) => {
    await api.post(`/trips/${id}/duplicate`);
    fetchTrips();
  };

  const now = new Date();
  const filtered = trips.filter(t => t.title.toLowerCase().includes(search.toLowerCase()) || t.destination.toLowerCase().includes(search.toLowerCase()));
  const ongoing = filtered.filter(t => new Date(t.startDate) <= now && new Date(t.endDate) >= now);
  const upcoming = filtered.filter(t => new Date(t.startDate) > now);
  const past = filtered.filter(t => new Date(t.endDate) < now);

  const statusColors: Record<string, string> = {
    planning: 'badge-primary', ongoing: 'badge-success', completed: 'badge-warning', archived: 'badge-danger',
  };

  const styleGradients: Record<string, string> = {
    adventure: 'from-orange-500/30 to-red-500/30',
    relaxation: 'from-cyan-500/30 to-blue-500/30',
    cultural: 'from-purple-500/30 to-pink-500/30',
    luxury: 'from-amber-500/30 to-yellow-500/30',
    budget: 'from-green-500/30 to-emerald-500/30',
    balanced: 'from-blue-500/30 to-indigo-500/30',
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-mesh flex items-center justify-center">
        <div className="text-center"><div className="spinner mx-auto mb-4" /><p className="text-slate-400">Loading your trips...</p></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-mesh">
      {/* Top Bar */}
      <nav className="relative z-50 px-4 pt-6 pb-2">
        <div className="max-w-7xl mx-auto glass-card px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <Plane size={18} className="text-white" />
            </div>
            <span className="text-lg font-bold text-gradient">SmartTrip AI</span>
          </div>
          <div className="flex items-center gap-4">
            <Link to="/profile" className="text-sm text-slate-400 hover:text-blue-400 hidden md:block transition-colors">Hey, {user?.name} 👋</Link>
            <button onClick={() => { logout(); navigate('/'); }} className="btn btn-ghost btn-sm">
              <LogOut size={16} /> Logout
            </button>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 md:px-6 py-8 md:py-10">
        {/* Header */}
        <div className="section-card mb-8 animate-fade-in relative overflow-hidden border border-slate-700/50">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[100px] pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-600/10 rounded-full blur-[80px] pointer-events-none" />
          
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 relative z-10">
            <div className="max-w-2xl">
              <div className="section-label w-fit mb-4 bg-slate-800/50 border border-slate-700 backdrop-blur-md"><LayoutGrid size={14} className="text-blue-400" /> Dashboard</div>
              <h1 className="text-4xl md:text-5xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-100 to-slate-400">Your trips, organized like a premium travel studio.</h1>
              <p className="text-slate-400 mt-4 max-w-xl text-lg leading-relaxed">
                Create, search, duplicate, and manage trips in a calmer interface with more hierarchy and less clutter.
              </p>
            </div>
            <button onClick={() => setShowCreate(true)} className="btn btn-primary btn-lg shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all">
              <Plus size={18} /> Create Trip
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-10 relative z-10">
            {[
              { label: 'Total Trips', value: trips.length, icon: <Plane size={24} className="text-blue-400" /> },
              { label: 'Upcoming', value: upcoming.length, icon: <Calendar size={24} className="text-emerald-400" /> },
              { label: 'Ongoing', value: ongoing.length, icon: <MapPin size={24} className="text-amber-400" /> },
            ].map((item) => (
              <div key={item.label} className="glass-card p-6 border border-slate-700/50 hover:border-slate-600 transition-colors flex items-center justify-between group">
                <div>
                  <div className="text-sm font-medium text-slate-400 mb-1 uppercase tracking-wider">{item.label}</div>
                  <div className="text-4xl font-display font-bold text-slate-100">{item.value}</div>
                </div>
                <div className="w-14 h-14 rounded-2xl bg-slate-800/80 flex items-center justify-center group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative mb-8 max-w-xl animate-fade-in delay-100">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
          <input className="input" style={{ paddingLeft: '44px' }} placeholder="Search trips by title or destination..."
            value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>

        {/* Trip Sections */}
        {[
          { title: '🟢 Ongoing Trips', data: ongoing },
          { title: '📅 Upcoming Trips', data: upcoming },
          { title: '✅ Past Trips', data: past },
        ].map(({ title, data }) => data.length > 0 && (
          <section key={title} className="mb-10">
            <h2 className="text-xl font-display font-bold mb-5">{title}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {data.map((trip, i) => (
                <div key={trip.id} className="feature-card overflow-hidden group hover:-translate-y-1 transition-all duration-300 hover:shadow-[0_8px_30px_rgb(0,0,0,0.4)] hover:shadow-blue-500/20 border border-slate-700/50 flex flex-col animate-slide-up" style={{ animationDelay: `${i * 0.05}s`, opacity: 0, animationFillMode: 'forwards' }}>
                  <div className={`h-48 relative flex items-center justify-center overflow-hidden cursor-pointer`} onClick={() => navigate(`/trip/${trip.id}`)}>
                    {/* Dynamic cover image with zoom effect */}
                    <img src={`https://picsum.photos/seed/${trip.id}/600/400`} alt={trip.destination} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                    {/* Gradient overlay for text readability */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
                    
                    <div className="absolute top-3 right-3">
                      <span className={`badge ${statusColors[trip.status]} backdrop-blur-md border border-white/10 shadow-lg`}>{trip.status}</span>
                    </div>
                  </div>
                  <div className="p-6 relative z-10 flex-1 flex flex-col">
                    <h3 onClick={() => navigate(`/trip/${trip.id}`)} className="text-xl font-display font-bold mb-3 text-slate-100 group-hover:text-blue-400 transition-colors cursor-pointer truncate">
                      {trip.title}
                    </h3>
                    <div className="flex items-center gap-2 text-sm text-slate-300 mb-2 font-medium">
                      <MapPin size={16} className="text-emerald-400" /> <span className="truncate">{trip.destination}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-slate-400 mb-2">
                      <Calendar size={16} className="text-blue-400" />
                      {new Date(trip.startDate).toLocaleDateString()} — {new Date(trip.endDate).toLocaleDateString()}
                    </div>
                    {trip.budget && (
                      <div className="flex items-center gap-2 text-sm text-amber-400 font-semibold mb-4">
                        <DollarSign size={16} /> ${trip.budget}
                      </div>
                    )}
                    
                    {/* Actions pushed to bottom */}
                    <div className="flex gap-2 mt-auto pt-4 border-t border-slate-700/50">
                      <Link to={`/trip/${trip.id}`} className="btn btn-primary btn-sm flex-1 justify-center">
                        <Edit2 size={14} /> Open Trip
                      </Link>
                      <button onClick={() => duplicateTrip(trip.id)} className="btn btn-secondary btn-sm" title="Duplicate">
                        <Copy size={14} />
                      </button>
                      <button onClick={() => deleteTrip(trip.id)} className="btn btn-ghost btn-sm text-red-400 hover:bg-red-500/10" title="Delete">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}

        {trips.length === 0 && (
          <div className="text-center py-20 animate-fade-in section-card">
            <div className="w-20 h-20 rounded-2xl bg-blue-500/10 flex items-center justify-center mx-auto mb-6">
              <Sparkles size={32} className="text-blue-400" />
            </div>
            <h3 className="text-xl font-semibold mb-2">No trips yet</h3>
            <p className="text-slate-400 mb-6">Create your first trip and let AI plan your adventure!</p>
            <button onClick={() => setShowCreate(true)} className="btn btn-primary btn-lg">
              <Plus size={18} /> Create Your First Trip
            </button>
          </div>
        )}
      </div>

      {/* Create Trip Modal */}
      {showCreate && (
        <div className="modal-overlay" onClick={(e) => e.target === e.currentTarget && setShowCreate(false)}>
          <div className="modal-content" style={{ maxWidth: '620px' }}>
            <h2 className="text-xl font-display font-bold mb-1">Plan a New Adventure</h2>
            <p className="text-sm text-slate-400 mb-6">Tell us about your trip and AI will create a personalized itinerary</p>

            <form onSubmit={handleCreate} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="form-group">
                  <label className="form-label">Trip Title *</label>
                  <input className="input" placeholder="Summer in Paris" value={form.title} onChange={(e) => setForm({...form, title: e.target.value})} required />
                </div>
                <div className="form-group">
                  <label className="form-label">Destination *</label>
                  <input className="input" placeholder="Paris, France" value={form.destination} onChange={(e) => setForm({...form, destination: e.target.value})} required />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea className="input" placeholder="What makes this trip special?" value={form.description} onChange={(e) => setForm({...form, description: e.target.value})} />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="form-group">
                  <label className="form-label">Start Date *</label>
                  <input type="date" className="input" value={form.startDate} onChange={(e) => setForm({...form, startDate: e.target.value})} required />
                </div>
                <div className="form-group">
                  <label className="form-label">End Date *</label>
                  <input type="date" className="input" value={form.endDate} onChange={(e) => setForm({...form, endDate: e.target.value})} required />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="form-group">
                  <label className="form-label">Budget (USD)</label>
                  <input type="number" className="input" placeholder="5000" value={form.budget} onChange={(e) => setForm({...form, budget: e.target.value})} />
                </div>
                <div className="form-group">
                  <label className="form-label">Group Size</label>
                  <input type="number" className="input" min="1" value={form.groupSize} onChange={(e) => setForm({...form, groupSize: e.target.value})} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="form-group">
                  <label className="form-label">Travel Style</label>
                  <select className="input" value={form.travelStyle} onChange={(e) => setForm({...form, travelStyle: e.target.value})}>
                    <option value="adventure">Adventure</option>
                    <option value="relaxation">Relaxation</option>
                    <option value="cultural">Cultural</option>
                    <option value="luxury">Luxury</option>
                    <option value="budget">Budget</option>
                    <option value="balanced">Balanced</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Interests</label>
                  <input className="input" placeholder="museums, food, hiking" value={form.interests} onChange={(e) => setForm({...form, interests: e.target.value})} />
                </div>
              </div>

              <div className="flex gap-3 justify-end pt-2">
                <button type="button" onClick={() => setShowCreate(false)} className="btn btn-secondary">Cancel</button>
                <button type="submit" className="btn btn-primary">
                  <Sparkles size={16} /> Create Trip
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
