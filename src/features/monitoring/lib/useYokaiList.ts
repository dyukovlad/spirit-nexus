import { useQuery } from '@tanstack/react-query';
import { fetchYokai } from '@/shared/api/yokai';

export const useYokaiList = () => {
  return useQuery({
    queryKey: ['yokai'],
    queryFn: fetchYokai,
    refetchInterval: 10000, // Refetch every 10 seconds
  });
};