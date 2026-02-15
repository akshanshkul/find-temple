import React, { useState, useEffect } from 'react';
import { RecaptchaVerifier, signInWithPhoneNumber } from 'firebase/auth';
import type { ConfirmationResult } from 'firebase/auth';
import { auth } from '../../firebase/config';
import { Phone, CheckCircle2, Loader2, X, ChevronRight } from 'lucide-react';

interface PhoneAuthModalProps {
    isOpen: boolean;
    onClose: () => void;
    onSuccess: (user: any) => void;
}

export const PhoneAuthModal: React.FC<PhoneAuthModalProps> = ({ isOpen, onClose, onSuccess }) => {
    const [phoneNumber, setPhoneNumber] = useState('');
    const [verificationCode, setVerificationCode] = useState('');
    const [step, setStep] = useState<'phone' | 'code'>('phone');
    const [confirmationResult, setConfirmationResult] = useState<ConfirmationResult | null>(null);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (isOpen && step === 'phone') {
            window.recaptchaVerifier = new RecaptchaVerifier(auth, 'recaptcha-container', {
                size: 'invisible',
                callback: () => {
                    console.log('Recaptcha resolved');
                }
            });
        }
    }, [isOpen, step]);

    const handleSendOTP = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const formattedPhone = phoneNumber.startsWith('+') ? phoneNumber : `+91${phoneNumber}`;
            const result = await signInWithPhoneNumber(auth, formattedPhone, window.recaptchaVerifier);
            setConfirmationResult(result);
            setStep('code');
        } catch (err: any) {
            console.error('Phone Auth Error:', err);
            setError(err.message || 'Failed to send OTP. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleVerifyOTP = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            if (!confirmationResult) throw new Error('No confirmation result');
            const result = await confirmationResult.confirm(verificationCode);
            onSuccess(result.user);
        } catch (err: any) {
            console.error('OTP Verification Error:', err);
            setError('Invalid code. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-gray-900/60 backdrop-blur-sm animate-in fade-in duration-300">
            <div className="bg-white w-full max-width-1280 max-w-md rounded-[32px] shadow-2xl overflow-hidden relative border border-white/20">
                <button
                    onClick={onClose}
                    className="absolute right-6 top-6 p-2 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-900 transition-all z-10"
                >
                    <X size={20} />
                </button>

                <div className="p-10">
                    <div className="flex flex-col items-center text-center mb-10">
                        <div className="w-20 h-20 rounded-3xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-6 shadow-inner">
                            <Phone size={36} />
                        </div>
                        <h2 className="text-3xl font-display font-bold text-gray-900 mb-2">
                            {step === 'phone' ? 'Mobile Sign In' : 'Verify Code'}
                        </h2>
                        <p className="text-gray-500 leading-relaxed">
                            {step === 'phone'
                                ? 'Enter your mobile number to receive a secure OTP'
                                : `Enter the 6-digit code sent to ${phoneNumber}`}
                        </p>
                    </div>

                    {error && (
                        <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 rounded-2xl text-sm flex items-center gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
                            {error}
                        </div>
                    )}

                    <div id="recaptcha-container"></div>

                    {step === 'phone' ? (
                        <form onSubmit={handleSendOTP} className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-gray-700 ml-1">Phone Number</label>
                                <div className="relative group">
                                    <div className="absolute left-1 top-1/2 -translate-y-1/2 flex items-center pl-4 pr-3 border-r border-gray-200 text-gray-400 group-focus-within:text-emerald-600 group-focus-within:border-emerald-200 transition-colors">
                                        +91
                                    </div>
                                    <input
                                        type="tel"
                                        required
                                        autoFocus
                                        className="w-full pl-[72px] pr-4 py-4 bg-gray-50 border border-gray-100 rounded-[20px] focus:ring-2 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all text-lg font-medium tracking-wider"
                                        placeholder="9876543210"
                                        value={phoneNumber}
                                        onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                disabled={loading || phoneNumber.length < 10}
                                className="w-full bg-gray-900 text-white py-4 rounded-[20px] font-bold text-lg hover:bg-emerald-600 transition-all shadow-xl shadow-gray-900/10 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-3 group"
                            >
                                {loading ? <Loader2 className="animate-spin" size={24} /> : (
                                    <>
                                        Get Verification Code
                                        <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
                                    </>
                                )}
                            </button>
                        </form>
                    ) : (
                        <form onSubmit={handleVerifyOTP} className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-sm font-semibold text-gray-700 ml-1">OTP Code</label>
                                <input
                                    type="text"
                                    required
                                    autoFocus
                                    className="w-full px-4 py-4 bg-gray-50 border border-gray-100 rounded-[20px] focus:ring-2 focus:ring-emerald-500/10 focus:border-emerald-500 outline-none transition-all text-2xl text-center font-bold tracking-[0.5em]"
                                    placeholder="000000"
                                    maxLength={6}
                                    value={verificationCode}
                                    onChange={(e) => setVerificationCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                                />
                            </div>

                            <div className="flex flex-col gap-3">
                                <button
                                    type="submit"
                                    disabled={loading || verificationCode.length < 6}
                                    className="w-full bg-emerald-600 text-white py-4 rounded-[20px] font-bold text-lg hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-500/20 active:scale-95 flex items-center justify-center gap-3"
                                >
                                    {loading ? <Loader2 className="animate-spin" size={24} /> : (
                                        <>
                                            <CheckCircle2 size={24} />
                                            Verify & Continue
                                        </>
                                    )}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setStep('phone')}
                                    className="w-full py-3 text-gray-400 font-bold hover:text-gray-900 transition-colors"
                                >
                                    Change Phone Number
                                </button>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </div>
    );
};

declare global {
    interface Window {
        recaptchaVerifier: any;
    }
}
