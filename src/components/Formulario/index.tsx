import { useState } from "react";
import { IFormularioProps } from "../../types";

export default function Formulario({ onAdicionar }: IFormularioProps) {
    const [name, setName] = useState("");
    const [level, setLevel] = useState("fácil");
    const [algorithm, setAlgorithm] = useState("");

    function handleSubmit(evento: React.FormEvent<HTMLFormElement>) {
        evento.preventDefault();

        if (!name.trim() || !algorithm.trim()) return;

        onAdicionar({
            name: name.trim(),
            level,
            algorithm: algorithm.trim(),
        });

        setName("");
        setLevel("fácil");
        setAlgorithm("");
    }

    return (
        <form className="card p-3 mb-4 mx-auto" style={{ width: "22rem" }} onSubmit={handleSubmit}>
            <h5 className="card-title mb-3"> Cadastrar novo algoritmo </h5>

            <div className="mb-2">
                <label className="form-label"> Nome </label>
                <input
                    className="form-control"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Ex.: Escovar os dentes"
                />
            </div>

            <div className="mb-2">
                <label className="form-label"> Nível </label>
                <select
                    className="form-select"
                    value={level}
                    onChange={(e) => setLevel(e.target.value)}
                >
                    <option value="fácil"> fácil </option>
                    <option value="médio"> médio </option>
                    <option value="difícil"> difícil </option>
                </select>
            </div>

            <div className="mb-3">
                <label className="form-label"> Algoritmo </label>
                <textarea
                    className="form-control"
                    value={algorithm}
                    onChange={(e) => setAlgorithm(e.target.value)}
                    placeholder="Passo 1 -> passo 2 -> passo 3"
                />
            </div>

            <button type="submit" className="btn btn-primary"> Adicionar </button>
        </form>
    );
}
