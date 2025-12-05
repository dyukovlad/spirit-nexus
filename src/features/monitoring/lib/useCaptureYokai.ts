import { useMutation, useQueryClient } from '@tanstack/react-query';
import { captureYokai as captureYokaiApi } from '@/shared/api/yokai';
import { Yokai } from '@/shared/types/yokai';
import { useNotification } from '@/shared/lib/context/NotificationContext';

export const useCaptureYokai = () => {
  const queryClient = useQueryClient();
  const { showNotification } = useNotification();

  return useMutation({
    mutationFn: captureYokaiApi,
    onMutate: async (id: string) => {
      // Cancel outgoing refetches
      await queryClient.cancelQueries({ queryKey: ['yokai'] });

      // Snapshot previous value
      const previousYokai = queryClient.getQueryData(['yokai']);

      // Optimistically update the cache
      queryClient.setQueryData(['yokai'], (old: Yokai[] | undefined) => {
        if (!old) return old;
        return old.map(yokai =>
          yokai.id === id ? { ...yokai, status: 'Captured' } : yokai
        );
      });

      // Return context object with snapshotted value
      return { previousYokai };
    },
    onError: (err, id, context) => {
      // Rollback on error
      if (context?.previousYokai) {
        queryClient.setQueryData(['yokai'], context.previousYokai);
      }
      // Show error notification
      showNotification(`Failed to capture yokai: ${err}`, 'error', 5000);
    },
    onSuccess: (data) => {
      // Show success notification
      showNotification(`${data.name} has been captured successfully!`, 'success', 3000);
    },
    onSettled: () => {
      // Refetch to ensure data consistency
      queryClient.invalidateQueries({ queryKey: ['yokai'] });
    },
  });
};