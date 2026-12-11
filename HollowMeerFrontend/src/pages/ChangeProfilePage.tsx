
import { useState, type FormEvent, type ChangeEvent } from "react";
import { useAuth } from "../auth/AuthContext";
import * as UsersApi from "../api/users";
import { baseUrl } from "../api/http";
import type { User } from "../types/User";

export default function ChangeProfilePage() {
    const { user } = useAuth();

    if (!user) {
        return <p>Please log in to edit your profile.</p>;
    }

    return <ProfileEditor user={user} />;
}

function ProfileEditor({
    user,
}: {
    user: User;
}) {
    const { updateUser } = useAuth();

    const [username, setUsername] = useState(user.username);
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const pictureUrl = preview
    ? preview
    : user.profilePictureUrl
        ? `${baseUrl}${user.profilePictureUrl}`
        : null;

    function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
        const file = event.target.files?.[0];

        setError("");
        setMessage("");

        if (!file) return;

        const allowedTypes = [
            "image/jpeg",
            "image/png",
            "image/webp",
        ];

        if (!allowedTypes.includes(file.type)) {
            setError("Please select a JPG, PNG, or WEBP image.");
            event.target.value = "";
            return;
        }

        if (file.size > 5 * 1024 * 1024) {
            setError("Your image must be smaller than 5 MB.");
            event.target.value = "";
            return;
        }

        setSelectedFile(file);
        setPreview(URL.createObjectURL(file));
    }

    async function handleSubmit(event: FormEvent) {
    event.preventDefault();

    setLoading(true);
    setError("");
    setMessage("");

    try {
        let updatedUser = user;

        if (username.trim() !== user.username) {
            updatedUser = await UsersApi.updateMe(username.trim());
            updateUser(updatedUser);
        }

       if (selectedFile) {
    updatedUser = await UsersApi.uploadProfilePicture(selectedFile);

    console.log("Uploaded user:", updatedUser);

    updateUser(updatedUser);
}

        setSelectedFile(null);
        setPreview(null);
        setMessage("Your profile has been updated!");
    } catch (err) {
        setError(
            err instanceof Error
                ? err.message
                : "Something went wrong while updating your profile."
        );
    } finally {
        setLoading(false);
    }
}

    async function handleRemovePicture() {
        setLoading(true);
        setError("");
        setMessage("");

        try {
            await UsersApi.removeProfilePicture();

            const updatedUser: User = {
                ...user,
                profilePictureUrl: null,
            };

            updateUser(updatedUser);

            setSelectedFile(null);
            setPreview(null);
            setMessage("Profile picture removed.");
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Could not remove your profile picture."
            );
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="parchment">
            <section className="change-profile-card">
                <h1>Adventurer Profile</h1>

                <p className="profile-subtitle">
                    Update your identity in the realm of Hollowmere.
                </p>

                <form onSubmit={handleSubmit}>
                    <div className="profile-picture-section">
                        <div className="profile-picture">
                            {pictureUrl ? (
                                <img
                                    src={pictureUrl}
                                    alt="Adventurer profile"
                                    onError={() => setError("Could not load your profile picture.")}
                                />
                            ) : (
                                <span>
                                    {user.username.charAt(0).toUpperCase()}
                                </span>
                            )}
                        </div>

                        <label
                            htmlFor="profile-picture-input"
                            className="profile-upload-button"
                        >
                            Choose picture
                        </label>

                        <input
                            id="profile-picture-input"
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            onChange={handleFileChange}
                            hidden
                        />

                        {(user.profilePictureUrl || selectedFile) && (
                            <button
                                type="button"
                                className="profile-remove-button"
                                onClick={handleRemovePicture}
                                disabled={loading}
                            >
                                Remove picture
                            </button>
                        )}

                        {selectedFile && (
                            <p className="selected-file">
                                Selected: {selectedFile.name}
                            </p>
                        )}
                    </div>

                    <div className="profile-form-group">
                        <label htmlFor="username">Username</label>

                        <input
                            id="username"
                            type="text"
                            value={username}
                            onChange={(event) =>
                                setUsername(event.target.value)
                            }
                            minLength={3}
                            maxLength={30}
                            required
                        />
                    </div>

                    <div className="profile-form-group">
                        <label htmlFor="role">Account role</label>

                        <input
                            id="role"
                            type="text"
                            value={user.role}
                            disabled
                        />
                    </div>

                    {error && (
                        <p className="profile-error">{error}</p>
                    )}

                    {message && (
                        <p className="profile-success">{message}</p>
                    )}

                    <button
                        type="submit"
                        className="profile-save-button"
                        disabled={loading}
                    >
                        {loading ? "Saving..." : "Save changes"}
                    </button>
                </form>
            </section>
        </main>
    );
}
