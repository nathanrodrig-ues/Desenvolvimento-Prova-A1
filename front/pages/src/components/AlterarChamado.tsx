import { useEffect, useState } from "react";
import axios from "axios";
import { Chamado } from "../models/Chamado";

function AlterarChamado(){
    const [ chamados, setChamados] = useState<Chamado[]>([]);
    const [ id, setId] = useState("");

    useEffect(() => {
        carregarChamados();
    }, []);

    async function carregarChamados(){
        try{
            const resposta = await axios.get<Chamado[]>("http://localhost:5000/api/chamado/listar");
            setChamados(resposta.data);
        }catch (error) {
            console.log(error);
        }
    }

    function submeterChamado(e: any) {
        e.preventDefault();
        enviarChamado();
    }

    async function enviarChamado() {
        try {
            const resposta = await axios.patch(`http://localhost:5000/api/chamado/alterar/${id}`);
            console.log(resposta.data);
            await carregarChamados();
        } catch (error) {
            console.log(error);
        }
    }

    return(
        <div>
            <form onSubmit={submeterChamado}>
                <h1>Alterar Chamado </h1>
                <div>
                    <label>Selecione o chamado</label>
                    <select
                        value={id}
                        onChange={(e) => setId(e.target.value)}
                        required
                    >
                        <option value="">Selecione...</option>
                        {chamados.map((chamado) => (
                            <option key={chamado.id} value={chamado.id}>
                                {chamado.id} - {chamado.Descricao} ({chamado.Status})
                            </option>
                        ))}
                    </select>
                </div>

                <button type="submit" disabled={!id}>Salvar</button>
            </form>
        </div>
    );
}

export default AlterarChamado;