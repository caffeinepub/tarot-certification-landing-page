import { Award, Globe, CheckCircle } from 'lucide-react';

export default function CertificationSection() {
    return (
        <section className="py-20 bg-gradient-to-b from-black to-purple-950">
            <div className="container mx-auto px-4 max-w-4xl text-center">
                <div className="flex justify-center mb-6">
                    <Award className="w-20 h-20 text-amber-400" />
                </div>

                <h2 className="text-4xl md:text-5xl font-bold mb-6 text-amber-400">IPHM UK Accredited Certification</h2>

                <p className="text-xl text-purple-200 mb-8">
                    Upon successful completion, you will receive internationally recognized professional certification
                </p>

                <div className="bg-purple-900/30 backdrop-blur-sm border border-purple-700 rounded-2xl p-8 space-y-6">
                    <div className="flex items-start gap-4">
                        <CheckCircle className="w-6 h-6 text-amber-400 shrink-0 mt-1" />
                        <div className="text-left">
                            <h3 className="font-bold text-lg text-amber-300 mb-1">IPHM UK Accredited Certificate</h3>
                            <p className="text-purple-100">Internationally recognized professional certification</p>
                        </div>
                    </div>

                    <div className="flex items-start gap-4">
                        <Globe className="w-6 h-6 text-amber-400 shrink-0 mt-1" />
                        <div className="text-left">
                            <h3 className="font-bold text-lg text-amber-300 mb-1">International Recognition</h3>
                            <p className="text-purple-100">Recognized globally as a Certified Tarot Reader</p>
                        </div>
                    </div>

                    <div className="flex items-start gap-4">
                        <CheckCircle className="w-6 h-6 text-amber-400 shrink-0 mt-1" />
                        <div className="text-left">
                            <h3 className="font-bold text-lg text-amber-300 mb-1">Professional Practice</h3>
                            <p className="text-purple-100">
                                This certification allows you to practice tarot professionally with credibility
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
