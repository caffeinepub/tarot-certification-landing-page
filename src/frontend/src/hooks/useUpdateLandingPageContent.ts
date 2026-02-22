import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { LandingPageContent } from '../backend';

export function useUpdateLandingPageContent() {
    const { actor } = useActor();
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (content: LandingPageContent) => {
            if (!actor) throw new Error('Actor not available');
            return actor.updateLandingPageContent(content);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['landingPageContent'] });
        }
    });
}
