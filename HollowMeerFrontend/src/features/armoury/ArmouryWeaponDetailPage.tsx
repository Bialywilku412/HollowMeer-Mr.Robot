import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { useWeapon } from "./useWeapon";
import { useAuth } from "../../auth/AuthContext";
import { type WeaponData } from "../../api/weapons";
import WeaponAddModal from "./ArmouryWeaponAddModal";
import "./Armoury.css"
import { useWeaponLoans } from "../loan/useWeaponLoans";

function ArmouryWeaponDetailPage()
{   
    const { user } = useAuth();
    const { id } = useParams();
    const navigate = useNavigate();
    const {
            weapon,
            loading,
            error,
            saveError,
            updateWeapon,
            deleteWeapon,
            retireWeapon
        } = useWeapon(Number(id));
    const {
        loans,
        openLoan,
        loading: loansLoading,
        saving: borrowing,
        saveError: borrowError,
        borrowWeapon,
        } = useWeaponLoans(Number(id));
    const [showModal, setShowModal] = useState(false);
        
    async function handleDelete() {
        const response = await deleteWeapon();
        if (response) navigate("/armoury");
    }

    async function handleUpdate(data: WeaponData) {
        const response = await updateWeapon(data);
        if (response) setShowModal(false);
        return response;
    }

    if (loading) {
        return <p>Loading...</p>
    }

    if (error || !weapon) {
        return <p>{error ?? "Weapon not found."}</p>;
    }

    return(
        <>
            <WeaponAddModal
                show={showModal}
                setShow={setShowModal}
                editingWeapon={weapon}
                onSave={handleUpdate}
            />
            <div className="parchment">
                <h2>{weapon.name}</h2>
                {saveError && <p className="form-error">{saveError}</p>}
                {borrowError && <p className="form-error">{borrowError}</p>}
                <dl className="weapon-stats">
                    <dt>Type</dt> <dd>{weapon.weaponType.name}</dd>
                    <dt>Condition</dt> <dd>{weapon.weaponCondition.name}</dd>
                    <dt>Dangerous</dt> <dd>{weapon.isDangerous ? "yes" : "no"}</dd>
                    <dt>Note</dt> <dd>{weapon.note}</dd>
                    <dt>Status</dt>
                <dd>
                    {weapon.isRetired
                        ? "Retired"
                        : openLoan
                            ? `On loan to ${openLoan.user.username} since ${openLoan.startDate}`
                            : "Available"}
                </dd>
                </dl>
                <div className="detail-actions">
                    <Link className="btn" to="/armoury">Back to weapons</Link>
                    {user?.role === "quartermaster" && (
                        <button className="btn btn--danger" onClick={handleDelete}>delete</button>
                    )}
                    {user?.role === "quartermaster" && (
                        <button className="btn btn--danger" onClick={retireWeapon} disabled={weapon.isRetired || openLoan !== null}>Retire</button>
                    )}
                    {user?.role === "quartermaster" && (
                        <button className="btn" onClick={() => setShowModal(true)}>Edit</button>
                    )}
                    <button
                        className="btn"
                        onClick={borrowWeapon}
                        disabled={borrowing || weapon.isRetired || openLoan !== null}
                    >
                        {borrowing ? "Borrowing..." : "Borrow"}
                    </button>
                </div>
                <h3>Loan history</h3>
                    {loansLoading ? (
                        <p>Loading...</p>
                    ) : loans && loans.length > 0 ? (
                        <table className="loan-history">
                            <thead>
                                <tr>
                                    <th>Member</th>
                                    <th>From</th>
                                    <th>Returned</th>
                                    <th>Note</th>
                                </tr>
                            </thead>
                            <tbody>
                                {loans.map(loan => (
                                    <tr key={loan.id} className={loan.isLate ? "late" : ""}>
                                        <td>{loan.user.username}</td>
                                        <td>{loan.startDate}</td>
                                        <td>{loan.returnedDate ?? "Not yet"}{loan.isLate && " (late)"}</td>
                                        <td>{loan.note ?? ""}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    ) : (
                        <p>This weapon has never been borrowed.</p>
                    )}
            </div>
        </>
    );
}

export default ArmouryWeaponDetailPage;