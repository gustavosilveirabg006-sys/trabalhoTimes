import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";
import "../styles/form.css";

function GameEdit() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [times, setTimes] = useState([]);
    const [timeCasa, setTimeCasa] = useState("");
    const [timeFora, setTimeFora] = useState("");
    const [data, setData] = useState("");
    const [local, setLocal] = useState("");
    const [placarCasa, setPlacarCasa] = useState(0);
    const [placarFora, setPlacarFora] = useState(0);
    const [status, setStatus] = useState("agendado");

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [timesResponse, jogosResponse] = await Promise.all([
                    api.get("/times"),
                    api.get("/jogos"),
                ]);

                setTimes(timesResponse.data);

                const jogo = jogosResponse.data.find((item) => item._id === id);
                if (jogo) {
                    setTimeCasa(jogo.timeCasa?._id || jogo.timeCasa);
                    setTimeFora(jogo.timeFora?._id || jogo.timeFora);
                    setData(jogo.data ? new Date(jogo.data).toISOString().slice(0, 10) : "");
                    setLocal(jogo.local || "");
                    setPlacarCasa(jogo.placarCasa ?? 0);
                    setPlacarFora(jogo.placarFora ?? 0);
                    setStatus(jogo.status || "agendado");
                }
            } catch (error) {
                console.error("Erro ao carregar jogo:", error);
            }
        };

        fetchData();
    }, [id]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (timeCasa === timeFora) {
            alert("Escolha times diferentes para casa e fora.");
            return;
        }

        try {
            await api.put(`/jogos/${id}`, {
                timeCasa,
                timeFora,
                data,
                local,
                placarCasa: Number(placarCasa),
                placarFora: Number(placarFora),
                status,
            });

            alert("Jogo atualizado com sucesso!");
            navigate("/jogos");
        } catch (error) {
            console.error("Erro ao atualizar jogo:", error.response?.data || error.message);
            alert("Erro ao atualizar jogo.");
        }
    };

    return (
        <div className="create-container">
            <h2>Editar Jogo</h2>
            <form className="create-form" onSubmit={handleSubmit}>
                <div className="form-row">
                    <label>Time Casa</label>
                    <select value={timeCasa} onChange={(e) => setTimeCasa(e.target.value)} required>
                        <option value="">Selecione um time</option>
                        {times.map((time) => (
                            <option key={time._id} value={time._id}>
                                {time.nome}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="form-row">
                    <label>Time Fora</label>
                    <select value={timeFora} onChange={(e) => setTimeFora(e.target.value)} required>
                        <option value="">Selecione um time</option>
                        {times.map((time) => (
                            <option key={time._id} value={time._id}>
                                {time.nome}
                            </option>
                        ))}
                    </select>
                </div>

                <div className="form-row">
                    <label>Data</label>
                    <input type="date" value={data} onChange={(e) => setData(e.target.value)} required />
                </div>

                <div className="form-row">
                    <label>Local</label>
                    <input type="text" value={local} onChange={(e) => setLocal(e.target.value)} required />
                </div>

                <div className="form-row">
                    <label>Placar Casa</label>
                    <input type="number" min="0" value={placarCasa} onChange={(e) => setPlacarCasa(e.target.value)} />
                </div>

                <div className="form-row">
                    <label>Placar Fora</label>
                    <input type="number" min="0" value={placarFora} onChange={(e) => setPlacarFora(e.target.value)} />
                </div>

                <div className="form-row">
                    <label>Status</label>
                    <select value={status} onChange={(e) => setStatus(e.target.value)}>
                        <option value="agendado">Agendado</option>
                        <option value="em andamento">Em andamento</option>
                        <option value="finalizado">Finalizado</option>
                    </select>
                </div>

                <div className="form-row button-row">
                    <button type="submit">Salvar</button>
                </div>
            </form>
        </div>
    );
}

export default GameEdit;
