
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { useAuth } from "../../auth/AuthContext";

import * as QuestsApi from "../../api/quests";
import type { Quest } from "../../types/Quest";

export function QuestDetailsPage() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { user } = useAuth();

    const [quest, setQuest] = useState<Quest | null>(null);
    const [loading, setLoading] = useState(true);
    const [actionLoading, setActionLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [message, setMessage] = useState<string | null>(null);

    async function loadQuest() {
        if (!id || !Number.isInteger(Number(id)) || Number(id) <= 0) {
            setError("Invalid quest ID.");
            setLoading(false);
            return;
        }

        try {
            setLoading(true);
            setError(null);

            const result = await QuestsApi.GetById(Number(id));
            setQuest(result);
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Could not load quest details."
            );
        } finally {
            setLoading(false);
        }
    }

    useEffect(() => {
        loadQuest();
    }, [id]);

    async function handleJoin() {
        if (!quest) return;

        try {
            setActionLoading(true);
            setError(null);
            setMessage(null);

            await QuestsApi.requestToJoin(quest.id);
            await loadQuest();

            setMessage("You have joined the quest!");
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Could not join quest."
            );
        } finally {
            setActionLoading(false);
        }
    }

    async function handleLeave() {
        if (!quest) return;

        try {
            setActionLoading(true);
            setError(null);
            setMessage(null);

            await QuestsApi.leave(quest.id);
            await loadQuest();

            setMessage("You have left the quest.");
        } catch (err) {
            setError(
                err instanceof Error
                    ? err.message
                    : "Could not leave quest."
            );
        } finally {
            setActionLoading(false);
        }
    }

    if (loading) {
        return (
            <div className="parchment">
                <p>Loading quest...</p>
            </div>
        );
    }

    if (error && !quest) {
        return (
            <div className="parchment">
                <h2>Quest not found</h2>
                <p>{error}</p>
                <button onClick={() => navigate("/quests")}>
                    Back to quests
                </button>
            </div>
        );
    }

    if (!quest) {
        return (
            <div className="parchment">
                <h2>Quest not found</h2>
                <button onClick={() => navigate("/quests")}>
                    Back to quests
                </button>
            </div>
        );
    }

    const isHost = user?.id === quest.host?.id;

    const isParticipant = quest.participants?.some(
        participant => participant.id === user?.id
    ) ?? false;

    const participantCount = quest.participants?.length ?? 0;

    const isFull = participantCount >= quest.partySize;

    const canJoin =
        !!user &&
        !isHost &&
        !isParticipant &&
        !quest.isCanceled &&
        !isFull;

    const canLeave =
        !!user &&
        !isHost &&
        isParticipant &&
        !quest.isCanceled;

    return (
        <div className="quest-details-page">
            <div className="parchment">
                <button
                    className="btn"
                    onClick={() => navigate("/quests")}
                >
                    ← Back to quests
                </button>

                <h1>{quest.name}</h1>

                <p>
                    <strong>Status:</strong>{" "}
                    {quest.isCanceled ? "Cancelled" : "Active"}
                </p>

                <hr />

                <h2>Quest information</h2>

                <p>
                    <strong>Host:</strong>{" "}
                    {quest.host?.username ?? "Unknown"}
                </p>

                <p>
                    <strong>Village:</strong> {quest.village}
                </p>

                <p>
                    <strong>Description:</strong> {quest.description}
                </p>

                <h2>Region</h2>

                <h2>Beasts</h2>

                {quest.beasts?.length ? (
                    <ul>
                        {quest.beasts.map(beast => (
                            <li key={beast.id}>{beast.name}</li>
                        ))}
                    </ul>
                ) : (
                    <p>No beasts assigned to this quest.</p>
                )}

                <h2>Expedition details</h2>

                <p>
                    <strong>Departure date:</strong>{" "}
                    {new Date(quest.departureDate).toLocaleDateString()}
                </p>

                <p>
                    <strong>Expected duration:</strong>{" "}
                    {quest.date} days
                </p>

                <p>
                    <strong>Party size:</strong>{" "}
                    {participantCount} / {quest.partySize}
                </p>

                <p>
                    <strong>Reward:</strong>{" "}
                    {quest.reward}
                    <img
                        src="/textures/ducat.avif"
                        className="ducat"
                        alt="Ducat"
                    />
                </p>

                <img
                    src="/textures/wax.png"
                    alt="Quest banner"
                />

                <hr />

                <h2>Party members</h2>

                {quest.participants?.length ? (
                    <ul>
                        {quest.participants.map(participant => (
                            <li key={participant.id}>
                                {participant.username}
                            </li>
                        ))}
                    </ul>
                ) : (
                    <p>No members have joined this quest yet.</p>
                )}

                <div className="quest-actions">
                    {isHost && (
                        <p>You are the leader of this quest.</p>
                    )}

                    {isParticipant && !isHost && (
                        <p>You are part of this party.</p>
                    )}

                    {canJoin && (
                        <button
                            className="btn"
                            onClick={handleJoin}
                            disabled={actionLoading}
                        >
                            {actionLoading
                                ? "Joining..."
                                : "Request to Join"}
                        </button>
                    )}

                    {canLeave && (
                        <button
                            className="btn"
                            onClick={handleLeave}
                            disabled={actionLoading}
                        >
                            {actionLoading
                                ? "Leaving..."
                                : "Leave Quest"}
                        </button>
                    )}

                    {isFull && !isParticipant && !isHost && (
                        <p>The party is full.</p>
                    )}

                    {quest.isCanceled && (
                        <p>This quest has been cancelled.</p>
                    )}
                </div>

                {error && (
                    <p className="profile-error">{error}</p>
                )}

                {message && (
                    <p className="profile-success">{message}</p>
                )}
            </div>
        </div>
    );
}
