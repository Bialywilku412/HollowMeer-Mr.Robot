import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";

import * as QuestsApi from "../../api/quests";
import type { Quest } from "../../types/Quest";

export function QuestDetailsPage() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();

    const [quest, setQuest] = useState<Quest | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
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

        loadQuest();
    }, [id]);

    if (loading) {
        return <div className="parchment"><p>Loading quest...</p></div>;
    }

    if (error || !quest) {
        return (
            <div className="parchment">
                <h2>Quest not found</h2>
                <p>{error ?? "This quest could not be found."}</p>
                <button onClick={() => navigate("/quests")}>
                    Back to quests
                </button>
            </div>
        );
    }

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

                <p><strong>Host:</strong> {quest.host?.username ?? "Unknown"}</p>
                <p><strong>Village:</strong> {quest.village}</p>
                <p><strong>Description:</strong> {quest.description}</p>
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
                <p><strong>Expected duration:</strong> {quest.date} days</p>
                <p><strong>Party size:</strong> {quest.partySize}</p>
                <p><strong>Reward:</strong> {quest.reward}</p>
                <img src="../public/textures/wax.png" alt="Quest banner" />
            </div>
        </div>
    );
}
