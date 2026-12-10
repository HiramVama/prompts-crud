import { useState } from "react";
import Folder from "../Folder";
import { getFolders, createFolder, saveToLocalStorage } from "../../store";

const PromptsFolder = () => {
    const [folders, setFolders] = useState(getFolders());
    const [folderName, setFolderName] = useState("");
    const [message, setMessage] = useState("");

    const handleCreateFolder = () => {
        if (!folderName.trim()) {
            setMessage("Escribe un nombre para la carpeta.");
            return;
        }

        const created = createFolder(folderName);
        if (!created) {
            setMessage("Ya existe una carpeta con ese nombre.");
            return;
        }

        saveToLocalStorage();
        setFolders(getFolders());
        setFolderName("");
        setMessage("");
    };

    return (
        <>
            <h2>Carpetas de prompts</h2>
            <section className="folder-create">
                <input
                    type="text"
                    value={folderName}
                    placeholder="Nombre de la carpeta"
                    aria-label="Nombre de la carpeta"
                    onChange={event => setFolderName(event.target.value)}
                    onKeyDown={event => event.key === "Enter" && handleCreateFolder()}
                />
                <button type="button" aria-label="Crear carpeta" onClick={handleCreateFolder}>+</button>
            </section>
            {message && <p className="form-message" role="alert">{message}</p>}

            <section className="folder-grid">
                {folders.map(folder => (
                    <Folder
                        key={folder.name}
                        folderName={folder.name}
                        amountOfPrompts={folder.prompts.length}
                        lastModified={folder.updated}
                    />
                ))}
                {folders.length === 0 && <p>Aún no tienes carpetas. Crea una para comenzar.</p>}
            </section>
        </>
    );
};

export default PromptsFolder;
