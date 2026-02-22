import { useLandingPageContent } from '../hooks/useLandingPageContent';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { BookOpen, GraduationCap } from 'lucide-react';

export default function CurriculumSection() {
    const { data: content } = useLandingPageContent();

    return (
        <section className="py-20 bg-gradient-to-b from-purple-950 to-black">
            <div className="container mx-auto px-4 max-w-5xl">
                <div className="text-center mb-12">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 text-amber-400">What You Will Learn</h2>
                    <p className="text-xl text-purple-200">Complete 2-Phase Professional Training Program</p>
                </div>

                <Accordion type="single" collapsible className="space-y-6">
                    <AccordionItem
                        value="foundation"
                        className="bg-purple-900/30 backdrop-blur-sm border border-purple-700 rounded-xl overflow-hidden"
                    >
                        <AccordionTrigger className="px-6 py-4 hover:no-underline hover:bg-purple-900/50">
                            <div className="flex items-center gap-3 text-left">
                                <BookOpen className="w-8 h-8 text-amber-400 shrink-0" />
                                <div>
                                    <h3 className="text-2xl font-bold text-amber-400">Phase 1: Foundation Level</h3>
                                    <p className="text-purple-200 text-sm">Build clarity and structure</p>
                                </div>
                            </div>
                        </AccordionTrigger>
                        <AccordionContent className="px-6 pb-6">
                            <div className="space-y-6 pt-4">
                                <div>
                                    <h4 className="font-bold text-lg mb-2 text-amber-300">Tarot Basics</h4>
                                    <ul className="list-disc list-inside space-y-1 text-purple-100">
                                        <li>Understanding Tarot Energy & Intuition</li>
                                        <li>History & philosophy of tarot</li>
                                        <li>How tarot actually works</li>
                                        <li>Myth vs reality</li>
                                    </ul>
                                </div>

                                <div>
                                    <h4 className="font-bold text-lg mb-2 text-amber-300">Card System Understanding</h4>
                                    <ul className="list-disc list-inside space-y-1 text-purple-100">
                                        <li>Major Arcana Deep Study</li>
                                        <li>Minor Arcana Breakdown (Suits, Elements, Numbers)</li>
                                        <li>Court Cards (personality archetypes)</li>
                                    </ul>
                                </div>

                                <div>
                                    <h4 className="font-bold text-lg mb-2 text-amber-300">Interpretation Skills</h4>
                                    <ul className="list-disc list-inside space-y-1 text-purple-100">
                                        <li>Upright & Reversal Interpretation</li>
                                        <li>Context-based reading</li>
                                        <li>Understanding combinations</li>
                                        <li>Developing intuition without guessing</li>
                                    </ul>
                                </div>

                                <div>
                                    <h4 className="font-bold text-lg mb-2 text-amber-300">Spreads & Application</h4>
                                    <ul className="list-disc list-inside space-y-1 text-purple-100">
                                        <li>Basic 1–3 Card Spreads</li>
                                        <li>Past-Present-Future</li>
                                        <li>Situation-Action-Outcome</li>
                                    </ul>
                                </div>

                                <div>
                                    <h4 className="font-bold text-lg mb-2 text-amber-300">Practical Skills</h4>
                                    <ul className="list-disc list-inside space-y-1 text-purple-100">
                                        <li>Question Framing Techniques</li>
                                        <li>Connecting with Your Deck</li>
                                        <li>Strengthening Intuition</li>
                                        <li>Energy cleansing techniques</li>
                                    </ul>
                                </div>
                            </div>
                        </AccordionContent>
                    </AccordionItem>

                    <AccordionItem
                        value="professional"
                        className="bg-purple-900/30 backdrop-blur-sm border border-purple-700 rounded-xl overflow-hidden"
                    >
                        <AccordionTrigger className="px-6 py-4 hover:no-underline hover:bg-purple-900/50">
                            <div className="flex items-center gap-3 text-left">
                                <GraduationCap className="w-8 h-8 text-amber-400 shrink-0" />
                                <div>
                                    <h3 className="text-2xl font-bold text-amber-400">Phase 2: Professional Level</h3>
                                    <p className="text-purple-200 text-sm">Prepare for real client work</p>
                                </div>
                            </div>
                        </AccordionTrigger>
                        <AccordionContent className="px-6 pb-6">
                            <div className="space-y-6 pt-4">
                                <div>
                                    <h4 className="font-bold text-lg mb-2 text-amber-300">Advanced Reading Techniques</h4>
                                    <ul className="list-disc list-inside space-y-1 text-purple-100">
                                        <li>Multi-card interpretation</li>
                                        <li>Cross-analysis</li>
                                        <li>Story-based reading</li>
                                        <li>Predictive frameworks</li>
                                    </ul>
                                </div>

                                <div>
                                    <h4 className="font-bold text-lg mb-2 text-amber-300">Specialized Readings</h4>
                                    <ul className="list-disc list-inside space-y-1 text-purple-100">
                                        <li>Love, Career, Finance & Life Readings</li>
                                        <li>Decision-based readings</li>
                                    </ul>
                                </div>

                                <div>
                                    <h4 className="font-bold text-lg mb-2 text-amber-300">Professional Spreads</h4>
                                    <ul className="list-disc list-inside space-y-1 text-purple-100">
                                        <li>Celtic Cross</li>
                                        <li>Timeline Spread</li>
                                        <li>Horseshoe Spread</li>
                                        <li>Custom spread creation</li>
                                    </ul>
                                </div>

                                <div>
                                    <h4 className="font-bold text-lg mb-2 text-amber-300">Client Handling</h4>
                                    <ul className="list-disc list-inside space-y-1 text-purple-100">
                                        <li>Client Handling & Communication</li>
                                        <li>Managing client expectations</li>
                                        <li>Tarot Ethics & Boundaries</li>
                                        <li>Emotional sensitivity</li>
                                    </ul>
                                </div>

                                <div>
                                    <h4 className="font-bold text-lg mb-2 text-amber-300">Energy Management</h4>
                                    <ul className="list-disc list-inside space-y-1 text-purple-100">
                                        <li>Energy Protection & Deck Cleansing</li>
                                        <li>Clearing after sessions</li>
                                        <li>Avoiding emotional drain</li>
                                    </ul>
                                </div>

                                <div>
                                    <h4 className="font-bold text-lg mb-2 text-amber-300">Confidence Building</h4>
                                    <ul className="list-disc list-inside space-y-1 text-purple-100">
                                        <li>Structuring Professional Sessions</li>
                                        <li>Speaking with clarity</li>
                                        <li>Delivering sensitive messages</li>
                                        <li>Building Confidence as a Reader</li>
                                    </ul>
                                </div>
                            </div>
                        </AccordionContent>
                    </AccordionItem>
                </Accordion>
            </div>
        </section>
    );
}
