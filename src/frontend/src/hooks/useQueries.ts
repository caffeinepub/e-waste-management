import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Checkpoint, LeaderboardEntry } from '../backend';

export function useCheckpointQuery() {
  const { actor, isFetching } = useActor();

  return useQuery<Checkpoint | null>({
    queryKey: ['checkpoint'],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getCheckpoint();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useLeaderboardQuery(courseId: bigint) {
  const { actor, isFetching } = useActor();

  return useQuery<LeaderboardEntry[]>({
    queryKey: ['leaderboard', courseId.toString()],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getLeaderboard(courseId);
    },
    enabled: !!actor && !isFetching,
  });
}

export function useReachCheckpointMutation() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: { position: [number, number, number]; courseId: bigint }) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.reachCheckpoint(data.position, data.courseId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['checkpoint'] });
    },
  });
}

export function useCompletCourseMutation() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (courseId: bigint) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.completeCourse(courseId);
    },
    onSuccess: (_, courseId) => {
      queryClient.invalidateQueries({ queryKey: ['leaderboard', courseId.toString()] });
    },
  });
}
