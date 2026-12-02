import { useEffect, useState } from "react";
import axios from "axios";
import { Chamado } from "../models/Chamado";

function ListarChamadosResolvidos() {
    const [chamados, setChamados] = useState<Chamado[]>([]);

    useEffect(() => {
        listarChamados();
    }, []);

    async function listarChamados() {
        try {
            const resposta = await axios.get<Chamado[]>(
                "http://localhost:5000/api/chamado/resolvidos"
            );

            // Garante que somente o status exatamente "Resolvido" seja exibido.
            setChamados(
                resposta.data.filter((chamado) => chamado.Status === "Resolvido")
            );
        } catch (error) {
            console.log(error);
        }
    }

    return (
        <div>
            <h1>CHAMADOS RESOLVIDOS</h1>

            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Descrição</th>
                        <th>Status</th>
                        <th>Criado em</th>
                    </tr>
                </thead>

                <tbody>
                    {chamados.map((chamado) => (
                        <tr key={chamado.id}>
                            <td>{chamado.id}</td>
                            <td>{chamado.Descricao}</td>
                            <td>{chamado.Status}</td>
                            <td>{chamado.criadoEm}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default ListarChamadosResolvidos;
