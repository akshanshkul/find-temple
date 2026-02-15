import React, { useState } from 'react';
import { X, MapPin, Info, Loader2, Utensils, Calendar, Users } from 'lucide-react';
import api from '../../api/axios';

interface CreateBhandaraModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
}

export const CreateBhandaraModal: React.FC<CreateBhandaraModalProps> = ({ isOpen, onClose, onSuccess }) => {
    const [formData, setFormData] = useState({
        type: 'Bhandara',
        title: '', // Name
        location: '', // Place
        date: '', // Now it will be specified
        hosts: ['Local Sevadars'],
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState('');

    if (!isOpen) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError('');

        const selectedDate = new Date(formData.date);
        if (selectedDate < new Date()) {
            setError('Please select a future date and time');
            setIsSubmitting(false);
            return;
        }

        const cleanedData = {
            ...formData,
            hosts: formData.hosts.filter(h => h.trim() !== '')
        };

        try {
            await api.post('/events', cleanedData);
            onSuccess();
            onClose();
        } catch (err: any) {
            setError(err.response?.data?.message || 'Failed to create Bhandara');
        } finally {
            setIsSubmitting(false);
        }
    };

    const addHost = () => {
        setFormData({ ...formData, hosts: [...formData.hosts, ''] });
    };

    const updateHost = (index: number, value: string) => {
        const newHosts = [...formData.hosts];
        newHosts[index] = value;
        setFormData({ ...formData, hosts: newHosts });
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />

            <div className="relative bg-white w-full max-w-lg rounded-[32px] shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                <div className="flex items-center justify-between px-8 py-6 border-b border-gray-100 bg-orange-50/50">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-orange-500 text-white flex items-center justify-center">
                            <Utensils size={20} />
                        </div>
                        <h2 className="text-2xl font-display font-bold text-gray-900">Create Bhandara</h2>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-white rounded-full transition-colors">
                        <X size={24} className="text-gray-400" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-8 space-y-6">
                    {error && (
                        <div className="p-4 bg-red-50 border border-red-200 text-red-600 rounded-xl text-sm">
                            {error}
                        </div>
                    )}

                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-gray-700 ml-1">Bhandara Name</label>
                        <div className="relative">
                            <Info className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <input
                                required
                                className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-orange-500/20 outline-none"
                                placeholder="Sunday Holy Feast"
                                value={formData.title}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-gray-700 ml-1">Place / Location</label>
                        <div className="relative">
                            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <input
                                required
                                className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-orange-500/20 outline-none"
                                placeholder="Outside Ganesh Temple"
                                value={formData.location}
                                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-gray-700 ml-1">Date & Time</label>
                        <div className="relative">
                            <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                            <input
                                required
                                type="datetime-local"
                                className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-orange-500/20 outline-none"
                                value={formData.date}
                                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="space-y-4 bg-orange-50/50 p-6 rounded-[28px] border border-orange-100/50">
                        <div className="flex items-center justify-between">
                            <label className="text-sm font-semibold text-gray-700 ml-1 flex items-center gap-2">
                                <Users size={18} className="text-orange-500" /> Organizers
                            </label>
                            <button type="button" onClick={addHost} className="text-xs font-bold text-orange-600 hover:underline">+ Add Organizer</button>
                        </div>
                        <div className="grid grid-cols-1 gap-3">
                            {formData.hosts.map((host, idx) => (
                                <div key={idx} className="relative">
                                    <input
                                        required
                                        className="w-full px-4 py-3.5 bg-white border border-gray-200 rounded-2xl outline-none text-sm"
                                        placeholder="Organizer Name"
                                        value={host}
                                        onChange={(e) => updateHost(idx, e.target.value)}
                                    />
                                    {formData.hosts.length > 1 && (
                                        <button
                                            type="button"
                                            onClick={() => {
                                                const newHosts = formData.hosts.filter((_, i) => i !== idx);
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

                    <div className="pt-2">
                        <button type="submit" disabled={isSubmitting} className="w-full bg-orange-600 text-white py-4 rounded-2xl font-bold hover:bg-orange-700 transition-colors flex items-center justify-center gap-2">
                            {isSubmitting ? <Loader2 className="animate-spin" size={20} /> : 'Post Bhandara'}
                        </button>
                        <p className="text-center text-[10px] text-gray-400 mt-4 uppercase tracking-widest">
                            Spreading Joy through Prasad
                        </p>
                    </div>
                </form>
            </div>
        </div>
    );
};
