import { useWeapons } from "./useWeapons";
import { useState } from "react";
import { useAuth } from "../../auth/AuthContext";
import type { WeaponData, WeaponFilter } from "../../api/weapons";
import ArmouryTable from "./ArmouryTable";
import WeaponAddModal from "./ArmouryWeaponAddModal";


export function Armoury() {
        
    const { user } = useAuth();
    const {
        weapons,
        loading,
        error,
        saveError,
        search,
        setSearch,
        addWeapon,
        status,
        setStatus,
        dangerous,
        setDangerous
    } = useWeapons();
    const [showModal, setShowModal] = useState(false);

    async function handleAdd(data: WeaponData) {
        const response = await addWeapon(data);
        if (response) setShowModal(false);
        return response;
    }

    if (error) {
        return <p>{error}</p>;
    }

    return (
        <>
            <WeaponAddModal
                editingWeapon={null}
                onSave={handleAdd}
                show={showModal}
                setShow={setShowModal}
            />
            <div className="parchment">
                <div className="armoury-filters">
                    <input
                        type="search"
                        placeholder="Search weapons..."
                        className="item-form"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                    <select className="item-form" value={status} onChange={e => setStatus(e.target.value as WeaponFilter["status"])}>
                        <option value="">All</option>
                        <option value="available">Available</option>
                        <option value="onloan">On loan</option>
                        <option value="retired">Retired</option>
                    </select>
                    <label>
                        <input type="checkbox" checked={dangerous} onChange={e => setDangerous(e.target.checked)} />
                        Dangerous only
                    </label>
                </div>
                {saveError && <p className="form-error">{saveError}</p>}
                {user?.role === "quartermaster" && (
                    <button className="btn" onClick={() => setShowModal(true)}>Add new weapon</button>
                )}
                {loading ? <p>Loading weapons...</p> :
                <ArmouryTable
                    weapons={weapons ?? []}
                />}
                <span className="blood" aria-hidden="true"
                    style={{ "--x": "90%", "--y": "92%", "--size": "130px" } as React.CSSProperties}
                />
            </div>
        </>
    );
}
export default Armoury;