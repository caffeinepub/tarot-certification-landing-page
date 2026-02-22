import { useState, useEffect } from 'react';
import { useLandingPageContent } from '../../hooks/useLandingPageContent';
import { useUpdateLandingPageContent } from '../../hooks/useUpdateLandingPageContent';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Loader2, Save } from 'lucide-react';
import { toast } from 'sonner';

export default function BatchDateTimeEditor() {
    const { data: content, isLoading } = useLandingPageContent();
    const { mutate: updateContent, isPending } = useUpdateLandingPageContent();

    const [date, setDate] = useState('');
    const [time, setTime] = useState('');

    useEffect(() => {
        if (content?.countdownTarget) {
            const targetDate = new Date(Number(content.countdownTarget) / 1_000_000);
            setDate(targetDate.toISOString().split('T')[0]);
            setTime(targetDate.toTimeString().slice(0, 5));
        }
    }, [content]);

    const handleSave = () => {
        if (!content || !date || !time) return;

        const istOffset = 5.5 * 60 * 60 * 1000;
        const localDateTime = new Date(`${date}T${time}:00`);
        const utcTime = localDateTime.getTime() - istOffset;
        const nanoseconds = BigInt(utcTime * 1_000_000);

        const updatedContent = {
            ...content,
            countdownTarget: nanoseconds,
            batchDateTime: nanoseconds
        };

        updateContent(updatedContent, {
            onSuccess: () => {
                toast.success('Batch date and time updated successfully!');
            },
            onError: (error) => {
                toast.error('Failed to update batch settings', {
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
        <Card className="bg-purple-900/30 backdrop-blur-sm border-purple-700">
            <CardHeader>
                <CardTitle className="text-amber-400">Batch Date & Time Settings</CardTitle>
                <CardDescription className="text-purple-200">
                    Set the countdown target and batch start date/time (IST timezone)
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                    <div>
                        <Label htmlFor="date" className="text-purple-100">
                            Batch Date
                        </Label>
                        <Input
                            id="date"
                            type="date"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            className="mt-1 bg-purple-950/50 border-purple-700 text-white"
                        />
                    </div>
                    <div>
                        <Label htmlFor="time" className="text-purple-100">
                            Batch Time (IST)
                        </Label>
                        <Input
                            id="time"
                            type="time"
                            value={time}
                            onChange={(e) => setTime(e.target.value)}
                            className="mt-1 bg-purple-950/50 border-purple-700 text-white"
                        />
                    </div>
                </div>

                <Button
                    onClick={handleSave}
                    disabled={isPending || !date || !time}
                    className="bg-amber-500 hover:bg-amber-600 text-black"
                >
                    {isPending ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
                    Save Batch Settings
                </Button>
            </CardContent>
        </Card>
    );
}
