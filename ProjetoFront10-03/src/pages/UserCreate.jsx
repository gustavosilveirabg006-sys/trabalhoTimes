import { useState } from "react";
import api from "../services/api";
import "../styles/form.css"

function UserCreate() {
    const [nome, setNome] = useState("");
    const [cidade, setCidade] = useState("");
    const [nacionalidade, setNacionalidade] = useState("");
    const [titulos, setTitulos] = useState("");
    const [imagemFile, setImagemFile] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const formData = new FormData();
            formData.append('nome', nome);
            formData.append('cidade', cidade);
            formData.append('nacionalidade', nacionalidade);
            formData.append('titulos', titulos ? Number(titulos) : 0);
            if (imagemFile) formData.append('imagem', imagemFile);

            const response = await api.post("/times", formData);

            console.log("Resposta da API:", response.data)

            setNome("");
            setCidade("");
            setNacionalidade("");
            setTitulos("");
            setImagemFile(null);
            alert("Time criado com sucesso");
        } catch (error) {
            console.error("Erro: ", error.response?.data || error.message);
            alert("Erro ao criar time.")
        }
    }

    return (
        <div className="create-container">
            <h2>Criar Time</h2>

            <form className="create-form" onSubmit={handleSubmit}>
                <div className="form-row">
                    <label>Nome do Time</label>
                    <input type="text"
                        value={nome}
                        onChange={(e) => setNome(e.target.value)}
                        required
                    />
                </div>

                <div className="form-row">
                    <label>Cidade</label>
                    <input type="text"
                        value={cidade}
                        onChange={(e) => setCidade(e.target.value)}
                        required
                    />
                </div>

                <div className="form-row">
                    <label>Nacionalidade</label>
                    <input type="text"
                        value={nacionalidade}
                        onChange={(e) => setNacionalidade(e.target.value)}
                        required
                    />
                </div>

                <div className="form-row">
                    <label>Títulos Conquistados</label>
                    <input type="number"
                        value={titulos}
                        onChange={(e) => setTitulos(e.target.value)}
                    />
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

export default UserCreate;