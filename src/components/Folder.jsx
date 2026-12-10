const Folder = ({ folderName, amountOfPrompts, lastModified }) => {
    const formattedDate = lastModified
        ? new Date(lastModified).toLocaleDateString()
        : "Sin modificaciones";

    return (
        <article className="folder" aria-label={`Carpeta ${folderName}`}>
            <div>{folderName}</div>
            <div>{amountOfPrompts}</div>
            <div>Última modificación: {formattedDate}</div>
        </article>
    );
};

export default Folder;
