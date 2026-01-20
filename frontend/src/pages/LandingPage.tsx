import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, Shield, Zap, Heart, ArrowRight, Brain, Database, Lock } from 'lucide-react';

const LandingPage: React.FC = () => {
    return (
        <div className="min-h-screen bg-slate-50 font-sans text-slate-900 overflow-x-hidden">
            {/* Navigation */}
            <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
                <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="bg-blue-600 p-2 rounded-lg">
                            <Activity className="text-white w-6 h-6" />
                        </div>
                        <span className="text-xl font-bold tracking-tight text-slate-800">PrediTrain <span className="text-blue-600">AI</span></span>
                    </div>

                    <div className="flex items-center gap-4">
                        <Link
                            to="/auth/login"
                            className="px-6 py-2.5 text-sm font-bold text-slate-600 hover:text-blue-600 transition-colors"
                        >
                            Log In
                        </Link>
                        <Link
                            to="/auth/signup"
                            className="px-6 py-2.5 text-sm font-bold bg-blue-600 text-white rounded-xl hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all active:scale-95"
                        >
                            Signup
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="pt-40 pb-24 relative">
                {/* Background Decor */}
                <div className="absolute top-0 right-[-10%] w-[600px] h-[600px] bg-blue-100/50 rounded-full blur-3xl -z-10"></div>
                <div className="absolute top-[20%] left-[-5%] w-[400px] h-[400px] bg-indigo-100/50 rounded-full blur-3xl -z-10"></div>

                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className="space-y-8">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-bold border border-blue-100">
                            <Zap className="w-4 h-4" />
                            Next-Gen Clinical Intelligence
                        </div>
                        <h1 className="text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] text-slate-900">
                            The Future of <span className="text-blue-600">Healthcare</span> Delivery.
                        </h1>
                        <p className="text-xl text-slate-500 leading-relaxed max-w-lg font-medium">
                            PrediTrain AI empowers clinicians with real-time predictive analytics, automated discharge summaries, and intelligent patient monitoring.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            <Link
                                to="/auth/signup"
                                className="px-8 py-4 bg-blue-600 text-white rounded-2xl font-bold text-lg hover:bg-blue-700 shadow-2xl shadow-blue-200 transition-all flex items-center justify-center gap-3 group"
                            >
                                Get Started Now
                                <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                            </Link>
                            <button className="px-8 py-4 bg-white text-slate-600 border border-slate-200 rounded-2xl font-bold text-lg hover:bg-slate-50 transition-all flex items-center justify-center gap-3">
                                Watch Demo
                            </button>
                        </div>
                        <div className="flex items-center gap-6 pt-6 grayscale opacity-50">
                            <span className="text-sm font-bold uppercase tracking-widest text-slate-400">Trusted By</span>
                            <div className="flex gap-8 items-center font-bold text-xl text-slate-400 italic">
                                <span>HealthSync</span>
                                <span>MediCloud</span>
                                <span>BioNode</span>
                            </div>
                        </div>
                    </div>

                    <div className="relative">
                        <div className="bg-white p-8 rounded-[2.5rem] shadow-2xl shadow-blue-900/10 border border-slate-100 relative z-10">
                            <div className="space-y-6">
                                <div className="flex items-center justify-between border-b border-slate-50 pb-6">
                                    <div className="flex items-center gap-3">
                                        <div className="w-12 h-12 bg-indigo-50 rounded-xl flex items-center justify-center">
                                            <Brain className="text-indigo-600 w-6 h-6" />
                                        </div>
                                        <div>
                                            <div className="text-sm font-bold text-slate-800">Diagnostic Predictor</div>
                                            <div className="text-xs text-slate-400 font-medium">AI Model Active</div>
                                        </div>
                                    </div>
                                    <div className="text-emerald-500 font-bold text-sm bg-emerald-50 px-3 py-1 rounded-full">98.4% Accuracy</div>
                                </div>
                                <div className="space-y-4">
                                    <div className="h-4 bg-slate-50 rounded-full overflow-hidden">
                                        <div className="h-full bg-blue-500 w-[85%] rounded-full shadow-[0_0_10px_rgba(59,130,246,0.5)] animate-pulse"></div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="bg-slate-50/50 p-4 rounded-2xl border border-slate-100">
                                            <div className="text-2xl font-bold text-slate-800">1.2s</div>
                                            <div className="text-xs text-slate-400 font-bold uppercase tracking-wide mt-1">Processing Time</div>
                                        </div>
                                        <div className="bg-slate-50/50 p-4 rounded-2xl border border-slate-100">
                                            <div className="text-2xl font-bold text-slate-800">PHI</div>
                                            <div className="text-xs text-slate-400 font-bold uppercase tracking-wide mt-1">Encryption Mode</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* Decorative floating elements */}
                        <div className="absolute top-[-20px] right-[-20px] w-40 h-40 bg-blue-600/10 rounded-full blur-2xl animate-pulse"></div>
                        <div className="absolute bottom-[-20px] left-[-20px] w-32 h-32 bg-indigo-600/10 rounded-full blur-2xl animate-pulse"></div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-24 bg-white border-y border-slate-100">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-16 space-y-4">
                        <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight">Built for Clinical Excellence</h2>
                        <p className="text-slate-500 max-w-2xl mx-auto font-medium">Enterprise-grade AI solutions designed by healthcare professionals, for healthcare professionals.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { title: 'Privacy First', icon: Shield, desc: 'HIPAA and GDPR compliant infrastructure ensuring clinical data security.' },
                            { title: 'FHIR Native', icon: Database, desc: 'Seamlessly connects with existing EHR systems via modern FHIR protocols.' },
                            { title: 'Military Grade', icon: Lock, desc: 'End-to-end encryption for all patient health information at rest and in transit.' }
                        ].map((feature, idx) => (
                            <div key={idx} className="p-10 rounded-3xl bg-slate-50 border border-slate-100 hover:border-blue-200 transition-all hover:bg-white hover:shadow-xl group">
                                <feature.icon className="w-10 h-10 text-blue-600 mb-6 group-hover:scale-110 transition-transform" />
                                <h3 className="text-xl font-extrabold text-slate-800 mb-4">{feature.title}</h3>
                                <p className="text-slate-500 font-medium leading-relaxed">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-12 bg-slate-50">
                <div className="max-w-7xl mx-auto px-6 flex flex-col md:row items-center justify-between gap-8">
                    <div className="flex items-center gap-2 grayscale brightness-50">
                        <Activity className="text-slate-900 w-5 h-5" />
                        <span className="text-lg font-bold tracking-tight text-slate-800">PrediTrain AI</span>
                    </div>
                    <div className="text-sm font-medium text-slate-400">
                        &copy; 2026 PrediTrain AI. Empowering healthcare through intelligence.
                    </div>
                    <div className="flex gap-6 text-sm font-bold text-slate-400">
                        <a href="#" className="hover:text-blue-600 transition-colors">Privacy</a>
                        <a href="#" className="hover:text-blue-600 transition-colors">Terms</a>
                        <a href="#" className="hover:text-blue-600 transition-colors">Contact</a>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;
