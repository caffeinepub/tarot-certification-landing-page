import { useLandingPageContent } from '../../hooks/useLandingPageContent';
import { useUpdateLandingPageContent } from '../../hooks/useUpdateLandingPageContent';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Label } from '../ui/label';
import { Switch } from '../ui/switch';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import type { SectionVisibility } from '../../backend';

export default function SectionVisibilityToggle() {
    const { data: content, isLoading } = useLandingPageContent();
    const { mutate: updateContent } = useUpdateLandingPageContent();

    const handleToggle = (section: keyof SectionVisibility, value: boolean) => {
        if (!content) return;

        const updatedContent = {
            ...content,
            sectionVisibility: {
                ...content.sectionVisibility,
                [section]: value
            }
        };

        updateContent(updatedContent, {
            onSuccess: () => {
                toast.success(`${section} section ${value ? 'shown' : 'hidden'}`);
            },
            onError: (error) => {
                toast.error('Failed to update visibility', { description: error.message });
            }
        });
    };

    if (isLoading) {
        return (
            <div className="flex justify-center py-12">
                <Loader2 className="w-8 h-8 animate-spin text-amber-400" />
            </div>
        );
    }

    const sections: Array<{ key: keyof SectionVisibility; label: string }> = [
        { key: 'about', label: 'About Sanjana' },
        { key: 'curriculum', label: 'Curriculum' },
        { key: 'certification', label: 'Certification' },
        { key: 'whoIsItFor', label: 'Who This Is For' },
        { key: 'transformation', label: 'Transformation Journey' },
        { key: 'faq', label: 'FAQ' }
    ];

    return (
        <Card className="bg-purple-900/30 backdrop-blur-sm border-purple-700">
            <CardHeader>
                <CardTitle className="text-amber-400">Section Visibility</CardTitle>
                <CardDescription className="text-purple-200">Toggle visibility of landing page sections</CardDescription>
            </CardHeader>
            <CardContent>
                <div className="space-y-6">
                    {sections.map((section) => (
                        <div key={section.key} className="flex items-center justify-between">
                            <Label htmlFor={section.key} className="text-purple-100 text-lg">
                                {section.label}
                            </Label>
                            <Switch
                                id={section.key}
                                checked={content?.sectionVisibility[section.key] || false}
                                onCheckedChange={(checked) => handleToggle(section.key, checked)}
                            />
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
