import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import "../styles/form.css";

function TaskEdit() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [nome, setNome] = useState("");
    const [posicao, setPosicao] = useState("");
    const [idade, setIdade] = useState("");
    const [timeId, setTimeId] = useState("");
    const [imagem, setImagem] = useState("");
    const [imagemFile, setImagemFile] = useState(null);

    const [times, setTimes] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const jogadorResponse = await api.get("/jogadores");
                const jogador = jogadorResponse.data.find((j) => j._id === id);

                if (jogador) {
                    setNome(jogador.nome);
                    setPosicao(jogador.posicao || "");
                    setIdade(jogador.idade || "");
                    setTimeId(jogador.time?._id || jogador.time || "");
                    setImagem(jogador.imagem || "");
                    setImagemFile(null);
                }

                const timesResponse = await api.get("/times");
                setTimes(timesResponse.data);

            } catch (error) {
                console.error("Erro ao carregar dados:", error);
            }
        };

        fetchData();
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const formData = new FormData();
            formData.append('nome', nome);
            formData.append('posicao', posicao);
            formData.append('idade', Number(idade));
            formData.append('timeId', timeId);
            if (imagemFile) formData.append('imagem', imagemFile);

            await api.put(`/jogadores/${id}`, formData);

            alert("Jogador atualizado com sucesso!");
            navigate("/jogadores");

        } catch (error) {
            console.error("Erro:", error.response?.data || error.message);
            alert("Erro ao atualizar jogador.");
        }
    };

    return (
        <div className="create-container">
            <h2>Editar Jogador</h2>

            <form className="create-form" onSubmit={handleSubmit}>

                <div className="form-row">
                    <label>Nome</label>
                    <input
                        type="text"
                        value={nome}
                        onChange={(e) => setNome(e.target.value)}
                        required
                    />
                </div>

                <div className="form-row">
                    <label>Posição</label>
                    <input
                        type="text"
                        value={posicao}
                        onChange={(e) => setPosicao(e.target.value)}
                        required
                    />
                </div>

                <div className="form-row">
                    <label>Idade</label>
                    <input
                        type="number"
                        min="0"
                        value={idade}
                        onChange={(e) => setIdade(e.target.value)}
                        required
                    />
                </div>

                <div className="form-row">
                    <label>Time</label>
                    <select
                        value={timeId}
                        onChange={(e) => setTimeId(e.target.value)}
                        required
                    >
                        <option value="">Selecione um time</option>

                        {times.map((time) => (
                            <option key={time._id} value={time._id}>
                                {time.nome}
                            </option>
                        ))}
                    </select>
                </div>

                {imagem && (
                    <div className="form-row">
                        <label>Imagem atual:</label>
                        <img src={imagem} alt="Jogador" className="preview-img" />
                    </div>
                )}
                <div className="form-row">
                    <label>Imagem</label>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => setImagemFile(e.target.files[0] || null)}
                    />
                </div>

                <div className="form-row button-row">
                    <button type="submit">Salvar</button>
                </div>

            </form>
        </div>
    );
}

export default TaskEdit;