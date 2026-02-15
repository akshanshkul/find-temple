import React from 'react';

export const Hero: React.FC = () => {
    return (
        <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden bg-gradient-to-b from-cream to-cream-dark">
            {/* Animated Background */}
            <div className="absolute inset-0 opacity-[0.03] animate-drift pointer-events-none"
                style={{
                    backgroundImage: 'radial-gradient(circle at 20% 30%, #FF9933 1px, transparent 1px), radial-gradient(circle at 60% 70%, #D4AF37 1px, transparent 1px)',
                    backgroundSize: '80px 80px, 60px 60px'
                }}
            />

            <div className="relative text-center max-w-4xl px-6 py-12 animate-in fade-in slide-in-from-bottom-8 duration-1000">
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-semibold mb-6 tracking-tight leading-[1.1]">
                    Find Your <span className="bg-gradient-to-r from-saffron to-gold bg-clip-text text-transparent italic">Kirtan Tribe</span>
                </h1>

                <p className="text-lg md:text-xl text-gray-600 mb-10 max-w-2xl mx-auto leading-relaxed">
                    Discover sacred gatherings, communal feasts, and spiritual pilgrimages.
                    A sanctuary for those seeking connection through divine sound.
                </p>

                <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
                    <button className="btn btn-primary px-10 py-4 text-lg">
                        Explore Events
                    </button>
                    <button className="btn btn-secondary px-10 py-4 text-lg">
                        Host a Kirtan
                    </button>
                </div>

                <div className="flex justify-center gap-12 md:gap-24 flex-wrap">
                    {[
                        { label: 'Events Today', value: '24+' },
                        { label: 'Cities Covered', value: '150+' },
                        { label: 'Souls Connected', value: '12k+' }
                    ].map((stat) => (
                        <div key={stat.label} className="text-center group">
                            <div className="font-display text-4xl font-bold text-saffron mb-1 group-hover:scale-110 transition-transform">
                                {stat.value}
                            </div>
                            <div className="text-[11px] uppercase tracking-widest text-gray-400 font-semibold">
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};
