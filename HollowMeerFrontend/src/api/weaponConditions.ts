import type { WeaponCondition } from "../types/WeaponCondition";
import { apiFetch, baseUrl, errorFromResponse } from "./http";

export async function getAll() : Promise<WeaponCondition[]> {
    const response = await apiFetch(`${baseUrl}/api/weaponConditions`);
    if (!response.ok) {
        throw await errorFromResponse(response);
    }
    return response.json();
}