let diccPrompts = {
    folders: [],
    lastSync: null
};

const folderTemplate = {
    name: "",
    created: null,
    updated: null,
    prompts: []
};

const promptTemplate = {
    alias: "",
    prompt: "",
    created: null,
    updated: null,
    queried: []
};

const LOCALSTORAGEKEY = "diccpromptsdata";

function saveToLocalStorage() {
    diccPrompts.lastSync = new Date().toISOString();
    window.localStorage.setItem(LOCALSTORAGEKEY, JSON.stringify(diccPrompts));
}

function loadFromLocalStorage() {
    const savedData = window.localStorage.getItem(LOCALSTORAGEKEY);
    if (savedData) {
        try {
            diccPrompts = JSON.parse(savedData);
        } catch {
            diccPrompts = { folders: [], lastSync: null };
        }
    }
}

function getFolders() {
    return [...diccPrompts.folders];
}

function createFolder(folderName) {
    const name = folderName.trim();
    if (!name || diccPrompts.folders.some(folder => folder.name.toLowerCase() === name.toLowerCase())) {
        return false;
    }

    const now = new Date().toISOString();
    diccPrompts.folders.push({
        ...folderTemplate,
        name,
        created: now,
        updated: now
    });
    return true;
}


function savePromptToFolder(folderName, alias, promptText) {
    const folder = diccPrompts.folders.find(item => item.name === folderName);
    const cleanAlias = alias.trim();
    const cleanPrompt = promptText.trim();

    if (!folder || !cleanAlias || !cleanPrompt) return false;

    const existingPrompt = folder.prompts.find(item => item.alias === cleanAlias);
    const now = new Date().toISOString();

    if (existingPrompt) {
        existingPrompt.prompt = cleanPrompt;
        existingPrompt.updated = now;
    } else {
        folder.prompts.push({
            ...promptTemplate,
            alias: cleanAlias,
            prompt: cleanPrompt,
            created: now,
            updated: now
        });
    }

    folder.updated = now;
    return true;
}

function deletePromptFromFolder(folderName, alias) {
    const folder = diccPrompts.folders.find(item => item.name === folderName);
    if (!folder) return false;

    const originalLength = folder.prompts.length;
    folder.prompts = folder.prompts.filter(item => item.alias !== alias);

    if (folder.prompts.length === originalLength) return false;

    folder.updated = new Date().toISOString();
    return true;
}

function savePromptQueried(folderName, alias) {
    const folder = diccPrompts.folders.find(item => item.name === folderName);
    const prompt = folder?.prompts.find(item => item.alias === alias);
    if (prompt) {
        prompt.queried.push(new Date().toISOString());
        prompt.updated = new Date().toISOString();
        folder.updated = prompt.updated;
    }
}

function getPromptsFromFolder(folderName) {
    const folder = diccPrompts.folders.find(item => item.name === folderName);
    return folder ? [...folder.prompts] : [];
}

export {
    saveToLocalStorage,
    loadFromLocalStorage,
    getFolders,
    createFolder,
    savePromptToFolder,
    deletePromptFromFolder,
    savePromptQueried,
    getPromptsFromFolder
};
