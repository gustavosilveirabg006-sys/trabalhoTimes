import { useEffect, useState } from "react";
import api from "../services/api";
import { Link } from "react-router-dom";
import "../styles/list.css";

function UserList() {
    const [times, setTimes] = useState([]);

    const fetchTimes = async () => {
        const response = await api.get("/times");
        setTimes(response.data);
    };

    useEffect(() => {
        fetchTimes();
    }, [])

    const deleteTime = async (id) => {
        const confirmDelete = window.confirm("Tem certeza que deseja excluir este time");

        if (!confirmDelete) {
            return
        }

        try {
            await api.delete(`/times/${id}`);
            fetchTimes();
            alert("Time excluído com sucesso");
        } catch (error) {
            console.error("Erro ao excluir: ", error);
            alert("Erro ao excluir time");
        }
    };

    return (
        <div className="container">
            <h1>Lista de Times</h1>

            {times.length === 0 && <p>Nenhum time cadastrado.</p>}

            {times.map((time) => (
                <div className="card" key={time._id}>
                    <div>
                        {time.imagem && (
                            <img
                                src={time.imagem.startsWith('http') ? time.imagem : `${api.defaults.baseURL}${time.imagem}`}
                                alt={time.nome}
                                className="card-img"
                            />
                        )}
                        <strong>{time.nome}</strong>
                        <p>Cidade: {time.cidade}</p>
                        <p>Nacionalidade: {time.nacionalidade}</p>
                        <p>Títulos: {time.titulos || 0}</p>
                    </div>

                    <div className="actions">
                        <Link to={`/edit/${time._id}`}>
                            <button className="edit-btn" >Editar</button>
                        </Link>

                        <button className="delete-btn" onClick={() => deleteTime(time._id)}>Excluir</button>
                    </div>
                </div>
            ))}
        </div>
    )
}

export default UserList;