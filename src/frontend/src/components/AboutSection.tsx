import { useLandingPageContent } from '../hooks/useLandingPageContent';
import { Award, Star } from 'lucide-react';

export default function AboutSection() {
    const { data: content } = useLandingPageContent();

    return (
        <section className="py-20 bg-gradient-to-b from-black to-purple-950">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
                    <div className="order-2 md:order-1">
                        <img
                            src="/assets/generated/InShot_20260222_034843248.jpg"
                            alt="Sanjana Krishnan - Professional Tarot Reader"
                            className="rounded-2xl shadow-2xl w-full"
                        />
                    </div>

                    <div className="order-1 md:order-2">
                        <div className="flex items-center gap-2 mb-4">
                            <Star className="w-6 h-6 text-amber-400 fill-amber-400" />
                            <h2 className="text-4xl md:text-5xl font-bold text-amber-400">About Sanjana Krishnan</h2>
                        </div>

                        <div className="space-y-4 text-lg text-purple-100">
                            <p className="text-xl font-semibold">Hi, I'm Sanjana Krishnan.</p>

                            <div className="flex flex-col gap-2">
                                <div className="flex items-center gap-2">
                                    <Award className="w-5 h-5 text-amber-400" />
                                    <span className="font-semibold">IPHM UK Internationally Accredited Tarot Coach</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Award className="w-5 h-5 text-amber-400" />
                                    <span className="font-semibold">Professional Tarot Reader</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Award className="w-5 h-5 text-amber-400" />
                                    <span className="font-semibold">Trainer & Mentor</span>
                                </div>
                            </div>

                            <p className="text-xl italic border-l-4 border-amber-400 pl-4 py-2">
                                I believe tarot is a skill — not a mystery.
                            </p>

                            <p>
                                In this certification program, I take you step-by-step from foundational understanding to
                                professional-level reading.
                            </p>

                            <p className="font-semibold text-amber-400">No confusion. No guesswork. Only structure.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
