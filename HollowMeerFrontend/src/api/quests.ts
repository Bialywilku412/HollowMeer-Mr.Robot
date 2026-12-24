
import type { Beast } from "../types/Beast";
import type { Quest } from "../types/Quest";
import type { User } from "../types/User";
import { baseUrl, errorFromResponse, authHeaders } from "./http";

type QuestResponse = {
    id: number;
    name: string;
    host: User;
    description: string;
    village: string;
    beasts: Beast[];
    participants: User[];
    departureDate: string;
    date: number;
    partySize: number;
    reward: number;
    isCancelled: boolean;
};

export type QuestData = {
    name: string;
    hostId: number;
    description: string;
    village: string;
    beastIds: number[];
    departureDate: string;
    date: number;
    partySize: number;
    reward: number;
    isCancelled?: boolean;
};

function toRequestBody(data: QuestData) {
    return {
        name: data.name,
        hostId: data.hostId,
        description: data.description,
        village: data.village,
        beastIds: data.beastIds,
        departureDate: data.departureDate,
        date: data.date,
        partySize: data.partySize,
        reward: data.reward,
        isCancelled: data.isCancelled ?? false,
    };
}

function toQuest(response: QuestResponse): Quest {
    return {
        id: response.id,
        name: response.name,
        host: response.host,
        description: response.description,
        village: response.village,
        beasts: response.beasts ?? [],
        participants: response.participants ?? [],
        departureDate: response.departureDate,
        date: response.date,
        partySize: response.partySize,
        reward: response.reward,
        isCanceled: response.isCancelled,
    };
}

export async function GetAll(): Promise<Quest[]> {
    const response = await fetch(`${baseUrl}/api/quests`, {
        headers: authHeaders(),
    });

    if (!response.ok) {
        throw await errorFromResponse(response);
    }

    const quests = await response.json() as QuestResponse[];
    return quests.map(toQuest);
}

export async function GetById(id: number): Promise<Quest> {
    const response = await fetch(`${baseUrl}/api/quests/${id}`, {
        headers: authHeaders(),
    });

    if (!response.ok) {
        throw await errorFromResponse(response);
    }

    const quest = await response.json() as QuestResponse;
    return toQuest(quest);
}

export async function create(data: QuestData): Promise<Quest> {
    const response = await fetch(`${baseUrl}/api/quests`, {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify(toRequestBody(data)),
    });

    if (!response.ok) {
        throw await errorFromResponse(response);
    }

    const raw = await response.json() as QuestResponse;
    return toQuest(raw);
}

export async function update(
    id: number,
    updated: QuestData
): Promise<Quest> {
    const response = await fetch(`${baseUrl}/api/quests/${id}`, {
        method: "PUT",
        headers: authHeaders(),
        body: JSON.stringify(toRequestBody(updated)),
    });

    if (!response.ok) {
        throw await errorFromResponse(response);
    }

    const raw = await response.json() as QuestResponse;
    return toQuest(raw);
}

export async function remove(id: number): Promise<void> {
    const response = await fetch(`${baseUrl}/api/quests/${id}`, {
        method: "DELETE",
        headers: authHeaders(),
    });

    if (!response.ok) {
        throw await errorFromResponse(response);
    }
}

// Request to join a quest
export async function requestToJoin(id: number): Promise<void> {
    const response = await fetch(`${baseUrl}/api/quests/${id}/join`, {
        method: "POST",
        headers: authHeaders(),
    });

    if (!response.ok) {
        throw await errorFromResponse(response);
    }
}

// Leave a quest
export async function leave(id: number): Promise<void> {
    const response = await fetch(`${baseUrl}/api/quests/${id}/leave`, {
        method: "DELETE",
        headers: authHeaders(),
    });

    if (!response.ok) {
        throw await errorFromResponse(response);
    }
}

// Backwards-compatible alias for existing components
export async function join(id: number): Promise<void> {
    return requestToJoin(id);
}
