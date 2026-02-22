import { useLandingPageContent } from '../hooks/useLandingPageContent';
import { Users, CheckCircle } from 'lucide-react';

export default function WhoIsItForSection() {
    const { data: content } = useLandingPageContent();

    const defaultAudiences = [
        'Absolute beginners',
        'Spiritual seekers',
        'Reiki practitioners wanting to expand',
        'Women wanting to start a professional skill',
        'Coaches & therapists',
        'Anyone serious about structured tarot learning'
    ];

    const audiences = content?.whoIsItForList && content.whoIsItForList.length > 0 
        ? content.whoIsItForList 
        : defaultAudiences;

    return (
        <section className="py-20 bg-gradient-to-b from-purple-950 to-black">
            <div className="container mx-auto px-4 max-w-4xl">
                <div className="text-center mb-12">
                    <div className="flex justify-center mb-4">
                        <Users className="w-16 h-16 text-amber-400" />
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 text-amber-400">Who This Course Is For</h2>
                    <p className="text-xl text-purple-200">This program is ideal for:</p>
                </div>

                <div className="grid md:grid-cols-2 gap-4 mb-8">
                    {audiences.map((audience, index) => (
                        <div
                            key={index}
                            className="flex items-start gap-3 bg-purple-900/30 backdrop-blur-sm border border-purple-700 rounded-lg p-4"
                        >
                            <CheckCircle className="w-6 h-6 text-amber-400 shrink-0 mt-0.5" />
                            <span className="text-lg text-purple-100">{audience}</span>
                        </div>
                    ))}
                </div>

                <div className="text-center bg-amber-500/20 border-2 border-amber-400 rounded-xl p-6">
                    <p className="text-2xl font-bold text-amber-400">No prior experience required.</p>
                </div>
            </div>
        </section>
    );
}
