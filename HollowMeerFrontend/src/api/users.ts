
import type { User } from "../types/User";
import { baseUrl, errorFromResponse, authHeaders } from "./http";

export type UpdateUserData = {
    username: string;
    role: string;
};

export async function getAll(): Promise<User[]> {
    const response = await fetch(`${baseUrl}/api/users`, {
        headers: authHeaders(),
    });

    if (!response.ok) throw await errorFromResponse(response);

    return response.json();
}

export async function getById(id: number): Promise<User> {
    const response = await fetch(`${baseUrl}/api/users/${id}`, {
        headers: authHeaders(),
    });

    if (!response.ok) throw await errorFromResponse(response);

    return response.json();
}

export async function update(
    id: number,
    data: UpdateUserData
): Promise<User> {
    const response = await fetch(`${baseUrl}/api/users/${id}`, {
        method: "PUT",
        headers: authHeaders(),
        body: JSON.stringify(data),
    });

    if (!response.ok) throw await errorFromResponse(response);

    return response.json();
}

export async function remove(id: number): Promise<void> {
    const response = await fetch(`${baseUrl}/api/users/${id}`, {
        method: "DELETE",
        headers: authHeaders(),
    });

    if (!response.ok) throw await errorFromResponse(response);
}

// Upload profile picture
export async function uploadProfilePicture(file: File): Promise<User> {
    const formData = new FormData();
    formData.append("file", file);

    const token = localStorage.getItem("token");

    const response = await fetch(
        `${baseUrl}/api/users/me/profile-picture`,
        {
            method: "POST",
            headers: token
                ? { Authorization: `Bearer ${token}` }
                : {},
            body: formData,
        }
    );

    if (!response.ok) {
        throw await errorFromResponse(response);
    }

    return response.json();
}

// Remove profile picture
export async function removeProfilePicture(): Promise<void> {
    const response = await fetch(
        `${baseUrl}/api/users/me/profile-picture`,
        {
            method: "DELETE",
            headers: authHeaders(),
        }
    );

    if (!response.ok) throw await errorFromResponse(response);
}

export async function updateMe(username: string): Promise<User> {
    const response = await fetch(`${baseUrl}/api/users/me`, {
        method: "PUT",
        headers: authHeaders(),
        body: JSON.stringify({ username }),
    });

    if (!response.ok) throw await errorFromResponse(response);

    return response.json();
}
export async function getMe(): Promise<User> {
    const response = await fetch(`${baseUrl}/api/users/me`, {
        headers: authHeaders(),
    });

    if (!response.ok) throw await errorFromResponse(response);

    return response.json();
}

