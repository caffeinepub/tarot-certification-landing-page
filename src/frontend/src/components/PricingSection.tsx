import { Button } from './ui/button';
import { CheckCircle, IndianRupee } from 'lucide-react';

interface PricingSectionProps {
    onEnrollClick: () => void;
}

export default function PricingSection({ onEnrollClick }: PricingSectionProps) {
    return (
        <section className="py-20 bg-gradient-to-b from-purple-950 to-black">
            <div className="container mx-auto px-4 max-w-2xl">
                <div className="text-center mb-12">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 text-amber-400">Investment</h2>
                    <p className="text-xl text-purple-200">Professional Tarot Certification Program</p>
                </div>

                <div className="bg-gradient-to-br from-purple-900/50 to-purple-950/50 backdrop-blur-sm border-2 border-amber-400 rounded-3xl p-8 md:p-12 shadow-2xl">
                    <div className="text-center mb-8">
                        <div className="flex items-center justify-center gap-2 mb-2">
                            <IndianRupee className="w-12 h-12 text-amber-400" />
                            <span className="text-6xl md:text-7xl font-bold text-amber-400">4,999</span>
                        </div>
                        <p className="text-xl text-purple-200">One-Time Investment</p>
                        <p className="text-sm text-purple-300 mt-2">No EMI. No Hidden Charges.</p>
                    </div>

                    <div className="space-y-4 mb-8">
                        <div className="flex items-start gap-3">
                            <CheckCircle className="w-6 h-6 text-amber-400 shrink-0 mt-0.5" />
                            <span className="text-lg text-purple-100">Complete Structured Training</span>
                        </div>
                        <div className="flex items-start gap-3">
                            <CheckCircle className="w-6 h-6 text-amber-400 shrink-0 mt-0.5" />
                            <span className="text-lg text-purple-100">Professional Techniques</span>
                        </div>
                        <div className="flex items-start gap-3">
                            <CheckCircle className="w-6 h-6 text-amber-400 shrink-0 mt-0.5" />
                            <span className="text-lg text-purple-100">IPHM Certification</span>
                        </div>
                        <div className="flex items-start gap-3">
                            <CheckCircle className="w-6 h-6 text-amber-400 shrink-0 mt-0.5" />
                            <span className="text-lg text-purple-100">Live Guidance</span>
                        </div>
                        <div className="flex items-start gap-3">
                            <CheckCircle className="w-6 h-6 text-amber-400 shrink-0 mt-0.5" />
                            <span className="text-lg text-purple-100">Recordings Included</span>
                        </div>
                    </div>

                    <Button
                        onClick={onEnrollClick}
                        size="lg"
                        className="w-full bg-amber-500 hover:bg-amber-600 text-black font-bold text-xl py-6 rounded-full shadow-xl hover:scale-105 transition-all"
                    >
                        ENROLL NOW
                    </Button>
                </div>
            </div>
        </section>
    );
}
