import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { EwasteItem, DisposalCenter, UserImpactStats } from '../backend';

export function useGetUserEwasteItems() {
  const { actor, isFetching } = useActor();

  return useQuery<EwasteItem[]>({
    queryKey: ['userEwasteItems'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getUserEwasteItems();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddEwasteItem() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: {
      itemType: string;
      brand: string;
      condition: string;
      method: string;
    }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.addEwasteItem(data.itemType, data.brand, data.condition, data.method);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['userEwasteItems'] });
      queryClient.invalidateQueries({ queryKey: ['userImpactStats'] });
    },
  });
}

export function useGetAllDisposalCenters() {
  const { actor, isFetching } = useActor();

  return useQuery<DisposalCenter[]>({
    queryKey: ['disposalCenters'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllDisposalCenters();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetUserImpactStats() {
  const { actor, isFetching } = useActor();

  return useQuery<UserImpactStats>({
    queryKey: ['userImpactStats'],
    queryFn: async () => {
      if (!actor) {
        return {
          totalItemsDisposed: BigInt(0),
          estimatedEnvironmentalImpact: BigInt(0),
          disposalActivityOverTime: [],
        };
      }
      return actor.getUserImpactStats();
    },
    enabled: !!actor && !isFetching,
  });
}
