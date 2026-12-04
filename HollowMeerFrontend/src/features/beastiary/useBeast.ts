import { useState } from "react";
import { useFetch } from "../../hooks/useFetch";
import { useSave } from "../../hooks/useSave";
import type { BeastData } from "../../api/beasts";
import * as beastsApi from "../../api/beasts";

export function useBeast(id: number) {
    const {
        data: beast,
        loading,
        error,
        setData: setBeast,
    } = useFetch(() => beastsApi.getById(id), [id]);
    const [showModal, setShowModal] = useState(false);
    const { saving, saveError, runSave } = useSave();

    function updateBeast(data: BeastData) {
        return runSave(async () => {
            const updated = await beastsApi.update(id, data);
            setBeast(updated);
        }, "Could not save the weapon.");
    }

    function toggleDangerous() {
        return runSave(async () => {
            const updated = await beastsApi.setDangerous(id, !beast?.isDangerous);
            setBeast(updated);
        }, "Could not change the danger mark.");
    }

    function deleteBeast() {
      return runSave(async () => {
        await beastsApi.remove(id);
      }, "Could not delete the weapon.");
    }

  return {
    beast,
    loading,
    error,
    saving,
    saveError,
    updateBeast,
    deleteBeast,
    toggleDangerous,
    showModal,
    setShowModal
  };
}