import { useState } from "react";
import type { FormEvent } from "react";
import axios from "axios";
import { Chamado } from "../models/Chamado";

function CadastrarChamado() {
    const [Descricao, setDescricao] = useState("");

    async function cadastrar(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();

        const chamado: Chamado = {
            Descricao,
            Status: "Aberto"
        };

        try {
            await axios.post("http://localhost:5000/api/chamado/cadastrar", chamado);
            setDescricao("");
            console.log("CHAMADO CADASTRADO");
        } catch (error) {
            console.error(error);
        }
    }

    return (
        <form onSubmit={cadastrar}>
            <h1>Cadastrar Chamado</h1>

            <div>
                <label>Descrição do chamado</label>
                <input
                    type="text"
                    value={Descricao}
                    onChange={(e) => setDescricao(e.target.value)}
                    required
                />
            </div>

            <button type="submit">Cadastrar</button>
        </form>
    );
}

export default CadastrarChamado;
