import type { Region } from "../types/Region";
import { apiFetch, baseUrl, errorFromResponse } from "./http";

export async function getAll() : Promise<Region[]> {
    const response = await apiFetch(`${baseUrl}/api/regions`);
    if (!response.ok) {
        throw await errorFromResponse(response);
    }
    return response.json();
}