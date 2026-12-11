import type { Beast } from "./Beast";
import type { User } from "./User";

export type Quest = {
    id: number;
    name: string;
    host: User;
    description: string;
    village: string;
    beasts: Beast[];
    departureDate: string;
    date: number;
    participants: User[];
    partySize: number;
    reward: number
    isCanceled: boolean;
};