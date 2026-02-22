import { useState } from 'react';
import { useLandingPageContent } from '../../hooks/useLandingPageContent';
import { useUpdateLandingPageContent } from '../../hooks/useUpdateLandingPageContent';
import { Button } from '../ui/button';
import { Textarea } from '../ui/textarea';
import { Label } from '../ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Loader2, Save } from 'lucide-react';
import { toast } from 'sonner';
import type { LandingPageContent } from '../../backend';

export default function ContentEditor() {
    const { data: content, isLoading } = useLandingPageContent();
    const { mutate: updateContent, isPending } = useUpdateLandingPageContent();

    const [heroText, setHeroText] = useState('');
    const [aboutSanjana, setAboutSanjana] = useState('');
    const [pricing, setPricing] = useState('');

    const handleSave = (field: keyof LandingPageContent, value: string) => {
        if (!content) return;

        const updatedContent: LandingPageContent = {
            ...content,
            [field]: value
        };

        updateContent(updatedContent, {
            onSuccess: () => {
                toast.success('Content updated successfully!');
            },
            onError: (error) => {
                toast.error('Failed to update content', {
                    description: error.message
                });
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

    return (
        <div className="space-y-6">
            <Card className="bg-purple-900/30 backdrop-blur-sm border-purple-700">
                <CardHeader>
                    <CardTitle className="text-amber-400">Hero Section</CardTitle>
                    <CardDescription className="text-purple-200">Edit the main hero text</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <Label htmlFor="heroText" className="text-purple-100">
                            Hero Text
                        </Label>
                        <Textarea
                            id="heroText"
                            value={heroText || content?.heroText || ''}
                            onChange={(e) => setHeroText(e.target.value)}
                            className="mt-1 bg-purple-950/50 border-purple-700 text-white min-h-[100px]"
                            placeholder="Enter hero section text..."
                        />
                    </div>
                    <Button
                        onClick={() => handleSave('heroText', heroText)}
                        disabled={isPending}
                        className="bg-amber-500 hover:bg-amber-600 text-black"
                    >
                        {isPending ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
                        Save Hero Text
                    </Button>
                </CardContent>
            </Card>

            <Card className="bg-purple-900/30 backdrop-blur-sm border-purple-700">
                <CardHeader>
                    <CardTitle className="text-amber-400">About Sanjana</CardTitle>
                    <CardDescription className="text-purple-200">Edit the about section content</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <Label htmlFor="aboutSanjana" className="text-purple-100">
                            About Text
                        </Label>
                        <Textarea
                            id="aboutSanjana"
                            value={aboutSanjana || content?.aboutSanjana || ''}
                            onChange={(e) => setAboutSanjana(e.target.value)}
                            className="mt-1 bg-purple-950/50 border-purple-700 text-white min-h-[150px]"
                            placeholder="Enter about section text..."
                        />
                    </div>
                    <Button
                        onClick={() => handleSave('aboutSanjana', aboutSanjana)}
                        disabled={isPending}
                        className="bg-amber-500 hover:bg-amber-600 text-black"
                    >
                        {isPending ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
                        Save About Text
                    </Button>
                </CardContent>
            </Card>

            <Card className="bg-purple-900/30 backdrop-blur-sm border-purple-700">
                <CardHeader>
                    <CardTitle className="text-amber-400">Pricing</CardTitle>
                    <CardDescription className="text-purple-200">Edit pricing information</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div>
                        <Label htmlFor="pricing" className="text-purple-100">
                            Pricing Text
                        </Label>
                        <Textarea
                            id="pricing"
                            value={pricing || content?.pricing || ''}
                            onChange={(e) => setPricing(e.target.value)}
                            className="mt-1 bg-purple-950/50 border-purple-700 text-white min-h-[100px]"
                            placeholder="Enter pricing details..."
                        />
                    </div>
                    <Button
                        onClick={() => handleSave('pricing', pricing)}
                        disabled={isPending}
                        className="bg-amber-500 hover:bg-amber-600 text-black"
                    >
                        {isPending ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
                        Save Pricing
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}
