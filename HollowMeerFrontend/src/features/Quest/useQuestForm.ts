
import { useEffect, useState, type FormEvent } from "react";
import type { Quest } from "../../types/Quest";
import type { Beast } from "../../types/Beast";
import type { User } from "../../types/User";
import * as BeastsApi from "../../api/beasts";
import * as UsersApi from "../../api/users";

type UseQuestFormProps = {
    editingQuest: Quest | null;
    onAdd: (
        name: string,
        hostId: number,
        description: string,
        village: string,
        beastIds: number[],
        departureDate: string,
        date: number,
        partySize: number,
        reward: number
    ) => void;
    onUpdate: (quest: Quest) => void;
};

export function useQuestForm({
    editingQuest,
    onAdd,
    onUpdate
}: UseQuestFormProps) {
    const [beasts, setBeasts] = useState<Beast[]>([]);
    const [users, setUsers] = useState<User[]>([]);

    const [loadingBeasts, setLoadingBeasts] = useState(true);
    const [loadingUsers, setLoadingUsers] = useState(true);

    const [beastError, setBeastError] = useState<string | null>(null);
    const [userError, setUserError] = useState<string | null>(null);

    const [name, setName] = useState("");
    const [hostId, setHostId] = useState(0);
    const [description, setDescription] = useState("");
    const [village, setVillage] = useState("");
    const [selectedBeastIds, setSelectedBeastIds] = useState<number[]>([]);
    const [departureDate, setDepartureDate] = useState("");
    const [date, setDate] = useState(1);
    const [partySize, setPartySize] = useState(1);
    const [reward, setReward] = useState(0);
    const [isCanceled, setIsCanceled] = useState(false);

    // Load beasts and users
    useEffect(() => {
        async function loadBeasts() {
            try {
                setBeasts(await BeastsApi.getAll());
            } catch (error) {
                setBeastError(
                    error instanceof Error
                        ? error.message
                        : "Could not load beasts."
                );
            } finally {
                setLoadingBeasts(false);
            }
        }

        async function loadUsers() {
            try {
                setUsers(await UsersApi.getAll());
            } catch (error) {
                setUserError(
                    error instanceof Error
                        ? error.message
                        : "Could not load users."
                );
            } finally {
                setLoadingUsers(false);
            }
        }

        loadBeasts();
        loadUsers();
    }, []);

    // Populate the form when editing a quest
    useEffect(() => {
        setName(editingQuest?.name ?? "");
        setHostId(editingQuest?.host.id ?? 0);
        setDescription(editingQuest?.description ?? "");
        setVillage(editingQuest?.village ?? "");
        setSelectedBeastIds(
            editingQuest?.beasts.map(beast => beast.id) ?? []
        );
        setDepartureDate(
            editingQuest?.departureDate.slice(0, 10) ?? ""
        );
        setDate(editingQuest?.date ?? 1);
        setPartySize(editingQuest?.partySize ?? 1);
        setReward(editingQuest?.reward ?? 0);
        setIsCanceled(editingQuest?.isCanceled ?? false);
        setUserError(null);
    }, [editingQuest]);

    function handleBeastChange(
        event: React.ChangeEvent<HTMLSelectElement>
    ) {
        setSelectedBeastIds(
            Array.from(
                event.target.selectedOptions,
                option => Number(option.value)
            )
        );
    }

    function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        if (
            !name.trim() ||
            hostId <= 0 ||
            !description.trim() ||
            !village.trim() ||
            !departureDate ||
            date <= 0 ||
            partySize <= 0 ||
            reward < 0
        ) {
            return;
        }

        if (editingQuest) {
            const selectedHost = users.find(user => user.id === hostId);

            if (!selectedHost) {
                setUserError("Please select a valid quest host.");
                return;
            }

            onUpdate({
                ...editingQuest,
                name: name.trim(),
                host: selectedHost,
                description: description.trim(),
                village: village.trim(),
                beasts: beasts.filter(beast =>
                    selectedBeastIds.includes(beast.id)
                ),
                departureDate,
                date,
                partySize,
                reward,
                isCanceled
            });
        } else {
            onAdd(
                name.trim(),
                hostId,
                description.trim(),
                village.trim(),
                selectedBeastIds,
                departureDate,
                date,
                partySize,
                reward
            );
        }
    }

    return {
        beasts,
        users,
        loadingBeasts,
        loadingUsers,
        beastError,
        userError,

        name,
        setName,
        hostId,
        setHostId,
        description,
        setDescription,
        village,
        setVillage,
        selectedBeastIds,
        handleBeastChange,
        departureDate,
        setDepartureDate,
        date,
        setDate,
        partySize,
        setPartySize,
        reward,
        setReward,
        isCanceled,
        setIsCanceled,

        handleSubmit
    };
}
