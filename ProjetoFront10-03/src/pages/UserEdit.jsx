import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../services/api";
import "../styles/form.css"

function UserEdit() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [nome, setNome] = useState("");
    const [cidade, setCidade] = useState("");
    const [nacionalidade, setNacionalidade] = useState("");
    const [titulos, setTitulos] = useState("");
    const [imagem, setImagem] = useState("");
    const [imagemFile, setImagemFile] = useState(null);

    useEffect(() => {
        const fetchTime = async () => {
            try {
                const response = await api.get("/times");
                const time = response.data.find((t) => t._id === id);

                if (time) {
                    setNome(time.nome);
                    setCidade(time.cidade);
                    setNacionalidade(time.nacionalidade || "");
                    setTitulos(time.titulos || 0);
                    setImagem(time.imagem || "");
                    setImagemFile(null);
                }
            } catch (error) {
                console.error("Erro ao carregar time: ", error);
            }
        };
        fetchTime();
    }, [id])

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const formData = new FormData();
            formData.append('nome', nome);
            formData.append('cidade', cidade);
            formData.append('nacionalidade', nacionalidade);
            formData.append('titulos', Number(titulos));
            if (imagemFile) formData.append('imagem', imagemFile);

            await api.put(`/times/${id}`, formData);

            alert("Time atualizado com sucesso!");
            navigate("/");
        } catch (error) {
            console.error("Erro: ", error.response?.data || error.message);
            alert("Erro ao atualizar time.");
        }
    }

    return (
        <div className="create-container">
            <h2>Editar Time</h2>

            <form className="create-form" onSubmit={handleSubmit}>
                <div className="form-row">
                    <label>Nome:</label>
                    <input type="text"
                        value={nome}
                        onChange={(e) => setNome(e.target.value)}
                        required />
                </div>

                <div className="form-row">
                    <label>Cidade:</label>
                    <input type="text"
                        value={cidade}
                        onChange={(e) => setCidade(e.target.value)}
                        required />
                </div>

                <div className="form-row">
                    <label>Nacionalidade:</label>
                    <input type="text"
                        value={nacionalidade}
                        onChange={(e) => setNacionalidade(e.target.value)}
                        required />
                </div>

                <div className="form-row">
                    <label>Títulos:</label>
                    <input type="number"
                        value={titulos}
                        onChange={(e) => setTitulos(e.target.value)}
                    />
                </div>

                {imagem && (
                    <div className="form-row">
                        <label>Imagem atual:</label>
                        <img src={imagem} alt="Time" className="preview-img" />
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
    )
}

export default UserEdit;