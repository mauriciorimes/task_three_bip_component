export interface ICardDetailsProps {
    id: number;
    name: string;
    level: string;
    algorithm: string;
}

export interface ICardProps {
    card: ICardDetailsProps;
}

export interface IFormularioProps {
    onAdicionar: (item: Omit<ICardDetailsProps, "id">) => void;
}
