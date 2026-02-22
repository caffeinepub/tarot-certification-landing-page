import { useLandingPageContent } from '../hooks/useLandingPageContent';
import { useCountdown } from '../hooks/useCountdown';
import { Button } from './ui/button';
import { Calendar, Clock, Award } from 'lucide-react';

interface HeroProps {
    onEnrollClick: () => void;
}

export default function Hero({ onEnrollClick }: HeroProps) {
    const { data: content } = useLandingPageContent();
    const countdown = useCountdown(content?.countdownTarget ? Number(content.countdownTarget) / 1_000_000 : 0);

    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
            <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage: `url(/assets/generated/file_00000000d4b87208bd56256b0f305a59.png)`,
                    filter: 'brightness(0.4)'
                }}
            />

            <div className="relative z-10 container mx-auto px-4 py-20 text-center">
                <h1 className="text-5xl md:text-7xl font-bold mb-6 text-amber-400 drop-shadow-2xl">
                    Become a Certified Professional Tarot Reader
                </h1>

                <p className="text-2xl md:text-3xl mb-8 text-purple-100 font-light max-w-4xl mx-auto">
                    From Beginner to Confident Professional — In One Structured Program
                </p>

                <div className="flex flex-wrap justify-center gap-6 mb-12 text-lg">
                    <div className="flex items-center gap-2 bg-purple-900/50 backdrop-blur-sm px-6 py-3 rounded-full">
                        <Calendar className="w-5 h-5 text-amber-400" />
                        <span>Next Live Batch: 25th Feb</span>
                    </div>
                    <div className="flex items-center gap-2 bg-purple-900/50 backdrop-blur-sm px-6 py-3 rounded-full">
                        <Clock className="w-5 h-5 text-amber-400" />
                        <span>8:30 PM IST</span>
                    </div>
                    <div className="flex items-center gap-2 bg-purple-900/50 backdrop-blur-sm px-6 py-3 rounded-full">
                        <Award className="w-5 h-5 text-amber-400" />
                        <span>IPHM UK Accredited</span>
                    </div>
                </div>

                {countdown.isExpired ? (
                    <div className="text-3xl font-bold text-amber-400 mb-8">Batch Started</div>
                ) : (
                    <div className="mb-8">
                        <p className="text-xl mb-4 text-purple-200">Enrollment Closes In:</p>
                        <div className="flex justify-center gap-4 text-center">
                            <div className="bg-purple-900/70 backdrop-blur-sm px-6 py-4 rounded-lg min-w-[100px]">
                                <div className="text-4xl font-bold text-amber-400">{countdown.days}</div>
                                <div className="text-sm text-purple-200">Days</div>
                            </div>
                            <div className="bg-purple-900/70 backdrop-blur-sm px-6 py-4 rounded-lg min-w-[100px]">
                                <div className="text-4xl font-bold text-amber-400">{countdown.hours}</div>
                                <div className="text-sm text-purple-200">Hours</div>
                            </div>
                            <div className="bg-purple-900/70 backdrop-blur-sm px-6 py-4 rounded-lg min-w-[100px]">
                                <div className="text-4xl font-bold text-amber-400">{countdown.minutes}</div>
                                <div className="text-sm text-purple-200">Minutes</div>
                            </div>
                            <div className="bg-purple-900/70 backdrop-blur-sm px-6 py-4 rounded-lg min-w-[100px]">
                                <div className="text-4xl font-bold text-amber-400">{countdown.seconds}</div>
                                <div className="text-sm text-purple-200">Seconds</div>
                            </div>
                        </div>
                    </div>
                )}

                <Button
                    onClick={onEnrollClick}
                    size="lg"
                    className="bg-amber-500 hover:bg-amber-600 text-black font-bold text-xl px-12 py-6 rounded-full shadow-2xl hover:scale-105 transition-all"
                >
                    ENROLL NOW – ₹4,999
                </Button>

                <p className="mt-6 text-purple-200">Limited Live Seats. Registration Closes Soon.</p>
            </div>
        </section>
    );
}
