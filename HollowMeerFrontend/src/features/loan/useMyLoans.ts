import { useFetch } from "../../hooks/useFetch";
import { useSave } from "../../hooks/useSave";
import * as loansApi from "../../api/loans";
import type { ReturnLoanData } from "../../api/loans";

export function useMyLoans() {
    const {
        data: loans,
        loading,
        error,
        setData: setLoans,
    } = useFetch(() => loansApi.getMine(), []);
    const { saving, saveError, runSave } = useSave();

    const openLoans = (loans ?? []).filter(l => l.returnedDate === null);
    const pastLoans = (loans ?? []).filter(l => l.returnedDate !== null);

    function returnWeapon(id: number, data: ReturnLoanData) {
        return runSave(async () => {
            const updated = await loansApi.returnLoan(id, data);
            setLoans((loans ?? []).map(l => (l.id === id ? updated : l)));
        }, "Could not return the weapon.");
    }

    return {
        openLoans,
        pastLoans,
        loading,
        error,
        saving,
        saveError,
        returnWeapon
    };
}