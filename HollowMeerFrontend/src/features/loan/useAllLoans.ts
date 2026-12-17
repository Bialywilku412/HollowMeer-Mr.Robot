import { useState } from "react";
import { useFetch } from "../../hooks/useFetch";
import { useSave } from "../../hooks/useSave";
import * as loansApi from "../../api/loans";
import type { ReturnLoanData } from "../../api/loans";

export type LoanFilter = "all" | "open" | "late" | "returned";

export function useAllLoans() {
    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState<LoanFilter>("open");

    const { data: loans, loading, error, setData: setLoans } =
        useFetch(() => loansApi.getAll(search), [search]);
    const { saving, saveError, runSave } = useSave();

    const visible = (loans ?? []).filter(l =>
        filter === "open" ? l.returnedDate === null :
        filter === "late" ? l.isLate && l.returnedDate === null :
        filter === "returned" ? l.returnedDate !== null :
        true
    );

    function returnWeapon(id: number, data: ReturnLoanData) {
        return runSave(async () => {
            const updated = await loansApi.returnLoan(id, data);
            setLoans((loans ?? []).map(l => (l.id === id ? updated : l)));
        }, "Could not return the weapon.");
    }

    return { loans: visible, loading, error, saving, saveError, search, setSearch, filter, setFilter, returnWeapon };
}