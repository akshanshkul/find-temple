import React, { useState } from 'react';
import { X, HeartPulse, ClipboardList, User, Loader2 } from 'lucide-react';
import api from '../../api/axios';

interface JoinRequestModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: () => void;
    eventId: string | null;
    eventType: string | null;
    eventTitle: string | null;
}

export const JoinRequestModal: React.FC<JoinRequestModalProps> = ({
    isOpen, onClose, onSuccess, eventId, eventType, eventTitle
}) => {
    const [formData, setFormData] = useState({
        age: '',
        healthConditions: '',
        description: '',
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState('');

    if (!isOpen || !eventId) return null;

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError('');

        try {
            await api.post(`/events/${eventId}/join`, {
                ...formData,
                age: parseInt(formData.age)
            });
            onSuccess();
            onClose();
        } catch (err: any) {
            setError(err.response?.data?.message || 'Failed to send join request');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={onClose} />

            <div className="relative bg-white w-full max-w-lg rounded-[32px] shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                <div className="flex items-center justify-between px-8 py-6 border-b border-gray-100 bg-emerald-50/50">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center">
                            <ClipboardList size={20} />
                        </div>
                        <div>
                            <h2 className="text-xl font-display font-bold text-gray-900">Join Request</h2>
                            <p className="text-xs text-emerald-600 font-medium">{eventTitle}</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-white rounded-full transition-colors font-bold">
                        <X size={24} className="text-gray-400" />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="p-8 space-y-6">
                    <div className="bg-amber-50 border border-amber-200 p-4 rounded-2xl flex gap-3">
                        <HeartPulse size={20} className="text-amber-600 shrink-0" />
                        <p className="text-xs text-amber-800 leading-relaxed font-medium">
                            For {eventType === 'Yatra' ? 'traveling' : 'hosting'} events, we require basic health details to ensure your safety and comfort.
                        </p>
                    </div>

                    {error && (
                        <div className="p-4 bg-red-50 border border-red-200 text-red-600 rounded-xl text-sm">
                            {error}
                        </div>
                    )}

                    <div className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-gray-700 ml-1">Your Age</label>
                            <div className="relative">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                                <input
                                    required
                                    type="number"
                                    className="w-full pl-12 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-emerald-500/20 outline-none"
                                    placeholder="e.g. 24"
                                    value={formData.age}
                                    onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-gray-700 ml-1">Health Conditions (Sugar, BP, etc.)</label>
                            <input
                                className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-emerald-500/20 outline-none"
                                placeholder="Mention any conditions or 'None'"
                                value={formData.healthConditions}
                                onChange={(e) => setFormData({ ...formData, healthConditions: e.target.value })}
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-semibold text-gray-700 ml-1">About Your Health / Additional Info</label>
                            <textarea
                                required
                                className="w-full px-4 py-3.5 bg-gray-50 border border-gray-200 rounded-2xl focus:ring-2 focus:ring-emerald-500/20 outline-none resize-none h-24"
                                placeholder="Briefly describe your health or any requirements"
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                            />
                        </div>
                    </div>

                    <button type="submit" disabled={isSubmitting} className="w-full bg-emerald-600 text-white py-4 rounded-2xl font-bold hover:bg-emerald-700 transition-colors flex items-center justify-center gap-2">
                        {isSubmitting ? <Loader2 className="animate-spin" size={20} /> : 'Send Request'}
                    </button>
                </form>
            </div>
        </div>
    );
};
