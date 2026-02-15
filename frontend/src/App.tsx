import { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import axios from 'axios';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { EventCard } from './components/EventCard';
import { Footer } from './components/Footer';
import { LoginPage } from './pages/LoginPage';
import { SignupPage } from './pages/SignupPage';
import { Dashboard } from './pages/Dashboard';
import { EventDetailsPage } from './pages/EventDetailsPage';
import { JoinRequestModal } from './components/dashboard/JoinRequestModal';
import { AuthProvider, useAuth } from './context/AuthContext';

interface Event {
  _id: string;
  user: string; // Add owner ID
  type: string;
  title: string;
  date: string;
  location: string;
  venue?: string;
  host: string;
  participants: number;
  instruments: string[];
  joinedUsers?: string[];
  joinRequests?: any[];
  yatraRoute?: string;
}

const HomePage = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [activeType, setActiveType] = useState('All');
  const [loading, setLoading] = useState(true);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const url = activeType === 'All'
        ? 'http://localhost:5000/api/events'
        : `http://localhost:5000/api/events/type/${activeType}`;
      const response = await axios.get(url);
      setEvents(response.data);
    } catch (error) {
      console.error("Error fetching events:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, [activeType]);

  return (
    <>
      <Hero />
      <section className="py-24 container-sacred">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-4xl md:text-5xl mb-4 font-display font-bold">Featured Gatherings</h2>
            <div className="flex gap-3 mt-6 overflow-x-auto pb-2">
              {['All', 'Kirtan', 'Yatra', 'Bhandara'].map(type => (
                <button
                  key={type}
                  onClick={() => setActiveType(type)}
                  className={`px-6 py-2 rounded-full font-bold transition-all border ${activeType === type
                    ? 'bg-saffron text-white border-saffron shadow-lg shadow-saffron/20'
                    : 'bg-white text-gray-500 border-gray-100 hover:border-saffron/30 hover:text-saffron'
                    }`}
                >
                  {type}s
                </button>
              ))}
            </div>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-pulse">
            {[1, 2, 3].map(i => (
              <div key={i} className="bg-white/50 h-[400px] rounded-[32px] border border-gray-100"></div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {events.length === 0 ? (
              <div className="col-span-full text-center py-20 bg-white rounded-[32px] border border-dashed border-gray-200">
                <p className="text-gray-400 font-medium">No gatherings found. Be the first to host one!</p>
              </div>
            ) : (
              events.map((event) => (
                <EventCard
                  key={event._id}
                  event={event as any}
                  onJoinRequest={(ev) => setSelectedEvent(ev as any)}
                  onSuccess={fetchEvents}
                />
              ))
            )}
          </div>
        )}
      </section>

      {/* Spiritual Quote Section */}
      <section className="py-24 bg-white border-y border-cream-dark">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <div className="text-6xl text-saffron/20 font-display mb-4">"</div>
          <p className="text-2xl md:text-3xl font-display italic text-gray-800 leading-relaxed mb-8">
            The Holy Name is the most precious treasure in this world.
            By chanting it, one transcends all material miseries and attains eternal bliss.
          </p>
          <div className="font-semibold text-saffron tracking-widest uppercase text-xs">
            Srimad Bhagavatam
          </div>
        </div>
      </section>

      <JoinRequestModal
        isOpen={!!selectedEvent}
        onClose={() => setSelectedEvent(null)}
        onSuccess={fetchEvents}
        eventId={selectedEvent?._id || null}
        eventType={selectedEvent?.type || null}
        eventTitle={selectedEvent?.title || null}
      />
    </>
  );
};

const PrivateRoute = ({ children }: { children: React.ReactNode }) => {
  const { userInfo, loading } = useAuth();
  if (loading) return null;
  return userInfo ? <>{children}</> : <Navigate to="/login" />;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-cream selection:bg-saffron/20">
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/signup" element={<SignupPage />} />
              <Route path="/event/:id" element={<EventDetailsPage />} />
              <Route
                path="/dashboard"
                element={
                  <PrivateRoute>
                    <Dashboard />
                  </PrivateRoute>
                }
              />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
