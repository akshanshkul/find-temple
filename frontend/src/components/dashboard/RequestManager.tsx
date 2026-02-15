import React, { useState } from 'react';
import { Check, X, User, HeartPulse, ClipboardList, Loader2 } from 'lucide-react';
import api from '../../api/axios';

interface RequestManagerProps {
    eventId: string;
    requests: any[];
    onUpdate: () => void;
}

export const RequestManager: React.FC<RequestManagerProps> = ({ eventId, requests, onUpdate }) => {
    const [loadingId, setLoadingId] = useState<string | null>(null);

    const handleUpdateStatus = async (requestId: string, status: 'approved' | 'rejected') => {
        setLoadingId(requestId);
        try {
            await api.put(`/events/${eventId}/request/${requestId}`, { status });
            onUpdate();
        } catch (error) {
            console.error('Failed to update request:', error);
            alert('Failed to update request status');
        } finally {
            setLoadingId(null);
        }
    };

    const pendingRequests = requests.filter(r => r.status === 'pending');

    if (pendingRequests.length === 0) return null;

    return (
        <div className="mt-6 space-y-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-saffron flex items-center gap-2">
                <ClipboardList size={14} /> Pending Join Requests ({pendingRequests.length})
            </h4>
            <div className="grid grid-cols-1 gap-3">
                {pendingRequests.map((req) => (
                    <div key={req._id} className="bg-gray-50 rounded-2xl p-4 border border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex items-start gap-3 text-sm">
                            <div className="w-10 h-10 rounded-xl bg-white border border-gray-100 flex items-center justify-center text-gray-400">
                                <User size={20} />
                            </div>
                            <div>
                                <div className="flex items-center gap-2 mb-1">
                                    <p className="font-bold text-gray-900">{req.name}</p>
                                    <span className="text-[10px] bg-gray-200 text-gray-600 px-2 py-0.5 rounded-full font-bold">AGE {req.age}</span>
                                </div>
                                <div className="flex items-center gap-1.5 text-amber-600 font-medium text-[11px] mb-1">
                                    <HeartPulse size={12} />
                                    <span>Health: {req.healthConditions || 'None'}</span>
                                </div>
                                <p className="text-gray-500 text-xs italic leading-tight">"{req.description}"</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-2 md:self-center self-end">
                            <button
                                onClick={() => handleUpdateStatus(req._id, 'rejected')}
                                disabled={!!loadingId}
                                className="p-2.5 rounded-xl bg-white border border-red-100 text-red-500 hover:bg-red-50 transition-colors shadow-sm"
                            >
                                <X size={18} />
                            </button>
                            <button
                                onClick={() => handleUpdateStatus(req._id, 'approved')}
                                disabled={!!loadingId}
                                className="flex items-center gap-2 px-5 py-2.5 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/10"
                            >
                                {loadingId === req._id ? <Loader2 className="animate-spin" size={18} /> : <Check size={18} />}
                                Approve
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
