import React, { useState } from 'react';
import { X, Calendar, MapPin, Users, Music, Info, Loader2, Tag, Home } from 'lucide-react';
import api from '../../api/axios';

interface CreateKirtanModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
}

export const CreateKirtanModal: React.FC<CreateKirtanModalProps> = ({ isOpen, onClose, onSuccess }) => {
    const [formData, setFormData] = useState({
        type: 'Kirtan',
        title: '',
        description: '',
        category: 'Maha Mantra',
        date: '',
        location: '', // City
        venue: '', // Temple Name
        hosts: [''], // Organized by (House owner/Group)
        instruments: [''],
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState('');

    if (!isOpen) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError('');

        // Date validation
        const selectedDate = new Date(formData.date);
        const now = new Date();
        if (selectedDate < now) {
            setError('Please select a future date and time');
            setIsSubmitting(false);
            return;
        }

        const cleanedData = {
            ...formData,
            instruments: formData.instruments.filter(i => i.trim() !== ''),
            hosts: formData.hosts.filter(h => h.trim() !== '')
        };

        try {
            await api.post('/events', cleanedData);
            onSuccess();
            onClose();
        } catch (err: any) {
            setError(err.response?.data?.message || 'Failed to create Kirtan');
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

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />

            <div className="relative bg-white w-full max-w-2xl rounded-[32px] shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                <div className="flex items-center justify-between px-8 py-6 border-b border-gray-100 bg-saffron/5">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-saffron text-white flex items-center justify-center">
                            <Music size={20} />
                        </div>
                        <h2 className="text-2xl font-display font-bold text-gray-900">Host New Kirtan</h2>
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
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-gray-700 ml-1">Kirtan Title</label>
                            <div className="relative">
                                <Info className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                <input
                                    required
                                    className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-saffron/20 border-saffron focus:border-saffron outline-none transition-all"
                                    placeholder="Evening Divine Melodies"
                                    value={formData.title}
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-gray-700 ml-1">Category</label>
                            <div className="relative">
                                <Tag className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                <select
                                    className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-saffron/20 outline-none"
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

                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-gray-700 ml-1">Date & Time</label>
                            <div className="relative">
                                <Calendar className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                <input
                                    required
                                    type="datetime-local"
                                    className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-saffron/20 border-saffron focus:border-saffron outline-none transition-all"
                                    value={formData.date}
                                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-gray-700 ml-1">Temple / Venue Name</label>
                            <div className="relative">
                                <Home className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                <input
                                    required
                                    className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-saffron/20 border-saffron focus:border-saffron outline-none transition-all"
                                    placeholder="Shiva Temple Hall"
                                    value={formData.venue}
                                    onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-gray-700 ml-1">City / Location</label>
                            <div className="relative">
                                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                <input
                                    required
                                    className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-saffron/20 border-saffron focus:border-saffron outline-none transition-all"
                                    placeholder="Vrindavan"
                                    value={formData.location}
                                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="space-y-4 md:col-span-2 bg-gray-50/50 p-6 rounded-[28px] border border-gray-100">
                            <div className="flex items-center justify-between">
                                <label className="text-sm font-semibold text-gray-700 ml-1 flex items-center gap-2">
                                    <Users size={18} className="text-saffron" /> Organized By (Organizers)
                                </label>
                                <button type="button" onClick={addHost} className="text-xs font-bold text-saffron hover:underline">+ Add Organizer</button>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                {formData.hosts.map((host, idx) => (
                                    <div key={idx} className="relative">
                                        <input
                                            required
                                            className="w-full px-4 py-3.5 bg-white border border-gray-200 rounded-2xl focus:ring-2 focus:ring-saffron/20 border-saffron focus:border-saffron outline-none transition-all text-sm"
                                            placeholder="House owner / Group Name"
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
                    </div>

                    <div className="space-y-4 mb-8">
                        <div className="flex items-center justify-between">
                            <label className="text-sm font-semibold text-gray-700 ml-1">Featured Instruments</label>
                            <button type="button" onClick={addInstrument} className="text-xs font-bold text-saffron hover:underline">+ Add Another</button>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                            {formData.instruments.map((inst, idx) => (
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

                    <button type="submit" disabled={isSubmitting} className="w-full btn btn-primary py-4 text-base font-bold flex items-center justify-center gap-2">
                        {isSubmitting ? <Loader2 className="animate-spin" size={20} /> : 'Create Kirtan'}
                    </button>
                </form>
            </div>
        </div>
    );
};
