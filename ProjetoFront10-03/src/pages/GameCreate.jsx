import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "../styles/form.css";

function GameCreate() {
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

        if (timeCasa === timeFora) {
            alert("Escolha times diferentes para casa e fora.");
            return;
        }

        try {
            await api.post("/jogos", {
                timeCasa,
                timeFora,
                data,
                local,
                placarCasa: Number(placarCasa),
                placarFora: Number(placarFora),
                status,
            });

            alert("Jogo criado com sucesso!");
            navigate("/jogos");
        } catch (error) {
            console.error("Erro ao criar jogo:", error.response?.data || error.message);
            alert("Erro ao criar jogo.");
        }
    };

    return (
        <div className="create-container">
            <h2>Criar Jogo</h2>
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
                    <button type="submit">Criar</button>
                </div>
            </form>
        </div>
    );
}

export default GameCreate;
