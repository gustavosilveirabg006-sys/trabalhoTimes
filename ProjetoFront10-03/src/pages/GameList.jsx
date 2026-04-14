import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";
import "../styles/list.css";

function GameList() {
    const [jogos, setJogos] = useState([]);

    const fetchJogos = async () => {
        try {
            const response = await api.get("/jogos");
            setJogos(response.data);
        } catch (error) {
            console.error("Erro ao buscar jogos:", error);
        }
    };

    useEffect(() => {
        fetchJogos();
    }, []);

    const deleteJogo = async (id) => {
        const confirmDelete = window.confirm("Tem certeza que deseja excluir este jogo?");
        if (!confirmDelete) return;

        try {
            await api.delete(`/jogos/${id}`);
            fetchJogos();
            alert("Jogo excluído com sucesso!");
        } catch (error) {
            console.error("Erro ao excluir jogo:", error);
            alert("Erro ao excluir jogo.");
        }
    };

    return (
        <div className="container">
            <h1>Lista de Jogos</h1>

            {jogos.length === 0 && <p>Nenhum jogo cadastrado.</p>}

            {jogos.map((jogo) => (
                <div className="card" key={jogo._id}>
                    <div className="game-teams">
                        <div className="team-card">
                            {jogo.timeCasa?.imagem && (
                                <img
                                    src={jogo.timeCasa.imagem.startsWith('http') ? jogo.timeCasa.imagem : `${api.defaults.baseURL}${jogo.timeCasa.imagem}`}
                                    alt={jogo.timeCasa.nome}
                                    className="team-img"
                                />
                            )}
                            <strong>{jogo.timeCasa?.nome || 'Time Casa'}</strong>
                        </div>
                        <span> x </span>
                        <div className="team-card">
                            {jogo.timeFora?.imagem && (
                                <img
                                    src={jogo.timeFora.imagem.startsWith('http') ? jogo.timeFora.imagem : `${api.defaults.baseURL}${jogo.timeFora.imagem}`}
                                    alt={jogo.timeFora.nome}
                                    className="team-img"
                                />
                            )}
                            <strong>{jogo.timeFora?.nome || 'Time Fora'}</strong>
                        </div>
                    </div>
                    <div>
                        <p>Data: {jogo.data ? new Date(jogo.data).toLocaleDateString('pt-BR') : 'Sem data'}</p>
                        <p>Local: {jogo.local}</p>
                        <p>Placar: {jogo.placarCasa} x {jogo.placarFora}</p>
                        <p>Status: {jogo.status}</p>
                    </div>

                    <div className="actions">
                        <Link to={`/jogos/edit/${jogo._id}`}>
                            <button className="edit-btn">Editar</button>
                        </Link>
                        <button className="delete-btn" onClick={() => deleteJogo(jogo._id)}>
                            Excluir
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
}

export default GameList;
