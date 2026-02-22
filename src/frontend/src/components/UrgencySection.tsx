import { Button } from './ui/button';
import { Clock, Users, AlertCircle } from 'lucide-react';

interface UrgencySectionProps {
    onEnrollClick: () => void;
}

export default function UrgencySection({ onEnrollClick }: UrgencySectionProps) {
    return (
        <section className="py-20 bg-gradient-to-b from-black to-purple-950">
            <div className="container mx-auto px-4 max-w-4xl text-center">
                <div className="bg-red-900/20 border-2 border-red-500 rounded-3xl p-8 md:p-12">
                    <AlertCircle className="w-16 h-16 text-red-400 mx-auto mb-6" />

                    <h2 className="text-4xl md:text-5xl font-bold mb-6 text-red-400">Limited Seats Available</h2>

                    <div className="space-y-4 mb-8 text-lg text-purple-100">
                        <div className="flex items-center justify-center gap-3">
                            <Clock className="w-6 h-6 text-amber-400" />
                            <span className="font-semibold">Next Live Batch: 25th February | 8:30 PM IST</span>
                        </div>

                        <div className="flex items-center justify-center gap-3">
                            <Users className="w-6 h-6 text-amber-400" />
                            <span>Limited seats due to interactive live format</span>
                        </div>

                        <p className="text-xl font-bold text-amber-400 mt-6">
                            Registration closes once seats are filled.
                        </p>
                    </div>

                    <Button
                        onClick={onEnrollClick}
                        size="lg"
                        className="bg-amber-500 hover:bg-amber-600 text-black font-bold text-xl px-12 py-6 rounded-full shadow-xl hover:scale-105 transition-all"
                    >
                        SECURE YOUR SEAT NOW
                    </Button>
                </div>
            </div>
        </section>
    );
}
