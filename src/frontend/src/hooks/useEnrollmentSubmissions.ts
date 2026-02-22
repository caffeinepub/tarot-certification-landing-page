import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { EnrollmentSubmission } from '../backend';

export function useEnrollmentSubmissions() {
    const { actor, isFetching: actorFetching } = useActor();

    return useQuery<EnrollmentSubmission[]>({
        queryKey: ['enrollmentSubmissions'],
        queryFn: async () => {
            if (!actor) throw new Error('Actor not available');
            return actor.getSubmissions();
        },
        enabled: !!actor && !actorFetching
    });
}
