import React, { useState } from 'react';
import { X, Calendar, MapPin, Users, Loader2, Route, Compass } from 'lucide-react';
import api from '../../api/axios';

interface CreateYatraModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
}

export const CreateYatraModal: React.FC<CreateYatraModalProps> = ({ isOpen, onClose, onSuccess }) => {
    const [formData, setFormData] = useState({
        type: 'Yatra',
        title: '',
        description: '',
        date: '',
        location: '', // General Starting City
        departurePoint: '', // Exact Departure Location
        destination: '', // Target Temple/Destination
        hosts: [''], // Organized by
        yatraRoute: '',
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
            setError(err.response?.data?.message || 'Failed to create Yatra');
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

            <div className="relative bg-white w-full max-w-2xl rounded-[32px] shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                <div className="flex items-center justify-between px-8 py-6 border-b border-gray-100 bg-blue-50/50">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-blue-500 text-white flex items-center justify-center">
                            <Route size={20} />
                        </div>
                        <h2 className="text-2xl font-display font-bold text-gray-900">Plan New Yatra</h2>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-white rounded-full transition-colors font-bold">
                        <X size={24} className="text-gray-400" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-8 space-y-6 max-h-[75vh] overflow-y-auto custom-scrollbar">
                    {error && (
                        <div className="p-4 bg-red-50 border border-red-200 text-red-600 rounded-xl text-sm">
                            {error}
                        </div>
                    )}

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2 col-span-full">
                            <label className="text-sm font-semibold text-gray-700 ml-1">Yatra Title (Name of Journey)</label>
                            <input
                                required
                                className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-blue-500/20 outline-none"
                                placeholder="Vrindavan Kartik Yatra 2026"
                                value={formData.title}
                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-gray-700 ml-1">Destination (Main Temple/Place)</label>
                            <div className="relative">
                                <Compass className="absolute left-4 top-1/2 -translate-y-1/2 text-blue-500" size={18} />
                                <input
                                    required
                                    className="w-full pl-12 pr-4 py-3.5 bg-blue-50/30 border border-blue-200 rounded-2xl outline-none"
                                    placeholder="e.g. Vaishno Devi, Vrindavan"
                                    value={formData.destination}
                                    onChange={(e) => setFormData({ ...formData, destination: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-gray-700 ml-1">Starting Date & Time</label>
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

                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-gray-700 ml-1">Departure Point (Meeting Place)</label>
                            <div className="relative">
                                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                <input
                                    required
                                    className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-2xl outline-none"
                                    placeholder="New Delhi Railway Station"
                                    value={formData.departurePoint}
                                    onChange={(e) => setFormData({ ...formData, departurePoint: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-gray-700 ml-1">Departure City</label>
                            <input
                                required
                                className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-2xl outline-none"
                                placeholder="New Delhi"
                                value={formData.location}
                                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                            />
                        </div>

                        <div className="space-y-2 col-span-full">
                            <label className="text-sm font-semibold text-gray-700 ml-1">Yatra Route (Detailed Path)</label>
                            <textarea
                                className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-2xl outline-none resize-none h-24"
                                placeholder="Delhi -> Mathura -> Vrindavan -> Govardhan"
                                value={formData.yatraRoute}
                                onChange={(e) => setFormData({ ...formData, yatraRoute: e.target.value })}
                            />
                        </div>

                        <div className="space-y-4 col-span-full bg-blue-50/30 p-6 rounded-[28px] border border-blue-100/50">
                            <div className="flex items-center justify-between">
                                <label className="text-sm font-semibold text-gray-700 ml-1 flex items-center gap-2">
                                    <Users size={18} className="text-blue-500" /> Organized By (Organizers)
                                </label>
                                <button type="button" onClick={addHost} className="text-xs font-bold text-blue-600 hover:underline">+ Add Organizer</button>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                {formData.hosts.map((host, idx) => (
                                    <div key={idx} className="relative">
                                        <input
                                            required
                                            className="w-full px-4 py-3.5 bg-white border border-blue-200 rounded-2xl outline-none text-sm"
                                            placeholder="Travel Group / Host Name"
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

                    <button type="submit" disabled={isSubmitting} className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2">
                        {isSubmitting ? <Loader2 className="animate-spin" size={20} /> : 'Create Yatra'}
                    </button>
                </form>
            </div>
        </div>
    );
};
