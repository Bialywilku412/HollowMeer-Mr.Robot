import { useState } from "react";
import { useFetch } from "../../hooks/useFetch";
import { useSave } from "../../hooks/useSave";
import type { WeaponData, WeaponFilter } from "../../api/weapons";
import * as weaponsApi from "../../api/weapons";

export function useWeapons() {
    const [search, setSearch] = useState("");
    const [status, setStatus] = useState<WeaponFilter["status"]>("");
    const [dangerous, setDangerous] = useState(false);
    const {
        data: weapons,
        loading,
        error,
        setData: setWeapons,
    } = useFetch(() => weaponsApi.getAll({ search, status, dangerous }), [search, status, dangerous]);
    const { saving, saveError, runSave } = useSave();

    function addWeapon(data: WeaponData) {
      return runSave(async () => {
        const created = await weaponsApi.create(data);
        setWeapons([...(weapons ?? []), created]);
      }, "Could not save the weapon.");
    }

  return {
    weapons,
    loading,
    error,
    saving,
    saveError,
    search,
    setSearch,
    addWeapon,
    status,
    setStatus,
    dangerous,
    setDangerous
  };
}