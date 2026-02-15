import React, { useState, useEffect } from 'react';
import { X, Calendar, MapPin, Users, Music, Info, Loader2, Tag, Home, Route, Compass, Utensils } from 'lucide-react';
import api from '../../api/axios';

interface EditEventModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
    event: any;
}

export const EditEventModal: React.FC<EditEventModalProps> = ({ isOpen, onClose, onSuccess, event }) => {
    const [formData, setFormData] = useState<any>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        if (event) {
            setFormData({
                ...event,
                instruments: event.instruments || [''],
                hosts: event.hosts || (event.host ? [event.host] : [''])
            });
        }
    }, [event]);

    if (!isOpen || !formData) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError('');

        const cleanedData = {
            ...formData,
            instruments: formData.instruments?.filter((i: string) => i.trim() !== ''),
            hosts: formData.hosts?.filter((h: string) => h.trim() !== '')
        };

        const selectedDate = new Date(formData.date);
        if (selectedDate < new Date()) {
            setError('Please select a future date and time');
            setIsSubmitting(false);
            return;
        }

        try {
            await api.put(`/events/${event._id}`, cleanedData);
            onSuccess();
            onClose();
        } catch (err: any) {
            setError(err.response?.data?.message || 'Failed to update event');
        } finally {
            setIsSubmitting(false);
        }
    };

    const addInstrument = () => {
        setFormData({ ...formData, instruments: [...formData.instruments, ''] });
    };

    const updateInstrument = (index: number, value: string) => {
        const newInstruments = [...formData.instruments];
        newInstruments[index] = value;
        setFormData({ ...formData, instruments: newInstruments });
    };

    const addHost = () => {
        setFormData({ ...formData, hosts: [...formData.hosts, ''] });
    };

    const updateHost = (index: number, value: string) => {
        const newHosts = [...formData.hosts];
        newHosts[index] = value;
        setFormData({ ...formData, hosts: newHosts });
    };

    const isKirtan = formData.type === 'Kirtan';
    const isYatra = formData.type === 'Yatra';

    const getIcon = () => {
        if (isKirtan) return <Music size={20} />;
        if (isYatra) return <Route size={20} />;
        return <Utensils size={20} />;
    };

    const getThemeClass = () => {
        if (isKirtan) return 'bg-saffron text-white';
        if (isYatra) return 'bg-blue-500 text-white';
        return 'bg-orange-500 text-white';
    };

    const getHeaderBg = () => {
        if (isKirtan) return 'bg-saffron/5';
        if (isYatra) return 'bg-blue-50/50';
        return 'bg-orange-50/50';
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />

            <div className="relative bg-white w-full max-w-2xl rounded-[32px] shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                <div className={`flex items-center justify-between px-8 py-6 border-b border-gray-100 ${getHeaderBg()}`}>
                    <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${getThemeClass()}`}>
                            {getIcon()}
                        </div>
                        <h2 className="text-2xl font-display font-bold text-gray-900">Edit {formData.type}</h2>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-white rounded-full transition-colors font-bold">
                        <X size={24} className="text-gray-400" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-8 max-h-[75vh] overflow-y-auto custom-scrollbar">
                    {error && (
                        <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-600 rounded-xl text-sm">
                            {error}
                        </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                        <div className="space-y-2 col-span-full">
                            <label className="text-sm font-semibold text-gray-700 ml-1">Title</label>
                            <div className="relative">
                                <Info className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                <input
                                    required
                                    className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-opacity-20 outline-none"
                                    value={formData.title}
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                />
                            </div>
                        </div>

                        {isKirtan && (
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-gray-700 ml-1">Category</label>
                                <div className="relative">
                                    <Tag className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                    <select
                                        className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-2xl outline-none"
                                        value={formData.category}
                                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                    >
                                        <option>Maha Mantra</option>
                                        <option>Bhajan</option>
                                        <option>Classical</option>
                                        <option>Ecstatic</option>
                                    </select>
                                </div>
                            </div>
                        )}

                        {isYatra && (
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-gray-700 ml-1">Destination</label>
                                <div className="relative">
                                    <Compass className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-500" size={18} />
                                    <input
                                        required
                                        className="w-full pl-12 pr-4 py-3.5 bg-blue-50/30 border border-blue-200 rounded-2xl outline-none"
                                        value={formData.destination}
                                        onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                                    />
                                </div>
                            </div>
                        )}

                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-gray-700 ml-1">Date & Time</label>
                            <div className="relative">
                                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                <input
                                    required
                                    type="datetime-local"
                                    className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-2xl outline-none"
                                    value={formData.date}
                                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                />
                            </div>
                        </div>

                        {!isYatra && (
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-gray-700 ml-1">Venue Name</label>
                                <div className="relative">
                                    <Home className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                    <input
                                        required
                                        className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-2xl outline-none"
                                        value={formData.venue || ''}
                                        onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
                                    />
                                </div>
                            </div>
                        )}

                        {isYatra && (
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-gray-700 ml-1">Departure Point</label>
                                <div className="relative">
                                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                    <input
                                        required
                                        className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-2xl outline-none"
                                        value={formData.departurePoint || ''}
                                        onChange={(e) => setFormData({ ...formData, departurePoint: e.target.value })}
                                    />
                                </div>
                            </div>
                        )}

                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-gray-700 ml-1">{isYatra ? 'Departure City' : 'City / Location'}</label>
                            <div className="relative">
                                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                <input
                                    required
                                    className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-2xl outline-none"
                                    value={formData.location}
                                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className={`space-y-4 md:col-span-2 p-6 rounded-[28px] border ${isKirtan ? 'bg-saffron/5 border-saffron/10' : isYatra ? 'bg-blue-50/50 border-blue-100' : 'bg-orange-50/50 border-orange-100'}`}>
                            <div className="flex items-center justify-between">
                                <label className="text-sm font-semibold text-gray-700 ml-1 flex items-center gap-2">
                                    <Users size={18} className={isKirtan ? 'text-saffron' : isYatra ? 'text-blue-500' : 'text-orange-500'} /> Organizers (Hosts)
                                </label>
                                <button type="button" onClick={addHost} className={`text-xs font-bold hover:underline ${isKirtan ? 'text-saffron' : isYatra ? 'text-blue-600' : 'text-orange-600'}`}>+ Add Organizer</button>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                {formData.hosts.map((host: string, idx: number) => (
                                    <div key={idx} className="relative">
                                        <input
                                            required
                                            className="w-full px-4 py-3.5 bg-white border border-gray-200 rounded-2xl outline-none text-sm transition-all focus:ring-2 focus:ring-opacity-20"
                                            placeholder="Organizer Name"
                                            value={host}
                                            onChange={(e) => updateHost(idx, e.target.value)}
                                        />
                                        {formData.hosts.length > 1 && (
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    const newHosts = formData.hosts.filter((_: any, i: number) => i !== idx);
                                                    setFormData({ ...formData, hosts: newHosts });
                                                }}
                                                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-300 hover:text-red-500 transition-colors"
                                            >
                                                <X size={16} />
                                            </button>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>

                        {isYatra && (
                            <div className="space-y-2 col-span-full">
                                <label className="text-sm font-semibold text-gray-700 ml-1">Yatra Route</label>
                                <textarea
                                    className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-2xl outline-none resize-none h-24"
                                    value={formData.yatraRoute || ''}
                                    onChange={(e) => setFormData({ ...formData, yatraRoute: e.target.value })}
                                />
                            </div>
                        )}

                        <div className="space-y-2 col-span-full">
                            <label className="text-sm font-semibold text-gray-700 ml-1">Description</label>
                            <textarea
                                className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-2xl outline-none resize-none h-24"
                                value={formData.description || ''}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            />
                        </div>
                    </div>

                    {isKirtan && (
                        <div className="space-y-4 mb-8">
                            <div className="flex items-center justify-between">
                                <label className="text-sm font-semibold text-gray-700 ml-1">Featured Instruments</label>
                                <button type="button" onClick={addInstrument} className={`text-xs font-bold text-saffron hover:underline`}>+ Add Another</button>
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                {formData.instruments.map((inst: string, idx: number) => (
                                    <input
                                        key={idx}
                                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-2xl outline-none text-sm"
                                        placeholder="e.g. Mridanga"
                                        value={inst}
                                        onChange={(e) => updateInstrument(idx, e.target.value)}
                                    />
                                ))}
                            </div>
                        </div>
                    )}

                    <button
                        type="submit"
                        disabled={isSubmitting}
                        className={`w-full py-4 text-base font-bold flex items-center justify-center gap-2 rounded-2xl transition-all shadow-lg active:scale-95 ${isKirtan ? 'bg-saffron text-white hover:bg-saffron/90' :
                            isYatra ? 'bg-blue-600 text-white hover:bg-blue-700' :
                                'bg-orange-600 text-white hover:bg-orange-700'
                            }`}
                    >
                        {isSubmitting ? <Loader2 className="animate-spin" size={20} /> : `Update ${formData.type}`}
                    </button>
                </form>
            </div>
        </div>
    );
};
