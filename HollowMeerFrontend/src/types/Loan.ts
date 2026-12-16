import type { User } from "./User";
import type { Weapon } from "./Weapon";

export type Loan = {
    id: number;
    weapon: Weapon;
    user: User;
    startDate: string;
    returnedDate: string | null;
    isLate: boolean;
    note: string | null;
}