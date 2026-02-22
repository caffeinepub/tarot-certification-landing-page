import { useEffect, useRef } from 'react';
import Hero from '../components/Hero';
import AboutSection from '../components/AboutSection';
import CurriculumSection from '../components/CurriculumSection';
import CertificationSection from '../components/CertificationSection';
import WhoIsItForSection from '../components/WhoIsItForSection';
import TransformationSection from '../components/TransformationSection';
import PricingSection from '../components/PricingSection';
import UrgencySection from '../components/UrgencySection';
import FaqSection from '../components/FaqSection';
import EnrollmentForm from '../components/EnrollmentForm';
import Footer from '../components/Footer';
import { useLandingPageContent } from '../hooks/useLandingPageContent';
import { Loader2 } from 'lucide-react';

export default function LandingPage() {
    const { data: content, isLoading } = useLandingPageContent();
    const enrollFormRef1 = useRef<HTMLDivElement>(null);
    const enrollFormRef2 = useRef<HTMLDivElement>(null);
    const enrollFormRef3 = useRef<HTMLDivElement>(null);

    const scrollToEnrollment = (refIndex: number) => {
        const refs = [enrollFormRef1, enrollFormRef2, enrollFormRef3];
        const targetRef = refs[refIndex];
        if (targetRef.current) {
            targetRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    };

    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-screen bg-gradient-to-b from-purple-950 via-purple-900 to-black">
                <Loader2 className="w-12 h-12 animate-spin text-amber-400" />
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-b from-purple-950 via-purple-900 to-black text-white">
            <Hero onEnrollClick={() => scrollToEnrollment(0)} />

            <div ref={enrollFormRef1} className="container mx-auto px-4 py-12">
                <EnrollmentForm />
            </div>

            {content?.sectionVisibility.about && <AboutSection />}
            {content?.sectionVisibility.curriculum && <CurriculumSection />}
            {content?.sectionVisibility.certification && <CertificationSection />}
            {content?.sectionVisibility.whoIsItFor && <WhoIsItForSection />}
            {content?.sectionVisibility.transformation && <TransformationSection />}

            <div ref={enrollFormRef2}>
                <PricingSection onEnrollClick={() => scrollToEnrollment(1)} />
            </div>

            <div className="container mx-auto px-4 py-12">
                <EnrollmentForm />
            </div>

            <UrgencySection onEnrollClick={() => scrollToEnrollment(2)} />

            {content?.sectionVisibility.faq && <FaqSection />}

            <div ref={enrollFormRef3} className="container mx-auto px-4 py-16">
                <div className="text-center mb-8">
                    <h2 className="text-4xl md:text-5xl font-bold mb-4 text-amber-400">
                        Ready to Begin Your Journey?
                    </h2>
                    <p className="text-xl text-purple-200">
                        Secure your seat before the batch closes.
                    </p>
                </div>
                <EnrollmentForm />
            </div>

            <Footer />
        </div>
    );
}
