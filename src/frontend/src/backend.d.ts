import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface LeaderboardEntry {
    time: Time;
    user: Principal;
}
export type Time = bigint;
export interface Checkpoint {
    position: [number, number, number];
    courseId: bigint;
}
export interface backendInterface {
    completeCourse(courseId: bigint): Promise<void>;
    getCheckpoint(): Promise<Checkpoint | null>;
    getLeaderboard(courseId: bigint): Promise<Array<LeaderboardEntry>>;
    reachCheckpoint(position: [number, number, number], courseId: bigint): Promise<void>;
}
