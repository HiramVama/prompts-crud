import { useState } from "react";
import {
    getFolders,
    getPromptsFromFolder,
    savePromptToFolder,
    deletePromptFromFolder,
    saveToLocalStorage
} from "../../store";

const ManagePromptsContent = () => {
    const [folders, setFolders] = useState(getFolders());
    const [selectedFolder, setSelectedFolder] = useState("");
    const [editingAlias, setEditingAlias] = useState(null);
    const [editAlias, setEditAlias] = useState("");
    const [editPrompt, setEditPrompt] = useState("");
    const [message, setMessage] = useState("");

    const prompts = selectedFolder ? getPromptsFromFolder(selectedFolder) : [];

    const refresh = () => setFolders(getFolders());

    const startEditing = (promptItem) => {
        setEditingAlias(promptItem.alias);
        setEditAlias(promptItem.alias);
        setEditPrompt(promptItem.prompt);
        setMessage("");
    };

    const handleUpdate = (event) => {
        event.preventDefault();

        if (!editAlias.trim() || !editPrompt.trim()) {
            setMessage("El nombre y el contenido no pueden estar vacíos.");
            return;
        }

        const duplicate = prompts.some(item =>
            item.alias.toLowerCase() === editAlias.trim().toLowerCase() &&
            item.alias !== editingAlias
        );

        if (duplicate) {
            setMessage("Ya existe otro prompt con ese nombre en esta carpeta.");
            return;
        }

        if (editAlias.trim() !== editingAlias) {
            deletePromptFromFolder(selectedFolder, editingAlias);
        }

        savePromptToFolder(selectedFolder, editAlias, editPrompt);
        saveToLocalStorage();
        setEditingAlias(null);
        setMessage("");
        refresh();
    };

    const handleDelete = (alias) => {
        if (!window.confirm(`¿Seguro que deseas eliminar "${alias}"?`)) return;

        deletePromptFromFolder(selectedFolder, alias);
        saveToLocalStorage();
        setEditingAlias(null);
        refresh();
    };

    return (
        <>
            <section className="manage-folder-picker">
                <label htmlFor="manage-folder">Selecciona una carpeta</label>
                <select
                    id="manage-folder"
                    value={selectedFolder}
                    onChange={event => {
                        setSelectedFolder(event.target.value);
                        setEditingAlias(null);
                        setMessage("");
                    }}
                >
                    <option value="">-- Elige una carpeta --</option>
                    {folders.map(folder => (
                        <option key={folder.name} value={folder.name}>{folder.name}</option>
                    ))}
                </select>
            </section>

            {message && <p className="form-message" role="alert">{message}</p>}

            {folders.length === 0 ? (
                <p>Aún no tienes carpetas. Primero crea una desde Inicio.</p>
            ) : selectedFolder ? (
                <section className="prompt-list">
                    <h2>Prompts de: {selectedFolder}</h2>
                    {prompts.length === 0 && <p>Esta carpeta todavía no tiene prompts.</p>}

                    {prompts.map(item => (
                        <article className="prompt-card" key={item.alias}>
                            {editingAlias === item.alias ? (
                                <form className="prompt-edit-form" onSubmit={handleUpdate}>
                                    <label>
                                        Nombre
                                        <input value={editAlias} onChange={event => setEditAlias(event.target.value)} />
                                    </label>
                                    <label>
                                        Contenido
                                        <textarea rows={5} value={editPrompt} onChange={event => setEditPrompt(event.target.value)} />
                                    </label>
                                    <div className="prompt-actions">
                                        <button type="submit">Guardar cambios</button>
                                        <button type="button" className="secondary-button" onClick={() => setEditingAlias(null)}>Cancelar</button>
                                    </div>
                                </form>
                            ) : (
                                <>
                                    <h3>{item.alias}</h3>
                                    <p className="prompt-content">{item.prompt}</p>
                                    <p className="prompt-date">Creado: {item.created ? new Date(item.created).toLocaleString() : "Fecha no disponible"}</p>
                                    <div className="prompt-actions">
                                        <button type="button" onClick={() => startEditing(item)}>Editar</button>
                                        <button type="button" className="delete-button" onClick={() => handleDelete(item.alias)}>Eliminar</button>
                                    </div>
                                </>
                            )}
                        </article>
                    ))}
                </section>
            ) : (
                <p>Elige una carpeta para consultar, editar o eliminar sus prompts.</p>
            )}
        </>
    );
};

export default ManagePromptsContent;
