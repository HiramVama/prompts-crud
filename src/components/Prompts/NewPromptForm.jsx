import { useState } from "react";
import { useNavigate } from "react-router";
import { getFolders, savePromptToFolder, saveToLocalStorage } from "../../store";

const NewPromptForm = () => {
    const folders = getFolders();
    const navigate = useNavigate();
    const [folderName, setFolderName] = useState(folders[0]?.name ?? "");
    const [alias, setAlias] = useState("");
    const [prompt, setPrompt] = useState("");
    const [message, setMessage] = useState("");

    const handleSubmit = (event) => {
        event.preventDefault();
        if (!folderName) {
            setMessage("Primero debes crear una carpeta en Inicio.");
            return;
        }
        if (!alias.trim() || !prompt.trim()) {
            setMessage("Completa el nombre y el contenido del prompt.");
            return;
        }

        const alreadyExists = getFolders()
            .find(folder => folder.name === folderName)
            ?.prompts.some(item => item.alias.toLowerCase() === alias.trim().toLowerCase());

        if (alreadyExists) {
            setMessage("Ya existe un prompt con ese nombre en esta carpeta. Usa otro nombre.");
            return;
        }

        savePromptToFolder(folderName, alias, prompt);
        saveToLocalStorage();
        navigate("/");
    };

    return (
        <form className="prompt-form" onSubmit={handleSubmit}>
            <label>
                Carpeta
                <select value={folderName} onChange={event => setFolderName(event.target.value)}>
                    {folders.length === 0 && <option value="">No hay carpetas disponibles</option>}
                    {folders.map(folder => <option key={folder.name} value={folder.name}>{folder.name}</option>)}
                </select>
            </label>

            <label>
                Nombre del prompt
                <input
                    value={alias}
                    onChange={event => setAlias(event.target.value)}
                    placeholder="Ej. Resumen de un artículo"
                    maxLength={80}
                />
            </label>

            <label>
                Contenido del prompt
                <textarea
                    value={prompt}
                    onChange={event => setPrompt(event.target.value)}
                    placeholder="Escribe aquí las instrucciones del prompt..."
                    rows={7}
                />
            </label>

            {message && <p className="form-message" role="alert">{message}</p>}

            <button type="submit" disabled={folders.length === 0}>Guardar prompt</button>
        </form>
    );
};

export default NewPromptForm;
