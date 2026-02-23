import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Time = bigint;
export interface UserImpactStats {
    totalItemsDisposed: bigint;
    disposalActivityOverTime: Array<[string, Time]>;
    estimatedEnvironmentalImpact: bigint;
}
export interface EwasteItem {
    method: string;
    user: Principal;
    itemType: string;
    brand: string;
    disposalDate: Time;
    condition: string;
}
export interface DisposalCenter {
    name: string;
    acceptedItems: Array<string>;
    address: string;
    contactDetails: string;
}
export interface backendInterface {
    addDisposalCenter(name: string, address: string, acceptedItems: Array<string>, contactDetails: string): Promise<void>;
    addEwasteItem(itemType: string, brand: string, condition: string, method: string): Promise<void>;
    getAllDisposalCenters(): Promise<Array<DisposalCenter>>;
    getUserEwasteItems(): Promise<Array<EwasteItem>>;
    getUserImpactStats(): Promise<UserImpactStats>;
}
