import { useNavigate } from "react-router";
import type { Loan } from "../../types/Loan";

type LoanRowProps = {
    data: Loan
}

function LoanRow({data: { weapon, user, startDate, }}: LoanRowProps)
{
    const navigate = useNavigate();

    function navigateToWeapon() {
        navigate(`/armoury/${weapon.id}`);
    }

    return(     
        <tr className="row" onClick={navigateToWeapon}>
            <td>{weapon.name}</td>
            <td>{user.username}</td>
            <td>{startDate}</td>
        </tr>
    )
}

export default LoanRow