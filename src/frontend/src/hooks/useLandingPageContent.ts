import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { LandingPageContent } from '../backend';

export function useLandingPageContent() {
    const { actor, isFetching: actorFetching } = useActor();

    return useQuery<LandingPageContent>({
        queryKey: ['landingPageContent'],
        queryFn: async () => {
            if (!actor) throw new Error('Actor not available');
            return actor.getLandingPageContent();
        },
        enabled: !!actor && !actorFetching
    });
}
