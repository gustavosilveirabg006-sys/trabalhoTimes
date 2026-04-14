import { useState, useEffect } from "react";
import api from "../services/api";
import "../styles/form.css";

function TaskCreate() {
    const [nome, setNome] = useState("");
    const [posicao, setPosicao] = useState("");
    const [idade, setIdade] = useState("");
    const [timeId, setTimeId] = useState("");
    const [imagemFile, setImagemFile] = useState(null);

    const [times, setTimes] = useState([]);

    useEffect(() => {
        const fetchTimes = async () => {
            try {
                const response = await api.get("/times");
                setTimes(response.data);
            } catch (error) {
                console.error("Erro ao buscar times:", error);
            }
        };

        fetchTimes();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const formData = new FormData();
            formData.append('nome', nome);
            formData.append('posicao', posicao);
            formData.append('idade', Number(idade));
            formData.append('timeId', timeId);
            if (imagemFile) formData.append('imagem', imagemFile);

            const response = await api.post("/jogadores", formData);

            console.log("Resposta da API:", response.data);

            setNome("");
            setPosicao("");
            setIdade("");
            setTimeId("");
            setImagemFile(null);
            alert("Jogador criado com sucesso!");

        } catch (error) {
            console.error("Erro:", error.response?.data || error.message);
            alert("Erro ao criar jogador.");
        }
    };

    return (
        <div className="create-container">
            <h2>Criar Jogador</h2>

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

                <div className="form-row">
                    <label>Imagem</label>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => setImagemFile(e.target.files[0] || null)}
                    />
                </div>

                <div className="form-row button-row">
                    <button type="submit">Criar</button>
                </div>

            </form>
        </div>
    );
}

export default TaskCreate;