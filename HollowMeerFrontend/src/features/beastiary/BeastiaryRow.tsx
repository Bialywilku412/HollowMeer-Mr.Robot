import { useNavigate } from "react-router";
import type { Beast } from "../../types/Beast";

type BeastRowProps = {
    data: Beast
}

function BeastRow({data: { id, name, region, isDangerous, imageUrl }}: BeastRowProps)
{
    const navigate = useNavigate();

    function navigateToBeast() {
        navigate(`/beastiary/${id}`);
    }
    
    return(     
        <tr className="row" onClick={navigateToBeast}>
            <td>{name}</td>
            <td>{region.name}</td>
            <td>{isDangerous ? "DANGEROUS" : "No"}</td>
            <td >
                {imageUrl ? "yes" : "no"}
            </td>
        </tr>
    )
}

export default BeastRow