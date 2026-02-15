import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';
import { EventCard } from '../components/EventCard';
import { RequestManager } from '../components/dashboard/RequestManager';
import { CreateKirtanModal } from '../components/dashboard/CreateKirtanModal';
import { CreateYatraModal } from '../components/dashboard/CreateYatraModal';
import { CreateBhandaraModal } from '../components/dashboard/CreateBhandaraModal';
import { Plus, LayoutDashboard, History, Settings, CheckCircle2, Clock, Edit } from 'lucide-react';
import { EditEventModal } from '../components/dashboard/EditEventModal';

export const Dashboard: React.FC = () => {
    const { userInfo } = useAuth();
    const navigate = useNavigate();
    const [myEvents, setMyEvents] = useState([]);
    const [joinedEvents, setJoinedEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState<'Created' | 'Joined'>('Created');
    const [modalType, setModalType] = useState<'Kirtan' | 'Yatra' | 'Bhandara' | null>(null);
    const [editingEvent, setEditingEvent] = useState<any>(null);

    const fetchData = async () => {
        try {
            setLoading(true);
            const [myRes, joinedRes] = await Promise.all([
                api.get('/events/myevents'),
                api.get('/events/joined')
            ]);
            setMyEvents(myRes.data);
            setJoinedEvents(joinedRes.data);
        } catch (err) {
            console.error('Error fetching dashboard data:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    return (
        <div className="min-h-screen bg-gray-50 selection:bg-saffron/20 pb-20">
            <div className="max-width-1280 mx-auto px-6 pt-32 pb-12 flex flex-col lg:flex-row gap-12">
                {/* Sidebar */}
                <aside className="w-full lg:w-72 space-y-2">
                    <div className="bg-white rounded-[32px] p-8 shadow-sm border border-gray-100 mb-8">
                        <div className="flex flex-col items-center text-center">
                            <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-saffron to-gold text-white flex items-center justify-center text-3xl font-bold shadow-xl mb-4">
                                {userInfo?.name.charAt(0)}
                            </div>
                            <h3 className="text-xl font-display font-bold text-gray-900 leading-tight mb-1">{userInfo?.name}</h3>
                            <span className="text-xs text-saffron font-bold uppercase tracking-widest bg-saffron/5 px-4 py-1.5 rounded-full border border-saffron/10">Member</span>
                        </div>
                    </div>

                    <nav className="space-y-2">
                        {[
                            { id: 'Created', icon: LayoutDashboard, label: 'My Hostings' },
                            { id: 'Joined', icon: CheckCircle2, label: 'Joined Activities' },
                            { id: 'History', icon: History, label: 'Past Gatherings' },
                            { id: 'Settings', icon: Settings, label: 'Profile Settings' },
                        ].map((item) => (
                            <button
                                key={item.id}
                                onClick={() => (item.id === 'Created' || item.id === 'Joined') && setActiveTab(item.id as any)}
                                className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl transition-all ${(item.id === activeTab) ? 'bg-gray-900 text-white shadow-2xl shadow-gray-900/10' : 'text-gray-500 hover:bg-white hover:text-gray-900 hover:shadow-sm'
                                    }`}
                            >
                                <item.icon size={22} />
                                <span className="font-bold">{item.label}</span>
                            </button>
                        ))}
                    </nav>
                </aside>

                {/* Main Content */}
                <main className="flex-1">
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-12 gap-6">
                        <div>
                            <h1 className="text-4xl font-display font-bold text-gray-900 mb-2">Sacred Dashboard</h1>
                            <p className="text-gray-400 font-medium">Manage your spiritual journey and gather with others.</p>
                        </div>
                        <div className="flex flex-wrap gap-3">
                            <button onClick={() => setModalType('Kirtan')} className="flex items-center gap-2 px-6 py-3 bg-white text-gray-900 border border-cream-dark rounded-2xl font-bold hover:border-saffron/50 transition-all shadow-sm">
                                <Plus size={20} className="text-saffron" /> Host Kirtan
                            </button>
                            <button onClick={() => setModalType('Yatra')} className="flex items-center gap-2 px-6 py-3 bg-white text-gray-900 border border-cream-dark rounded-2xl font-bold hover:border-blue-400/50 transition-all shadow-sm">
                                <Plus size={20} className="text-blue-500" /> Plan Yatra
                            </button>
                            <button onClick={() => setModalType('Bhandara')} className="flex items-center gap-2 px-6 py-3 bg-white text-gray-900 border border-cream-dark rounded-2xl font-bold hover:border-orange-400/50 transition-all shadow-sm">
                                <Plus size={20} className="text-orange-500" /> Post Bhandara
                            </button>
                        </div>
                    </div>

                    {loading ? (
                        <div className="flex items-center justify-center h-96">
                            <div className="w-12 h-12 border-4 border-saffron/20 border-t-saffron rounded-full animate-spin"></div>
                        </div>
                    ) : (
                        <div className="space-y-12">
                            {activeTab === 'Created' && (
                                <div className="space-y-8">
                                    {myEvents.length === 0 ? (
                                        <div className="text-center py-24 bg-white rounded-[40px] border border-dashed border-gray-200">
                                            <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center mx-auto mb-6 text-gray-300">
                                                <LayoutDashboard size={32} />
                                            </div>
                                            <h3 className="text-xl font-bold text-gray-900 mb-2">No Hostings Found</h3>
                                            <p className="text-gray-400 font-medium mb-8">Ready to organize a gathering?</p>
                                            <button onClick={() => setModalType('Kirtan')} className="px-8 py-3 bg-saffron text-white rounded-2xl font-bold shadow-lg shadow-saffron/20">Create First Event</button>
                                        </div>
                                    ) : (
                                        <div className="grid grid-cols-1 gap-8">
                                            {myEvents.map((event: any) => (
                                                <div
                                                    key={event._id}
                                                    onClick={() => navigate(`/event/${event._id}`, { state: { from: 'dashboard' } })}
                                                    className="bg-white rounded-[40px] p-8 border border-gray-100 shadow-sm cursor-pointer hover:shadow-lg transition-all"
                                                >
                                                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 pb-6 border-b border-gray-50">
                                                        <div>
                                                            <div className="flex items-center gap-3 mb-2">
                                                                <span className="text-[10px] font-bold tracking-widest uppercase text-saffron bg-saffron/5 px-3 py-1 rounded-full">{event.type}</span>
                                                                <span className="text-xs font-medium text-gray-400 flex items-center gap-1.5"><Clock size={12} /> {event.date}</span>
                                                            </div>
                                                            <h3 className="text-2xl font-display font-bold text-gray-900">{event.title}</h3>
                                                        </div>
                                                        <div className="flex items-center gap-4">
                                                            <div className="text-right">
                                                                <p className="text-xs font-bold text-gray-400 uppercase tracking-tighter">Participants</p>
                                                                <p className="text-2xl font-display font-bold text-gray-900">
                                                                    {event.type === 'Bhandara' ? event.joinedUsers?.length : event.joinRequests?.filter((r: any) => r.status === 'approved').length}
                                                                </p>
                                                            </div>
                                                            <div className="flex items-center gap-2">
                                                                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${event.isApproved ? 'bg-emerald-50 text-emerald-500' : 'bg-amber-50 text-amber-500'}`}>
                                                                    <CheckCircle2 size={24} />
                                                                </div>
                                                                <button
                                                                    onClick={(e) => {
                                                                        e.stopPropagation();
                                                                        setEditingEvent(event);
                                                                    }}
                                                                    className="w-12 h-12 rounded-2xl bg-gray-50 text-gray-400 hover:bg-gray-100 hover:text-gray-900 transition-all flex items-center justify-center border border-gray-100"
                                                                    title="Edit Event"
                                                                >
                                                                    <Edit size={20} />
                                                                </button>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    {event.type !== 'Bhandara' && (
                                                        <div onClick={(e) => e.stopPropagation()}>
                                                            <RequestManager eventId={event._id} requests={event.joinRequests || []} onUpdate={fetchData} />
                                                        </div>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            )}

                            {activeTab === 'Joined' && (
                                <div className="space-y-8">
                                    {joinedEvents.length === 0 ? (
                                        <div className="text-center py-24 bg-white rounded-[40px] border border-dashed border-gray-200">
                                            <p className="text-gray-400 font-medium mb-8">You haven't joined any activities yet.</p>
                                            <button onClick={() => window.location.href = '/'} className="px-8 py-3 bg-gray-900 text-white rounded-2xl font-bold shadow-lg shadow-gray-900/10">Browse Gatherings</button>
                                        </div>
                                    ) : (
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                            {joinedEvents.map((event: any) => (
                                                <div key={event._id} className="relative">
                                                    <EventCard event={event} />
                                                    {event.type !== 'Bhandara' && (
                                                        <div className="absolute top-4 right-4">
                                                            {event.joinRequests?.find((r: any) => r.user === userInfo?._id)?.status === 'approved' ? (
                                                                <span className="bg-emerald-500 text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-lg">APPROVED</span>
                                                            ) : (
                                                                <span className="bg-amber-500 text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-lg">PENDING</span>
                                                            )}
                                                        </div>
                                                    )}
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    )}
                </main>
            </div>

            <CreateKirtanModal isOpen={modalType === 'Kirtan'} onClose={() => setModalType(null)} onSuccess={fetchData} />
            <CreateYatraModal isOpen={modalType === 'Yatra'} onClose={() => setModalType(null)} onSuccess={fetchData} />
            <CreateBhandaraModal isOpen={modalType === 'Bhandara'} onClose={() => setModalType(null)} onSuccess={fetchData} />
            <EditEventModal isOpen={!!editingEvent} event={editingEvent} onClose={() => setEditingEvent(null)} onSuccess={fetchData} />
        </div>
    );
};
