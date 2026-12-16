import type { Weapon } from "../types/Weapon";
import { apiFetch, baseUrl, errorFromResponse } from "./http";

export type WeaponResponse = {
    id: number;
    name: string;
    weaponType: { id: number; name: string };
    weaponCondition: { id: number; name: string };
    isDangerous: boolean;
    isRetired: boolean;
    isOnLoan: boolean;
    note: string;
}

export type WeaponData = {
    name: string;
    weaponTypeId: number;
    weaponConditionId: number;
    isDangerous: boolean;
    note: string;
}

export type WeaponFilter = {
    search?: string;
    status?: "" | "available" | "onloan" | "retired";
    dangerous?: boolean;
};

export function toWeapon(raw: WeaponResponse): Weapon {
    return {
        id: raw.id,
        name: raw.name,
        weaponType: raw.weaponType,
        weaponCondition: raw.weaponCondition,
        isDangerous: raw.isDangerous,
        isRetired: raw.isRetired,
        isOnLoan: raw.isOnLoan,
        note: raw.note
    };
}

function toRequestBody(data: WeaponData) {
    return {
        name: data.name,
        weaponTypeId: data.weaponTypeId,
        weaponConditionId: data.weaponConditionId,
        isDangerous: data.isDangerous,
        note: data.note
    }
}

export async function getAll(filter: WeaponFilter = {}): Promise<Weapon[]> {
    const params = new URLSearchParams();
    if (filter.search) params.set("search", filter.search);
    if (filter.status) params.set("status", filter.status);
    if (filter.dangerous) params.set("dangerous", "true");
    const query = params.toString();

    const response = await apiFetch(`${baseUrl}/api/weapons${query ? `?${query}` : ""}`);
    if (!response.ok) {
        throw await errorFromResponse(response);
    }
    const raw: WeaponResponse[] = await response.json();
    return raw.map(toWeapon);
}

export async function getById(id: number): Promise<Weapon> {
    const response = await apiFetch(`${baseUrl}/api/weapons/${id}`);
    if(!response.ok) {
        throw await errorFromResponse(response);
    }
    const raw: WeaponResponse = await response.json();
    return toWeapon(raw);
}

export async function update(id: number, data: WeaponData): Promise<Weapon> {
    const response = await apiFetch(`${baseUrl}/api/weapons/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(toRequestBody(data)),
    });
    if (!response.ok) {
        throw await errorFromResponse(response);
    }
    const raw: WeaponResponse = await response.json();
    return toWeapon(raw);
}

export async function remove(id: number): Promise<void> {
    const response = await apiFetch(`${baseUrl}/api/weapons/${id}`, {
        method: "DELETE"
    });
    if(!response.ok) {
        throw await errorFromResponse(response);
    }
}

export async function create(data: WeaponData) : Promise<Weapon> {
    const response = await apiFetch(`${baseUrl}/api/weapons`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(toRequestBody(data)),
    });
    if(!response.ok) {
        throw await errorFromResponse(response);
    }

    const raw: WeaponResponse = await response.json();
    return toWeapon(raw);
}

export async function retire(id: number): Promise<Weapon> {
    const response = await apiFetch(`${baseUrl}/api/weapons/${id}/retire`, {
        method: "POST" 
    });
    if (!response.ok) {
        throw await errorFromResponse(response);
    }
    const raw: WeaponResponse = await response.json();
    return toWeapon(raw);
}