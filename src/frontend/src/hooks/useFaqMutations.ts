import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { FaqItem } from '../backend';

export function useFaqMutations() {
    const { actor } = useActor();
    const queryClient = useQueryClient();

    const addFaq = useMutation({
        mutationFn: async (faq: FaqItem) => {
            if (!actor) throw new Error('Actor not available');
            return actor.addFaqItem(faq);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['landingPageContent'] });
        }
    });

    const updateFaq = useMutation({
        mutationFn: async (faq: FaqItem) => {
            if (!actor) throw new Error('Actor not available');
            return actor.updateFaqItem(faq);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['landingPageContent'] });
        }
    });

    const deleteFaq = useMutation({
        mutationFn: async (id: bigint) => {
            if (!actor) throw new Error('Actor not available');
            return actor.deleteFaqItem(id);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['landingPageContent'] });
        }
    });

    const reorderFaqs = useMutation({
        mutationFn: async (ids: bigint[]) => {
            if (!actor) throw new Error('Actor not available');
            return actor.reorderFaqItems(ids);
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['landingPageContent'] });
        }
    });

    return {
        addFaq: addFaq.mutate,
        updateFaq: updateFaq.mutate,
        deleteFaq: deleteFaq.mutate,
        reorderFaqs: reorderFaqs.mutate
    };
}
