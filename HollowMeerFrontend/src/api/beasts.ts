import type { Beast } from "../types/Beast";
import { apiFetch, baseUrl, errorFromResponse } from "./http";

type BeastResponse = {
    id: number;
    name: string;
    region: { id: number; name: string };
    description: string;
    isDangerous: boolean;
    imageUrl: string
}

export type BeastData = {
    name: string;
    regionId: number;
    description: string;
    isDangerous: boolean;
    imageUrl: string;
}

function toBeast(raw: BeastResponse): Beast {
    return {
        id: raw.id,
        name: raw.name,
        region: raw.region,
        description: raw.description,
        isDangerous: raw.isDangerous,
        imageUrl: raw.imageUrl
    };
}

function toRequestBody(data: BeastData) {
    return {
        name: data.name,
        regionId: data.regionId,
        description: data.description,
        isDangerous: data.isDangerous,
        imageUrl: data.imageUrl
    }
}

export async function getAll(search?: string): Promise<Beast[]> {
    const url = search
        ? `${baseUrl}/api/beasts?search=${encodeURIComponent(search)}`
        : `${baseUrl}/api/beasts`;
    const response = await apiFetch(url);
    if(!response.ok) {
        throw await errorFromResponse(response);
    }
    const raw: BeastResponse[] = await response.json();
    return raw.map(toBeast);
}

export async function getById(id: number): Promise<Beast> {
    const response = await apiFetch(`${baseUrl}/api/beasts/${id}`);
    if(!response.ok) {
        throw await errorFromResponse(response);
    }
    const raw: BeastResponse = await response.json();
    return toBeast(raw);
}

export async function update(id: number, data: BeastData): Promise<Beast> {
    const response = await apiFetch(`${baseUrl}/api/beasts/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(toRequestBody(data)),
    });
    if (!response.ok) {
        throw await errorFromResponse(response);
    }
    const raw: BeastResponse = await response.json();
    return toBeast(raw);
}

export async function remove(id: number): Promise<void> {
    const response = await apiFetch(`${baseUrl}/api/beasts/${id}`, {
        method: "DELETE"
    });
    if(!response.ok) {
        throw await errorFromResponse(response);
    }
}

export async function create(data: BeastData) : Promise<Beast> {
    const response = await apiFetch(`${baseUrl}/api/beasts`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(toRequestBody(data)),
    });
    if(!response.ok) {
        throw await errorFromResponse(response);
    }

    const raw: BeastResponse = await response.json();
    return toBeast(raw);
}

export async function setDangerous(id: number, isDangerous: boolean) : Promise<Beast> {
    const response = await apiFetch(`${baseUrl}/api/beasts/${id}/dangerous`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify( {isDangerous} ),
    });
    if(!response.ok) {
        throw await errorFromResponse(response);
    }

    return toBeast(await response.json());
}