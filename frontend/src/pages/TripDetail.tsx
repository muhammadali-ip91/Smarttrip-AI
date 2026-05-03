import { useState, useEffect, useRef } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '@/api/axios';
import type { Trip, ChatMessage, ApiResponse, Expense } from '@/types';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';

// Component to dynamically update map center
function MapUpdater({ center }: { center: [number, number] }) {
  const map = useMap();
  map.setView(center, 13);
  return null;
}
import {
  ArrowLeft, MapPin, Calendar, DollarSign, Sparkles, Send, Plus,
  Trash2, Clock, Bot, User, Cloud, TrendingUp, PieChart, Printer,
  Thermometer, Wind, Star, Info
} from 'lucide-react';

type TabId = 'itinerary' | 'activities' | 'chat' | 'budget';

export default function TripDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const chatEndRef = useRef<HTMLDivElement>(null);

  const [trip, setTrip] = useState<Trip | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<TabId>('itinerary');
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [chatInput, setChatInput] = useState('');
  const [chatLoading, setChatLoading] = useState(false);
  const [aiGenerating, setAiGenerating] = useState(false);
  const [aiResult, setAiResult] = useState('');

  // New states for added features
  const [weather, setWeather] = useState<any>(null);
  const [forecast, setForecast] = useState<any[]>([]);
  const [mapCenter, setMapCenter] = useState<[number, number]>([51.505, -0.09]);
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [totalSpent, setTotalSpent] = useState(0);
  const [expenseForm, setExpenseForm] = useState({ category: 'food', description: '', amount: '' });
  const [recommendations, setRecommendations] = useState<string[]>([]);
  const [loadingRecs, setLoadingRecs] = useState(false);

  useEffect(() => {
    const fetchTrip = async () => {
      try {
        const res = await api.get<ApiResponse<Trip>>(`/trips/${id}`);
        setTrip(res.data.data);
      } catch { navigate('/dashboard'); }
      finally { setLoading(false); }
    };
    fetchTrip();
  }, [id]);

  useEffect(() => {
    if (trip) {
      const location = encodeURIComponent(trip.destination);
      // Fetch Current Weather
      api.get(`/weather?location=${location}`).then(res => {
        try { setWeather(JSON.parse(res.data.data)); } catch {}
      }).catch(() => {});
      
      // Fetch 5-Day Forecast
      api.get(`/weather/forecast?location=${location}`).then(res => {
        try { 
          const parsed = JSON.parse(res.data.data);
          const dailyData: any[] = [];
          if (parsed.list) {
            let currentDay = '';
            parsed.list.forEach((item: any) => {
              const date = item.dt_txt.split(' ')[0];
              if (date !== currentDay && dailyData.length < 5) {
                dailyData.push(item);
                currentDay = date;
              }
            });
          }
          setForecast(dailyData);
        } catch {}
      }).catch(() => {});

      // Fetch Geocoding for Map
      fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(trip.destination)}`)
        .then(res => res.json())
        .then(data => {
          if (data && data.length > 0) {
            setMapCenter([parseFloat(data[0].lat), parseFloat(data[0].lon)]);
          }
        }).catch(() => {});

      // Fetch Budget Data
      fetchExpenses();
    }
  }, [trip]);

  const fetchExpenses = async () => {
    if (!id) return;
    try {
      const res = await api.get<ApiResponse<Expense[]>>(`/budget/expenses/${id}`);
      setExpenses(res.data.data || []);
      const spentRes = await api.get<ApiResponse<number>>(`/budget/total-spent/${id}`);
      setTotalSpent(spentRes.data.data || 0);
    } catch {}
  };

  useEffect(() => {
    const fetchChat = async () => {
      try {
        const res = await api.get<ApiResponse<ChatMessage[]>>(`/ai/chat/${id}`);
        setChatMessages(res.data.data || []);
      } catch {}
    };
    if (id) fetchChat();
  }, [id]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatMessages]);

  const handleGenerateItinerary = async () => {
    if (!trip) return;
    setAiGenerating(true);
    try {
      const res = await api.post<ApiResponse<string>>('/ai/itinerary/generate', {
        destination: trip.destination,
        startDate: trip.startDate,
        endDate: trip.endDate,
        budget: trip.budget,
        travelStyle: trip.travelStyle,
        interests: trip.interests?.join(', '),
        groupSize: trip.groupSize,
      });
      setAiResult(res.data.data);
    } catch { setAiResult('Failed to generate itinerary. Please try again.'); }
    finally { setAiGenerating(false); }
  };

  const handleSendChat = async () => {
    if (!chatInput.trim() || !id) return;
    const userMsg = chatInput;
    setChatInput('');
    setChatMessages(prev => [...prev, { id: Date.now().toString(), tripId: id, userId: '', role: 'user', content: userMsg, createdAt: new Date().toISOString() }]);
    setChatLoading(true);
    try {
      const res = await api.post<ApiResponse<string>>('/ai/chat', { tripId: id, content: userMsg });
      setChatMessages(prev => [...prev, { id: (Date.now()+1).toString(), tripId: id, userId: '', role: 'assistant', content: res.data.data, createdAt: new Date().toISOString() }]);
    } catch {
      setChatMessages(prev => [...prev, { id: (Date.now()+1).toString(), tripId: id, userId: '', role: 'assistant', content: 'Sorry, something went wrong. Try again.', createdAt: new Date().toISOString() }]);
    }
    finally { setChatLoading(false); }
  };

  const handleAddExpense = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!expenseForm.amount || !id) return;
    try {
      await api.post('/budget/expenses', {
        tripId: id,
        category: expenseForm.category,
        description: expenseForm.description,
        amount: parseFloat(expenseForm.amount),
        currency: 'USD',
        date: new Date().toISOString()
      });
      setExpenseForm({ category: 'food', description: '', amount: '' });
      fetchExpenses();
    } catch {}
  };

  const handleDeleteExpense = async (expenseId: string) => {
    try { await api.delete(`/budget/expenses/${expenseId}`); fetchExpenses(); } catch {}
  };

  const handleGetRecommendations = async () => {
    if (!trip) return;
    setLoadingRecs(true);
    try {
      const res = await api.post<ApiResponse<string>>('/ai/recommendations', { destination: trip.destination, type: 'restaurants and hidden gems' });
      const rawText = res.data.data;
      // Parse list items from Gemini text response (split by double newline to keep paragraphs together)
      const recs = rawText.split('\n\n')
        .map(r => r.trim())
        .filter(r => r.length > 0);
      setRecommendations(recs.length > 0 ? recs : [rawText]);
    } catch {
      setRecommendations(["Could not load recommendations. Try again later."]);
    } finally { setLoadingRecs(false); }
  };

  const handlePrint = () => window.print();

  const tabs: { id: TabId; label: string; icon: React.ReactNode }[] = [
    { id: 'itinerary', label: 'Itinerary', icon: <Calendar size={16} /> },
    { id: 'activities', label: 'Activities & AI', icon: <MapPin size={16} /> },
    { id: 'chat', label: 'AI Chat', icon: <Bot size={16} /> },
    { id: 'budget', label: 'Budget Tracker', icon: <DollarSign size={16} /> },
  ];

  if (loading || !trip) {
    return (
      <div className="min-h-screen bg-mesh flex items-center justify-center">
        <div className="text-center"><div className="spinner mx-auto mb-4" /><p className="text-slate-400">Loading trip...</p></div>
      </div>
    );
  }

  const remainingBudget = trip.budget ? trip.budget - totalSpent : 0;
  const displayDestination = trip.destination
    .split(',')
    .map(part => part.trim())
    .filter(Boolean)
    .map(part => part.charAt(0).toUpperCase() + part.slice(1))
    .join(', ');

  return (
    <div className="min-h-screen bg-mesh pb-20">
      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Top Navigation */}
        <div className="flex justify-between items-center mb-6 animate-fade-in">
          <button onClick={() => navigate('/dashboard')} className="btn btn-ghost btn-sm hover:bg-blue-500/10 hover:text-blue-400">
            <ArrowLeft size={16} /> Back to Dashboard
          </button>
          <button onClick={handlePrint} className="btn btn-secondary btn-sm flex items-center gap-2 border border-slate-700 bg-slate-800">
            <Printer size={16} /> Download PDF
          </button>
        </div>

        {/* Trip Header & Weather Widget */}
        <div className="grid lg:grid-cols-3 gap-6 mb-8 animate-fade-in delay-100">
          <div className="lg:col-span-2 glass-card p-8 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-emerald-500/10" />
            <div className="relative z-10">
              <h1 className="text-3xl font-bold mb-4 font-display">{trip.title}</h1>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                <div className="flex items-center gap-2 text-slate-300">
                  <MapPin size={18} className="text-blue-400" />
                  <span>{trip.destination}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-300">
                  <Calendar size={18} className="text-emerald-400" />
                  <span className="text-sm">{new Date(trip.startDate).toLocaleDateString()} — {new Date(trip.endDate).toLocaleDateString()}</span>
                </div>
                {trip.budget && (
                  <div className="flex items-center gap-2 text-slate-300">
                    <DollarSign size={18} className="text-amber-400" />
                    <span>${trip.budget}</span>
                  </div>
                )}
                <div className="flex items-center gap-2">
                  <span className="badge badge-primary capitalize">{trip.travelStyle || 'balanced'}</span>
                </div>
              </div>
              {trip.description && <p className="text-slate-400 mt-2 text-sm max-w-2xl">{trip.description}</p>}
            </div>
          </div>
          
          {/* Weather Widget */}
          <div className="glass-card p-6 relative overflow-hidden flex flex-col justify-center">
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-slate-300 font-display flex items-center gap-2">
                <Cloud size={18} className="text-blue-400"/> Current Weather
              </h3>
              <span className="text-[11px] text-slate-500 uppercase tracking-wider">OpenWeatherMap</span>
            </div>
            {weather ? (
              <>
                <div className="flex items-center gap-4 mt-2 mb-4">
                  <div className="text-5xl font-display font-bold text-slate-100">
                    {Math.round(weather.main?.temp || 0)}°
                  </div>
                  <div>
                    <p className="text-lg text-slate-300 capitalize">{weather.weather?.[0]?.description || 'Clear'}</p>
                    <p className="text-xs text-slate-500 mt-1">{weather.name ? `${weather.name}${weather.sys?.country ? `, ${weather.sys.country}` : ''}` : displayDestination}</p>
                    <div className="flex gap-3 text-xs text-slate-400 mt-1">
                      <span className="flex items-center gap-1"><Thermometer size={12}/> Feels {Math.round(weather.main?.feels_like || 0)}°</span>
                      <span className="flex items-center gap-1"><Wind size={12}/> {weather.wind?.speed} m/s</span>
                    </div>
                  </div>
                </div>
                <p className="text-[11px] text-slate-500 mb-3">Live temperature for {displayDestination}</p>
                
                {/* 5-Day Forecast */}
                {forecast.length > 0 && (
                  <div className="pt-3 border-t border-slate-700/50 mt-auto">
                    <p className="text-xs text-slate-400 mb-2">5-Day Forecast</p>
                    <div className="flex justify-between items-center text-center">
                      {forecast.map((day, idx) => {
                         const dateObj = new Date(day.dt_txt);
                         return (
                          <div key={idx} className="flex flex-col items-center">
                            <span className="text-xs text-slate-400">{dateObj.toLocaleDateString('en-US', { weekday: 'short' })}</span>
                            <Cloud size={16} className="text-blue-300 my-1"/>
                            <span className="text-xs font-semibold text-slate-200">{Math.round(day.main.temp)}°</span>
                          </div>
                         );
                      })}
                    </div>
                  </div>
                )}
              </>
            ) : (
              <p className="text-sm text-slate-500 mt-2">Loading weather data for {trip.destination}...</p>
            )}
          </div>
        </div>

        {/* Tabs */}
        <div className="tabs mb-6 animate-fade-in delay-200">
          {tabs.map((t, idx) => (
            <button key={t.id} className={`tab ${activeTab === t.id ? 'active' : ''}`} onClick={() => setActiveTab(t.id)} style={{ animationDelay: `${200 + idx * 50}ms` }}>
              <span className="flex items-center justify-center gap-2">{t.icon} {t.label}</span>
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="animate-fade-in delay-300">
          {/* Itinerary Tab */}
          {activeTab === 'itinerary' && (
            <div>
              {!aiResult ? (
                <div className="glass-card p-12 text-center animate-fade-in">
                  <div className="w-16 h-16 rounded-2xl bg-blue-500/20 flex items-center justify-center mx-auto mb-4 animate-pulse-glow">
                    <Sparkles size={28} className="text-blue-400" />
                  </div>
                  <h3 className="text-xl font-semibold mb-2 font-display">Generate Your Itinerary</h3>
                  <p className="text-slate-400 mb-6 max-w-md mx-auto">
                    Let Google Gemini AI create a personalized day-by-day plan for your trip to {trip.destination}
                  </p>
                  <button onClick={handleGenerateItinerary} disabled={aiGenerating} className="btn btn-primary btn-lg">
                    {aiGenerating ? (
                      <><div className="spinner" style={{ width: 20, height: 20, borderWidth: 2 }} /> Generating...</>
                    ) : (
                      <><Sparkles size={18} /> Generate with AI</>
                    )}
                  </button>
                </div>
              ) : (
                <div className="glass-card p-6 animate-fade-in">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-semibold flex items-center gap-2 font-display">
                      <Sparkles size={18} className="text-blue-400" /> AI-Generated Itinerary
                    </h3>
                    <button onClick={handleGenerateItinerary} disabled={aiGenerating} className="btn btn-secondary btn-sm">
                      Regenerate
                    </button>
                  </div>
                  <div className="prose prose-invert max-w-none text-sm text-slate-300 whitespace-pre-wrap leading-relaxed">
                    {aiResult.replace(/[*#_`]/g, '')}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Activities Tab */}
          {activeTab === 'activities' && (
            <div>
              <div className="grid lg:grid-cols-5 gap-6 animate-fade-in">
                
                {/* AI Recommendations Section */}
                <div className="lg:col-span-2 space-y-6">
                  <div className="glass-card p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-semibold text-slate-300 font-display flex items-center gap-2">
                        <Star size={18} className="text-amber-400" /> Smart Recommendations
                      </h4>
                      <button onClick={handleGetRecommendations} disabled={loadingRecs} className="btn btn-primary btn-sm">
                        {loadingRecs ? 'Loading...' : 'Get Ideas'}
                      </button>
                    </div>
                    
                    {recommendations.length > 0 ? (
                      <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
                        {recommendations.map((rec, i) => (
                          <div key={i} className="glass-card p-5 border border-slate-700/50 hover:border-blue-500/40 transition-all shadow-lg group">
                            <div className="whitespace-pre-wrap leading-relaxed text-sm text-slate-300 group-hover:text-slate-200">
                              {rec.replace(/[*#_`]/g, '')}
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-8">
                        <Info size={32} className="text-slate-600 mx-auto mb-3" />
                        <p className="text-slate-400 text-sm">Ask AI for hidden gems, local foods, and must-visit spots in {trip.destination}.</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Map Section */}
                <div className="lg:col-span-3 glass-card overflow-hidden relative" style={{ minHeight: '400px', zIndex: 0 }}>
                  <div className="absolute top-4 left-4 z-10 bg-slate-900/80 backdrop-blur-md px-3 py-1.5 rounded-lg border border-slate-700 text-sm font-semibold flex items-center gap-2 shadow-lg">
                    <MapPin size={14} className="text-blue-400" /> Map View
                  </div>
                  <MapContainer center={mapCenter} zoom={13} scrollWheelZoom={false} style={{ height: '100%', width: '100%', minHeight: '400px' }}>
                    <MapUpdater center={mapCenter} />
                    <TileLayer
                      attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />
                    <Marker position={mapCenter}>
                      <Popup>Your destination: {trip.destination}</Popup>
                    </Marker>
                  </MapContainer>
                </div>

              </div>
            </div>
          )}

          {/* AI Chat Tab */}
          {activeTab === 'chat' && (
            <div className="glass-card p-6 animate-fade-in" style={{ height: '500px', display: 'flex', flexDirection: 'column' }}>
              <div className="flex items-center gap-2 mb-4 pb-4 border-b border-slate-700">
                <Bot size={20} className="text-blue-400" />
                <h3 className="font-semibold font-display">AI Travel Assistant</h3>
                <span className="badge badge-success ml-auto">Online</span>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-2">
                {chatMessages.length === 0 && (
                  <div className="text-center py-12">
                    <Bot size={40} className="text-slate-600 mx-auto mb-4" />
                    <p className="text-slate-400 mb-2">Ask me anything about your trip!</p>
                    <div className="flex flex-wrap gap-2 justify-center mt-4">
                      {['What should I pack?', 'Best restaurants nearby?', 'Hidden gems to visit?', 'Local transport tips?'].map(q => (
                        <button key={q} onClick={() => { setChatInput(q); }} className="btn btn-secondary btn-sm text-xs">
                          {q}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                {chatMessages.map((msg) => (
                  <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`flex items-start gap-2 max-w-[80%]`}>
                      {msg.role === 'assistant' && (
                        <div className="w-7 h-7 rounded-lg bg-blue-500/20 flex items-center justify-center shrink-0 mt-1">
                          <Bot size={14} className="text-blue-400" />
                        </div>
                      )}
                      <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                        msg.role === 'user'
                          ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-br-sm'
                          : 'bg-slate-800 text-slate-200 rounded-bl-sm border border-slate-700'
                      }`}>
                        {msg.content.replace(/[*#_`]/g, '')}
                      </div>
                      {msg.role === 'user' && (
                        <div className="w-7 h-7 rounded-lg bg-emerald-500/20 flex items-center justify-center shrink-0 mt-1">
                          <User size={14} className="text-emerald-400" />
                        </div>
                      )}
                    </div>
                  </div>
                ))}
                {chatLoading && (
                  <div className="flex items-start gap-2">
                    <div className="w-7 h-7 rounded-lg bg-blue-500/20 flex items-center justify-center shrink-0">
                      <Bot size={14} className="text-blue-400" />
                    </div>
                    <div className="px-4 py-3 rounded-2xl bg-slate-800 border border-slate-700">
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" />
                        <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                        <div className="w-2 h-2 bg-slate-500 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                      </div>
                    </div>
                  </div>
                )}
                <div ref={chatEndRef} />
              </div>

              {/* Chat Input */}
              <div className="flex gap-2 pt-2 border-t border-slate-700">
                <input
                  className="input flex-1"
                  placeholder="Ask about your trip..."
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleSendChat()}
                />
                <button onClick={handleSendChat} disabled={chatLoading || !chatInput.trim()} className="btn btn-primary">
                  <Send size={16} />
                </button>
              </div>
            </div>
          )}

          {/* Budget Tab */}
          {activeTab === 'budget' && (
            <div className="animate-fade-in">
              {/* Budget Overview Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
                {[
                  { label: 'Total Budget', value: `$${trip.budget || '0'}`, icon: <DollarSign size={20} />, color: 'from-blue-500/20 to-blue-600/20', textColor: 'text-blue-400' },
                  { label: 'Total Spent', value: `$${totalSpent.toFixed(2)}`, icon: <TrendingUp size={20} />, color: 'from-emerald-500/20 to-emerald-600/20', textColor: 'text-emerald-400' },
                  { label: 'Remaining', value: `$${remainingBudget.toFixed(2)}`, icon: <PieChart size={20} />, color: remainingBudget < 0 ? 'from-red-500/20 to-red-600/20' : 'from-amber-500/20 to-amber-600/20', textColor: remainingBudget < 0 ? 'text-red-400' : 'text-amber-400' },
                ].map((card, i) => (
                  <div key={i} className="glass-card p-6 hover:shadow-lg transition-shadow" style={{ animationDelay: `${i * 100}ms` }}>
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center ${card.textColor} mb-3`}>
                      {card.icon}
                    </div>
                    <p className="text-sm text-slate-400 mb-1 font-display">{card.label}</p>
                    <p className={`text-2xl font-bold ${card.textColor} font-display`}>{card.value}</p>
                  </div>
                ))}
              </div>

              <div className="grid lg:grid-cols-3 gap-6">
                {/* Expense List */}
                <div className="lg:col-span-2 glass-card p-6">
                  <h3 className="text-lg font-semibold font-display mb-4">Expense History</h3>
                  {expenses.length === 0 ? (
                    <div className="text-center py-10">
                      <DollarSign size={32} className="text-slate-600 mx-auto mb-3" />
                      <p className="text-slate-400 text-sm">No expenses recorded yet.</p>
                    </div>
                  ) : (
                    <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2">
                      {expenses.map((exp) => (
                        <div key={exp.id} className="flex items-center justify-between p-3 bg-slate-800/50 rounded-xl border border-slate-700/50">
                          <div>
                            <p className="font-semibold text-slate-200 text-sm capitalize">{exp.category}</p>
                            <p className="text-xs text-slate-400">{exp.description || 'No description'}</p>
                          </div>
                          <div className="flex items-center gap-4">
                            <span className="font-semibold text-emerald-400">${exp.amount}</span>
                            <button onClick={() => handleDeleteExpense(exp.id)} className="text-slate-500 hover:text-red-400 transition-colors">
                              <Trash2 size={16} />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Add Expense Form */}
                <div className="glass-card p-6">
                  <h3 className="text-lg font-semibold font-display mb-4">Add Expense</h3>
                  <form onSubmit={handleAddExpense} className="space-y-4">
                    <div>
                      <label className="text-xs text-slate-400 mb-1 block">Category</label>
                      <select className="input text-sm" value={expenseForm.category} onChange={e => setExpenseForm({...expenseForm, category: e.target.value})}>
                        <option value="food">Food & Dining</option>
                        <option value="transport">Transportation</option>
                        <option value="accommodation">Accommodation</option>
                        <option value="activities">Activities & Tours</option>
                        <option value="shopping">Shopping</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                    <div>
                      <label className="text-xs text-slate-400 mb-1 block">Amount (USD)</label>
                      <input type="number" step="0.01" className="input text-sm" placeholder="50.00" value={expenseForm.amount} onChange={e => setExpenseForm({...expenseForm, amount: e.target.value})} required />
                    </div>
                    <div>
                      <label className="text-xs text-slate-400 mb-1 block">Description</label>
                      <input type="text" className="input text-sm" placeholder="e.g. Dinner at local cafe" value={expenseForm.description} onChange={e => setExpenseForm({...expenseForm, description: e.target.value})} />
                    </div>
                    <button type="submit" className="btn btn-primary w-full btn-sm mt-2">
                      <Plus size={16} /> Add Expense
                    </button>
                  </form>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
