import { useInfiniteQuery } from '@tanstack/react-query';
import getPsychologists from '../lib/api/psychologists';
import type { GetPsychologistsFilters } from '../types/psychologist';

export default function usePsychologists(filters: GetPsychologistsFilters) {
  const {
    isLoading,
    isError,
    data,
    isSuccess,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isFetchNextPageError,
    isPaused,
    fetchStatus,
  } = useInfiniteQuery({
    queryKey: ['psychologists', filters],
    queryFn: ({ pageParam }) => {
      return getPsychologists({ page: pageParam, ...filters });
    },
    initialPageParam: 1,
    getNextPageParam: lastPage => {
      if (
        lastPage.items.length < lastPage.limit ||
        lastPage.page * lastPage.limit >= lastPage.total
      ) {
        return undefined;
      }
      return lastPage.page + 1;
    },
  });
  return {
    isLoading,
    isError,
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isSuccess,
    isFetchNextPageError,
    isPaused,
    fetchStatus,
  };
}
