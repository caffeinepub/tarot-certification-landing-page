import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { useEnrollmentSubmission } from '../hooks/useEnrollmentSubmission';
import { Loader2, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';

interface EnrollmentFormData {
    name: string;
    email: string;
    phone: string;
}

export default function EnrollmentForm() {
    const [isSubmitted, setIsSubmitted] = useState(false);
    const { mutate: submitEnrollment, isPending } = useEnrollmentSubmission();

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset
    } = useForm<EnrollmentFormData>();

    const onSubmit = (data: EnrollmentFormData) => {
        submitEnrollment(
            { name: data.name, email: data.email, phone: data.phone },
            {
                onSuccess: () => {
                    setIsSubmitted(true);
                    reset();
                    toast.success('Enrollment submitted successfully!', {
                        description: 'We will contact you shortly with payment details.'
                    });
                    setTimeout(() => setIsSubmitted(false), 5000);
                },
                onError: (error) => {
                    toast.error('Enrollment failed', {
                        description: error.message || 'Please try again.'
                    });
                }
            }
        );
    };

    if (isSubmitted) {
        return (
            <Card className="max-w-2xl mx-auto bg-green-900/20 border-2 border-green-500">
                <CardContent className="pt-6">
                    <div className="text-center">
                        <CheckCircle className="w-16 h-16 text-green-400 mx-auto mb-4" />
                        <h3 className="text-2xl font-bold text-green-400 mb-2">Enrollment Submitted!</h3>
                        <p className="text-purple-100">We will contact you shortly with payment details.</p>
                    </div>
                </CardContent>
            </Card>
        );
    }

    return (
        <Card className="max-w-2xl mx-auto bg-purple-900/30 backdrop-blur-sm border-2 border-amber-400">
            <CardHeader>
                <CardTitle className="text-3xl text-center text-amber-400">Enroll Now</CardTitle>
                <CardDescription className="text-center text-purple-200">
                    Fill in your details to secure your seat
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div>
                        <Label htmlFor="name" className="text-purple-100">
                            Full Name *
                        </Label>
                        <Input
                            id="name"
                            {...register('name', { required: 'Name is required' })}
                            className="mt-1 bg-purple-950/50 border-purple-700 text-white"
                            placeholder="Enter your full name"
                        />
                        {errors.name && <p className="text-red-400 text-sm mt-1">{errors.name.message}</p>}
                    </div>

                    <div>
                        <Label htmlFor="email" className="text-purple-100">
                            Email Address *
                        </Label>
                        <Input
                            id="email"
                            type="email"
                            {...register('email', {
                                required: 'Email is required',
                                pattern: {
                                    value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                                    message: 'Invalid email address'
                                }
                            })}
                            className="mt-1 bg-purple-950/50 border-purple-700 text-white"
                            placeholder="your.email@example.com"
                        />
                        {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email.message}</p>}
                    </div>

                    <div>
                        <Label htmlFor="phone" className="text-purple-100">
                            Phone Number *
                        </Label>
                        <Input
                            id="phone"
                            type="tel"
                            {...register('phone', {
                                required: 'Phone number is required',
                                pattern: {
                                    value: /^[0-9+\-\s()]{10,}$/,
                                    message: 'Invalid phone number'
                                }
                            })}
                            className="mt-1 bg-purple-950/50 border-purple-700 text-white"
                            placeholder="+91 1234567890"
                        />
                        {errors.phone && <p className="text-red-400 text-sm mt-1">{errors.phone.message}</p>}
                    </div>

                    <Button
                        type="submit"
                        disabled={isPending}
                        className="w-full bg-amber-500 hover:bg-amber-600 text-black font-bold text-lg py-6 rounded-full"
                    >
                        {isPending ? (
                            <>
                                <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                                Submitting...
                            </>
                        ) : (
                            'Submit Enrollment'
                        )}
                    </Button>
                </form>
            </CardContent>
        </Card>
    );
}
