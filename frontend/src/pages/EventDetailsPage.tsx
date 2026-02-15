import { useEffect, useState } from 'react';
import { useParams, Link, useLocation } from 'react-router-dom';
import axios from 'axios';
import { MapPin, Calendar, Clock, ChevronLeft, Map, Music, Utensils, Users, Info } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { JoinRequestModal } from '../components/dashboard/JoinRequestModal';
import api from '../api/axios';

export const EventDetailsPage = () => {
    const { id } = useParams();
    const location = useLocation();
    const { userInfo } = useAuth();
    const [event, setEvent] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);
    const [justJoined, setJustJoined] = useState(false);

    useEffect(() => {
        const fetchEvent = async () => {
            try {
                const response = await axios.get(`http://localhost:5000/api/events/${id}`);
                setEvent(response.data);
            } catch (error) {
                console.error("Error fetching event details:", error);
            } finally {
                setLoading(false);
            }
        };
        fetchEvent();
    }, [id]);

    if (loading) return (
        <div className="min-h-screen bg-gray-50 selection:bg-saffron/20 pb-20 flex items-center justify-center">
            <div className="w-12 h-12 border-4 border-saffron/20 border-t-saffron rounded-full animate-spin"></div>
        </div>
    );

    if (!event) return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-cream p-6 text-center">
            <h2 className="text-3xl font-display font-bold text-gray-900 mb-4">Event Not Found</h2>
            <Link to="/" className="text-saffron font-bold flex items-center gap-2">
                <ChevronLeft size={20} /> Back to Gatherings
            </Link>
        </div>
    );

    const isOwner = userInfo && userInfo._id === event.user;
    const hasJoined = (userInfo && event.joinedUsers?.includes(userInfo._id)) || justJoined;
    const hasRequested = userInfo && event.joinRequests?.some((r: any) => r.user === userInfo._id);

    const fromDashboard = location.state?.from === 'dashboard';

    const handleJoin = async () => {
        if (!userInfo) {
            alert('Please login to join');
            return;
        }

        if (event.type === 'Bhandara') {
            try {
                await api.post(`/events/${event._id}/join`);
                setJustJoined(true);
            } catch (err: any) {
                alert(err.response?.data?.message || 'Failed to join');
            }
        } else {
            setIsJoinModalOpen(true);
        }
    };

    return (
        <div className="min-h-screen bg-cream pb-24">
            {/* Header / Hero Section */}
            <div className="bg-white border-b border-cream-dark pt-32 pb-16">
                <div className="container-sacred">
                    <Link
                        to={fromDashboard ? "/dashboard" : "/"}
                        className="inline-flex items-center gap-2 text-gray-400 hover:text-saffron font-bold text-sm mb-8 transition-colors"
                    >
                        <ChevronLeft size={18} /> {fromDashboard ? 'BACK TO DASHBOARD' : 'BACK TO LIST'}
                    </Link>

                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                        <div className="max-w-3xl">
                            <div className="flex items-center gap-3 mb-6">
                                <span className={`px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest ${event.type === 'Yatra' ? 'bg-blue-100 text-blue-700' :
                                    event.type === 'Bhandara' ? 'bg-orange-100 text-orange-700' :
                                        'bg-saffron/10 text-saffron'
                                    }`}>
                                    {event.type}
                                </span>
                                <div className="flex items-center gap-1.5 text-gray-400 text-xs font-bold">
                                    <Clock size={14} />
                                    POSTED {new Date(event.createdAt).toLocaleDateString()}
                                </div>
                            </div>

                            <h1 className="text-4xl md:text-6xl font-display font-bold text-gray-900 mb-6 leading-tight">
                                {event.title}
                            </h1>

                            <div className="flex flex-wrap gap-6 text-gray-600 font-medium">
                                <div className="flex items-center gap-2">
                                    <Calendar className="text-saffron" size={20} />
                                    <span>{event.date}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <MapPin className="text-saffron" size={20} />
                                    <span>{event.location}</span>
                                </div>
                            </div>
                        </div>

                        <div className="lg:min-w-[320px]">
                            {!isOwner && (
                                <button
                                    disabled={hasJoined || hasRequested}
                                    onClick={handleJoin}
                                    className={`w-full py-5 rounded-[24px] font-bold text-xl transition-all flex items-center justify-center gap-3 shadow-xl ${hasJoined || hasRequested
                                        ? 'bg-emerald-50 text-emerald-600 border border-emerald-100 cursor-default'
                                        : 'bg-gray-900 text-white hover:bg-saffron hover:shadow-saffron/20 active:scale-95'
                                        }`}
                                >
                                    {hasJoined ? 'Already Joined' : hasRequested ? 'Request Pending' : 'Join Sacred Gathering'}
                                </button>
                            )}
                            {isOwner && (
                                <div className="p-6 bg-saffron/5 rounded-[24px] border border-saffron/20 text-center">
                                    <p className="text-saffron font-bold">You are the host of this event</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <div className="container-sacred py-16">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-12">
                        <section>
                            <h2 className="text-2xl font-display font-bold text-gray-900 mb-6 flex items-center gap-3">
                                <Info className="text-saffron" /> About the Gathering
                            </h2>
                            <div className="bg-white p-8 rounded-[32px] border border-cream-dark text-lg text-gray-600 leading-relaxed shadow-sm">
                                {event.description || "No detailed description provided for this sacred event."}
                            </div>
                        </section>

                        {event.type === 'Yatra' && (
                            <section>
                                <h2 className="text-2xl font-display font-bold text-gray-900 mb-6 flex items-center gap-3">
                                    <Map className="text-blue-500" /> Travel Itinerary
                                </h2>
                                <div className="bg-blue-50/50 p-8 rounded-[32px] border border-blue-100 grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div>
                                        <h4 className="text-[10px] items-center uppercase font-bold tracking-widest text-blue-400 mb-2">Departure Point</h4>
                                        <p className="text-xl font-bold text-blue-900">{event.departurePoint || 'Not Specified'}</p>
                                    </div>
                                    <div>
                                        <h4 className="text-[10px] items-center uppercase font-bold tracking-widest text-blue-400 mb-2">Destination</h4>
                                        <p className="text-xl font-bold text-blue-900">{event.destination || 'Not Specified'}</p>
                                    </div>
                                    <div className="md:col-span-2 pt-4 border-t border-blue-100">
                                        <h4 className="text-[10px] items-center uppercase font-bold tracking-widest text-blue-400 mb-2">Full Route Details</h4>
                                        <p className="text-gray-700 leading-relaxed">{event.yatraRoute || 'Direct travel planned.'}</p>
                                    </div>
                                </div>
                            </section>
                        )}

                        {event.type === 'Kirtan' && event.instruments && (
                            <section>
                                <h2 className="text-2xl font-display font-bold text-gray-900 mb-6 flex items-center gap-3">
                                    <Music className="text-saffron" /> Divine Instruments
                                </h2>
                                <div className="flex flex-wrap gap-3">
                                    {event.instruments.map((inst: string) => (
                                        <span key={inst} className="bg-white px-6 py-3 rounded-full border border-cream-dark text-gray-800 font-bold shadow-sm">
                                            {inst}
                                        </span>
                                    ))}
                                </div>
                            </section>
                        )}

                        {event.type === 'Bhandara' && (
                            <section>
                                <h2 className="text-2xl font-display font-bold text-gray-900 mb-6 flex items-center gap-3">
                                    <Utensils className="text-orange-500" /> Prasad Serving Info
                                </h2>
                                <div className="bg-orange-50/50 p-8 rounded-[32px] border border-orange-100 shadow-sm">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <h4 className="text-xs uppercase font-bold tracking-widest text-orange-400 mb-1">Target Capacity</h4>
                                            <p className="text-3xl font-display font-bold text-orange-900">{event.targetCapacity || 'Open'} People</p>
                                        </div>
                                        <div className="w-16 h-16 rounded-full bg-orange-500 flex items-center justify-center text-white">
                                            <Users size={32} />
                                        </div>
                                    </div>
                                </div>
                            </section>
                        )}
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-8">
                        <div className="bg-white p-8 rounded-[32px] border border-cream-dark shadow-sm">
                            <h3 className="text-lg font-display font-bold text-gray-900 mb-6 pb-4 border-b border-cream-dark">Organizers / Hosts</h3>
                            <div className="space-y-6">
                                {event.hosts?.length ? (
                                    event.hosts.map((host: string, idx: number) => (
                                        <div key={idx} className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-saffron to-gold flex items-center justify-center text-lg text-white font-bold shadow-md">
                                                {host.charAt(0)}
                                            </div>
                                            <div>
                                                <h4 className="text-lg font-bold text-gray-900">{host}</h4>
                                                <p className="text-gray-400 text-xs font-medium uppercase tracking-tight">{idx === 0 ? 'Primary Organizer' : 'Organizer'}</p>
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-saffron to-gold flex items-center justify-center text-lg text-white font-bold shadow-md">
                                            {event.host?.charAt(0) || 'S'}
                                        </div>
                                        <div>
                                            <h4 className="text-lg font-bold text-gray-900">{event.host}</h4>
                                            <p className="text-gray-400 text-xs font-medium uppercase tracking-tight">Primary Organizer</p>
                                        </div>
                                    </div>
                                )}
                            </div>
                            <div className="p-4 bg-cream/30 rounded-2xl border border-cream-dark/50">
                                <div className="flex items-center gap-3 text-gray-700 font-medium">
                                    <MapPin size={18} className="text-saffron" />
                                    <span>{event.venue || event.location}</span>
                                </div>
                            </div>
                        </div>

                        <div className="bg-emerald-50 border border-emerald-100 p-8 rounded-[32px]">
                            <h3 className="text-emerald-900 font-display font-bold text-xl mb-4">Participant Status</h3>
                            <div className="flex items-center justify-between mb-4">
                                <span className="text-emerald-700 font-medium">{event.type === 'Bhandara' ? 'Coming' : 'Approved Requests'}</span>
                                <span className="text-2xl font-bold text-emerald-900">
                                    {event.type === 'Bhandara' ? (event.joinedUsers?.length || 0) + (justJoined ? 1 : 0) : event.joinRequests?.filter((r: any) => r.status === 'approved').length || 0}
                                </span>
                            </div>
                            <div className="w-full bg-emerald-200 h-2 rounded-full overflow-hidden">
                                <div className="bg-emerald-500 h-full w-[15%]" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <JoinRequestModal
                isOpen={isJoinModalOpen}
                onClose={() => setIsJoinModalOpen(false)}
                onSuccess={() => setJustJoined(true)}
                eventId={event._id}
                eventType={event.type}
                eventTitle={event.title}
            />
        </div>
    );
};
