import { useEffect, useState } from "react";
import api from "../services/api";
import { Link } from "react-router-dom";
import "../styles/list.css";

function TaskList() {
    const [jogadores, setJogadores] = useState([]);

    const fetchJogadores = async () => {
        try {
            const response = await api.get("/jogadores");
            setJogadores(response.data);
        } catch (error) {
            console.error("Erro ao buscar jogadores:", error);
        }
    };

    useEffect(() => {
        fetchJogadores();
    }, []);

    const deleteJogador = async (id) => {
        const confirmDelete = window.confirm("Tem certeza que deseja excluir este jogador?");

        if (!confirmDelete) {
            return;
        }

        try {
            await api.delete(`/jogadores/${id}`);
            fetchJogadores();
            alert("Jogador excluído com sucesso!");
        } catch (error) {
            console.error("Erro ao excluir:", error);
            alert("Erro ao excluir jogador.");
        }
    };

    return (
        <div className="container">
            <h1>Lista de Jogadores</h1>

            {jogadores.length === 0 && <p>Nenhum jogador cadastrado.</p>}

            {jogadores.map((jogador) => (
                <div className="card" key={jogador._id}>
                    <div>
                        {jogador.imagem && (
                            <img
                                src={jogador.imagem.startsWith('http') ? jogador.imagem : `${api.defaults.baseURL}${jogador.imagem}`}
                                alt={jogador.nome}
                                className="card-img"
                            />
                        )}
                        <strong>{jogador.nome}</strong>
                        <p>Posição: {jogador.posicao}</p>
                        <p>Idade: {jogador.idade}</p>

                        {/* Associação com time */}
                        {jogador.time && (
                            <p>
                                <strong>Time:</strong> {typeof jogador.time === 'object' ? jogador.time.nome : jogador.time}
                            </p>
                        )}
                    </div>

                    <div className="actions">
                        <Link to={`/jogadores/edit/${jogador._id}`}>
                            <button className="edit-btn">Editar</button>
                        </Link>

                        <button
                            className="delete-btn"
                            onClick={() => deleteJogador(jogador._id)}
                        >
                            Excluir
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default TaskList;