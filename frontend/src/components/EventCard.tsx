import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { MapPin, Users, Loader2, Check } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';

interface EventCardProps {
    event: {
        _id: string;
        user?: string; // Add optional user field
        type: string;
        title: string;
        date: string;
        location: string;
        venue?: string;
        host: string;
        hosts?: string[];
        joinedUsers?: string[];
        joinRequests?: any[];
        instruments?: string[];
        yatraRoute?: string;
        destination?: string;
    };
    onJoinRequest?: (event: any) => void;
    onSuccess?: () => void;
}

export const EventCard: React.FC<EventCardProps> = ({ event, onJoinRequest, onSuccess }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const { userInfo } = useAuth();
    const [loading, setLoading] = useState(false);
    const [justJoined, setJustJoined] = useState(false);

    const isOwner = !!(userInfo && userInfo._id === (event as any).user);
    const hasJoined = !!(userInfo && event.joinedUsers?.includes(userInfo._id)) || justJoined;
    const hasRequested = !!(userInfo && event.joinRequests?.some(r => r.user === userInfo._id));

    const handleJoin = async (e: React.MouseEvent) => {
        e.stopPropagation();
        if (!userInfo) {
            alert('Please login to join');
            return;
        }

        if (event.type === 'Bhandara') {
            try {
                setLoading(true);
                await api.post(`/events/${event._id}/join`);
                setJustJoined(true);
                if (onSuccess) onSuccess();
            } catch (err: any) {
                alert(err.response?.data?.message || 'Failed to join');
            } finally {
                setLoading(false);
            }
        } else {
            if (onJoinRequest) onJoinRequest(event);
        }
    };

    return (
        <div
            onClick={() => {
                const navState = location.pathname === '/dashboard' ? { from: 'dashboard' } : undefined;
                navigate(`/event/${event._id}`, { state: navState });
            }}
            className="bg-white rounded-[24px] p-8 border border-cream-dark transition-all duration-300 hover:translate-y-[-8px] hover:shadow-2xl hover:border-saffron/30 group cursor-pointer h-full flex flex-col relative overflow-hidden"
        >
            <div className="flex justify-between items-start mb-6">
                <span className={`text-[10px] font-bold px-4 py-1.5 rounded-full uppercase tracking-widest ${event.type === 'Yatra' ? 'bg-blue-100 text-blue-700' :
                    event.type === 'Bhandara' ? 'bg-orange-100 text-orange-700' :
                        'bg-saffron/10 text-saffron'
                    }`}>
                    {event.type}
                </span>
                <span className="text-xs text-gray-400 font-medium">{event.date}</span>
            </div>

            <h3 className="text-2xl font-display font-semibold text-gray-900 mb-2 group-hover:text-saffron transition-colors">
                {event.title}
            </h3>

            {event.venue && (
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wide mb-4">{event.venue}</p>
            )}

            <div className="flex items-center gap-2 text-gray-500 text-sm mb-6">
                <MapPin size={16} className="text-saffron/60" />
                <span>{event.location}</span>
            </div>

            {event.yatraRoute && (
                <div className="mb-6 p-3 bg-blue-50/50 rounded-xl border border-blue-100/50">
                    <p className="text-[10px] uppercase font-bold text-blue-400 mb-1 tracking-widest italic">Journey Path</p>
                    <p className="text-xs text-blue-700 font-medium leading-relaxed">{event.yatraRoute}</p>
                </div>
            )}

            <div className="flex items-center gap-3 mb-6 pt-4 border-t border-cream-dark">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-saffron to-gold flex items-center justify-center text-white text-xs font-bold">
                    {(event.hosts?.[0] || event.host)?.charAt(0) || 'S'}
                </div>
                <div className="flex flex-col">
                    <span className="text-[10px] text-gray-400 uppercase font-bold tracking-tighter">Organized by</span>
                    <span className="text-sm font-medium text-gray-600">
                        {event.hosts?.length ? (
                            <>
                                {event.hosts[0]}
                                {event.hosts.length > 1 && (
                                    <span className="ml-1 text-saffron font-bold text-xs">
                                        +{event.hosts.length - 1} more
                                    </span>
                                )}
                            </>
                        ) : event.host}
                    </span>
                </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-8 flex-grow">
                {event.instruments?.map((inst) => (
                    <span key={inst} className="bg-cream-dark/50 text-gray-600 text-[11px] px-3 py-1 rounded-full border border-cream-dark/30">
                        {inst}
                    </span>
                ))}
            </div>

            <div className="flex items-center justify-between mt-auto">
                <div className="flex flex-col">
                    <div className="flex items-center gap-2 text-gray-400 text-xs font-bold uppercase tracking-wider">
                        <Users size={14} />
                        {event.type === 'Bhandara' ? 'Coming' : 'Joining'}
                    </div>
                    <span className="text-lg font-bold text-gray-900 ml-5">
                        {event.type === 'Bhandara' ? (event.joinedUsers?.length || 0) + (justJoined ? 1 : 0) : event.joinRequests?.filter(r => r.status === 'approved').length || 0}
                    </span>
                </div>

                {!isOwner && (
                    <button
                        disabled={loading || hasJoined || hasRequested}
                        onClick={handleJoin}
                        className={`px-8 py-3 rounded-2xl font-bold transition-all flex items-center gap-2 ${hasJoined || hasRequested
                            ? 'bg-emerald-50 text-emerald-600 border border-emerald-100 cursor-default'
                            : 'bg-gray-900 text-white hover:bg-saffron hover:shadow-lg active:scale-95'
                            }`}
                    >
                        {loading ? <Loader2 size={18} className="animate-spin" /> :
                            hasJoined ? <><Check size={18} /> Joined</> :
                                hasRequested ? 'Requested' : 'Join'}
                    </button>
                )}
            </div>
        </div>
    );
};
