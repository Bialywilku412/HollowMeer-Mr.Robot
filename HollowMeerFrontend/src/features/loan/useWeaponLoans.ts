import { useFetch } from "../../hooks/useFetch";
import { useSave } from "../../hooks/useSave";
import * as loansApi from "../../api/loans";

export function useWeaponLoans(weaponId: number) {
    const {
        data: loans,
        loading,
        error,
        setData: setLoans,
    } = useFetch(() => loansApi.getByWeapon(weaponId), [weaponId]);
    const { saving, saveError, runSave } = useSave();

    const openLoan = (loans ?? []).find(l => l.returnedDate === null) ?? null;

    function borrowWeapon() {
        return runSave(async () => {
            const created = await loansApi.borrow(weaponId);
            setLoans([created, ...(loans ?? [])]);
        }, "Could not borrow the weapon.");
    }

    return {
        loans,
        openLoan,
        loading, 
        error, 
        saving, 
        saveError,
        borrowWeapon
    };
}