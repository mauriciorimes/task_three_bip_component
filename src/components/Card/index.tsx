import { ICardProps } from "../../types";

export default function Card({card}:ICardProps) {
    return (
        <div className="card" style={{ width: '18rem' }}>
            <div className="card-body">
                <h5 className="card-title"> {card.name} </h5>
                <h6 className="card-subtitle mb-2 text-muted"> {card.level} </h6>
                <p className="card-text"> {card.algorithm} </p>                
            </div>
        </div>
    )
}
