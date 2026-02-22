import { ArrowRight, X, Check } from 'lucide-react';

export default function TransformationSection() {
    return (
        <section className="py-20 bg-gradient-to-b from-black to-purple-950">
            <div className="container mx-auto px-4 max-w-6xl">
                <div className="text-center mb-12">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 text-amber-400">Your Transformation Journey</h2>
                    <p className="text-xl text-purple-200">From confusion to confidence</p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 items-center">
                    <div className="bg-red-900/20 border-2 border-red-500 rounded-2xl p-8">
                        <h3 className="text-3xl font-bold mb-6 text-red-400 flex items-center gap-2">
                            <X className="w-8 h-8" />
                            Before
                        </h3>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <X className="w-6 h-6 text-red-400 shrink-0 mt-0.5" />
                                <span className="text-lg text-purple-100">Confusion</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <X className="w-6 h-6 text-red-400 shrink-0 mt-0.5" />
                                <span className="text-lg text-purple-100">Fear of wrong interpretation</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <X className="w-6 h-6 text-red-400 shrink-0 mt-0.5" />
                                <span className="text-lg text-purple-100">Dependence on guidebooks</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <X className="w-6 h-6 text-red-400 shrink-0 mt-0.5" />
                                <span className="text-lg text-purple-100">Inconsistent readings</span>
                            </li>
                        </ul>
                    </div>

                    <div className="hidden md:flex justify-center">
                        <ArrowRight className="w-16 h-16 text-amber-400" />
                    </div>

                    <div className="bg-green-900/20 border-2 border-green-500 rounded-2xl p-8 md:col-start-2">
                        <h3 className="text-3xl font-bold mb-6 text-green-400 flex items-center gap-2">
                            <Check className="w-8 h-8" />
                            After
                        </h3>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <Check className="w-6 h-6 text-green-400 shrink-0 mt-0.5" />
                                <span className="text-lg text-purple-100">Structured clarity</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <Check className="w-6 h-6 text-green-400 shrink-0 mt-0.5" />
                                <span className="text-lg text-purple-100">Confident delivery</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <Check className="w-6 h-6 text-green-400 shrink-0 mt-0.5" />
                                <span className="text-lg text-purple-100">Professional credibility</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <Check className="w-6 h-6 text-green-400 shrink-0 mt-0.5" />
                                <span className="text-lg text-purple-100">Ethical awareness</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <Check className="w-6 h-6 text-green-400 shrink-0 mt-0.5" />
                                <span className="text-lg text-purple-100">Practical competence</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>
    );
}
