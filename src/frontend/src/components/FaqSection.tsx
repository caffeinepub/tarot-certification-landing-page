import { useLandingPageContent } from '../hooks/useLandingPageContent';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './ui/accordion';
import { HelpCircle } from 'lucide-react';

export default function FaqSection() {
    const { data: content } = useLandingPageContent();

    const defaultFaqs = [
        {
            id: BigInt(1),
            question: 'Is this beginner friendly?',
            answer: 'Yes. No prior knowledge required.',
            index: BigInt(0)
        },
        {
            id: BigInt(2),
            question: 'Will sessions be recorded?',
            answer: 'Yes. You get lifetime access to recordings.',
            index: BigInt(1)
        },
        {
            id: BigInt(3),
            question: 'Will I be able to read professionally?',
            answer: 'Yes. This program is designed to prepare you for professional-level readings.',
            index: BigInt(2)
        },
        {
            id: BigInt(4),
            question: 'Which deck should I use?',
            answer: 'Rider-Waite is recommended, but any tarot deck works.',
            index: BigInt(3)
        },
        {
            id: BigInt(5),
            question: 'Is the certification internationally valid?',
            answer: 'Yes. It is IPHM UK Accredited.',
            index: BigInt(4)
        }
    ];

    const faqs = content?.faqs && content.faqs.length > 0 ? content.faqs : defaultFaqs;

    return (
        <section className="py-20 bg-gradient-to-b from-purple-950 to-black">
            <div className="container mx-auto px-4 max-w-4xl">
                <div className="text-center mb-12">
                    <div className="flex justify-center mb-4">
                        <HelpCircle className="w-16 h-16 text-amber-400" />
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 text-amber-400">Frequently Asked Questions</h2>
                </div>

                <Accordion type="single" collapsible className="space-y-4">
                    {faqs.map((faq) => (
                        <AccordionItem
                            key={Number(faq.id)}
                            value={`faq-${faq.id}`}
                            className="bg-purple-900/30 backdrop-blur-sm border border-purple-700 rounded-xl overflow-hidden"
                        >
                            <AccordionTrigger className="px-6 py-4 hover:no-underline hover:bg-purple-900/50 text-left">
                                <span className="text-lg font-semibold text-amber-300">{faq.question}</span>
                            </AccordionTrigger>
                            <AccordionContent className="px-6 pb-4">
                                <p className="text-purple-100">{faq.answer}</p>
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>
        </section>
    );
}
