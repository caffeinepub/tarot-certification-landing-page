import { useMutation } from '@tanstack/react-query';
import { useActor } from './useActor';

interface EnrollmentData {
    name: string;
    email: string;
    phone: string;
}

export function useEnrollmentSubmission() {
    const { actor } = useActor();

    return useMutation({
        mutationFn: async (data: EnrollmentData) => {
            if (!actor) throw new Error('Actor not available');
            return actor.submitEnrollment(data.name, data.email, data.phone);
        }
    });
}
