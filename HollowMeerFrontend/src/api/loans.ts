import type { Loan } from "../types/Loan";
import type { User } from "../types/User";
import { apiFetch, baseUrl, errorFromResponse } from "./http";
import { toWeapon, type WeaponResponse } from "./weapons";

type LoanResponse = {
    id: number;
    weapon: WeaponResponse;
    user: User;
    startDate: string;
    returnedDate: string | null;
    isLate: boolean;
    note: string | null;
}

export type ReturnLoanData = {
    weaponConditionId: number;
    note: string;
}

function toLoan(raw: LoanResponse): Loan {
    return {
        id: raw.id,
        weapon: toWeapon(raw.weapon),
        user: raw.user,
        startDate: raw.startDate,
        returnedDate: raw.returnedDate,
        isLate: raw.isLate,
        note: raw.note
    };
}

function toReturnBody(data: ReturnLoanData) {
    return {
        weaponConditionId: data.weaponConditionId,
        note: data.note
    }
}

export async function getAll(search?: string): Promise<Loan[]> {
    const url = search
        ? `${baseUrl}/api/loans?search=${encodeURIComponent(search)}`
        : `${baseUrl}/api/loans`;
    const response = await apiFetch(url);
    if (!response.ok) {
        throw await errorFromResponse(response);
    }
    const raw: LoanResponse[] = await response.json();
    return raw.map(toLoan);
}

export async function getMine(): Promise<Loan[]> {
    const response = await apiFetch(`${baseUrl}/api/loans/mine`);
    if (!response.ok) {
        throw await errorFromResponse(response);
    }
    const raw: LoanResponse[] = await response.json();
    return raw.map(toLoan);
}

export async function getLate(): Promise<Loan[]> {
    const response = await apiFetch(`${baseUrl}/api/loans/late`);
    if (!response.ok) {
        throw await errorFromResponse(response);
    }
    const raw: LoanResponse[] = await response.json();
    return raw.map(toLoan);
}

export async function getByWeapon(weaponId: number): Promise<Loan[]> {
    const response = await apiFetch(`${baseUrl}/api/weapons/${weaponId}/loans`);
    if (!response.ok) {
        throw await errorFromResponse(response);
    }
    const raw: LoanResponse[] = await response.json();
    return raw.map(toLoan);
}

export async function borrow(weaponId: number): Promise<Loan> {
    const response = await apiFetch(`${baseUrl}/api/loans`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ weaponId }),
    });
    if (!response.ok) {
        throw await errorFromResponse(response);
    }
    const raw: LoanResponse = await response.json();
    return toLoan(raw);
}

export async function returnLoan(id: number, data: ReturnLoanData): Promise<Loan> {
    const response = await apiFetch(`${baseUrl}/api/loans/${id}/return`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(toReturnBody(data)),
    });
    if (!response.ok) {
        throw await errorFromResponse(response);
    }
    const raw: LoanResponse = await response.json();
    return toLoan(raw);
}