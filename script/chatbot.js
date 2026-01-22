// VALIDACIÓN DE ACCESO INMEDIATA
const authKey = localStorage.getItem('lab_auth');
if (!authKey) {
    window.location.href = 'login.html';
}

// Configuración de la conexión
const BASE_URL = "https://chatbot.laboratoriobrujula.com.ar";

// State management
let documents = [];
let messages = [];
let isSidebarOpen = true;
let isLoading = false;

// UI Selection
const sidebar = document.getElementById('sidebar');
const btnOpenSidebar = document.getElementById('open-sidebar');
const btnCloseSidebar = document.getElementById('close-sidebar');
const fileInput = document.getElementById('file-input');
const btnUpload = document.getElementById('btn-upload');
const docListContainer = document.getElementById('document-list');
const docCountDisplay = document.getElementById('doc-count');
const chatContainer = document.getElementById('chat-container');
const chatForm = document.getElementById('chat-form');
const chatInput = document.getElementById('chat-input');
const btnSend = document.getElementById('btn-send');
const indexingLoader = document.getElementById('indexing-loader');
const summaryContainer = document.getElementById('summary-container');
const summaryText = document.getElementById('summary-text');
const emptyState = document.getElementById('empty-state');

// Función auxiliar para manejar sesiones inválidas
const handleAuthError = (response) => {
    if (response.status === 401) {
        localStorage.removeItem('lab_auth');
        window.location.href = 'login.html';
        return true;
    }
    return false;
};

const updateUI = () => {
    if (sidebar) {
        sidebar.style.width = isSidebarOpen ? '320px' : '0px';
        sidebar.style.borderRightWidth = isSidebarOpen ? '1px' : '0px';
    }

    const hasDocs = documents.length > 0;
    chatInput.disabled = !hasDocs || isLoading;
    btnSend.disabled = !hasDocs || isLoading || !chatInput.value.trim();
    chatInput.placeholder = hasDocs ? "Pregunta sobre la normativa..." : "Sube normativas primero...";

    if (docCountDisplay) {
        docCountDisplay.textContent = `${documents.length} documentos activos`;
    }

    renderDocumentList();
};

const renderDocumentList = () => {
    if (!docListContainer) return;
    if (documents.length === 0) {
        docListContainer.innerHTML = `
            <div class="text-center py-8">
                <p class="text-xs text-slate-400 italic">No hay documentos cargados.</p>
            </div>
        `;
        return;
    }

    docListContainer.innerHTML = '';
    documents.forEach(doc => {
        const div = document.createElement('div');
        div.className = 'group flex items-center justify-between p-2 hover:bg-slate-50 rounded-lg transition-colors cursor-default';
        div.innerHTML = `
            <div class="flex items-center gap-3 overflow-hidden">
                <svg class="text-slate-400 flex-shrink-0" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>
                <span class="text-sm text-slate-600 truncate">${doc.name}</span>
            </div>
            <button class="delete-doc opacity-0 group-hover:opacity-100 p-1 text-slate-300 hover:text-red-500 transition-all" data-id="${doc.id}">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" y1="11" x2="10" y2="17"/><line x1="14" y1="11" x2="14" y2="17"/></svg>
            </button>
        `;
        div.querySelector('.delete-doc')?.addEventListener('click', (e) => {
            e.stopPropagation();
            removeDocument(doc.id);
        });
        docListContainer.appendChild(div);
    });
};

const removeDocument = (id) => {
    documents = documents.filter(d => d.id !== id);
    updateUI();
};

const appendMessage = (msg) => {
    if (emptyState) emptyState.style.display = 'none';
    if (!chatContainer) return;
    const div = document.createElement('div');
    div.className = `flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`;
    div.innerHTML = `
        <div class="max-w-[85%] md:max-w-[75%] rounded-2xl p-4 shadow-sm ${msg.role === 'user'
            ? 'bg-cr4 text-white' 
            : 'bg-white border border-slate-200 text-slate-800'
        }">
            <div class="text-sm leading-relaxed whitespace-pre-wrap">${msg.text}</div>
        </div>
    `;
    chatContainer.appendChild(div);
    chatContainer.scrollTop = chatContainer.scrollHeight;
};

const handleFiles = async (e) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    if (indexingLoader) indexingLoader.classList.remove('hidden');

    for (const file of Array.from(files)) {
        const formData = new FormData();
        formData.append('file', file);

        try {
            const response = await fetch(`${BASE_URL}/api/upload`, {
                method: 'POST',
                headers: { 'X-Auth-Token': authKey },
                body: formData
            });

            if (handleAuthError(response)) return;

            if (response.ok) {
                documents.push({
                    id: crypto.randomUUID(),
                    name: file.name,
                    size: file.size
                });
            }
        } catch (err) {
            console.error("Error subiendo archivo:", err);
        }
    }
    
    if (indexingLoader) indexingLoader.classList.add('hidden');
    updateUI();
    generateAutoSummary(); 
};

const generateAutoSummary = async () => {
    if (documents.length === 0) return;
    try {
        const res = await fetch(`${BASE_URL}/api/chat`, {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'X-Auth-Token': authKey
            },
            body: JSON.stringify({ prompt: "Resume brevemente de qué tratan los documentos cargados en 2 líneas." })
        });

        if (handleAuthError(res)) return;

        const data = await res.json();
        if (summaryContainer && summaryText) {
            summaryContainer.classList.remove('hidden');
            summaryText.textContent = data.response || "Análisis completado.";
        }
    } catch (err) {
        console.error("Summary error:", err);
    }
};

const sendMessage = async (e) => {
    e.preventDefault();
    const prompt = chatInput.value.trim();
    if (!prompt || isLoading) return;

    appendMessage({ id: crypto.randomUUID(), role: 'user', text: prompt });
    chatInput.value = '';
    isLoading = true;
    updateUI();

    try {
        const res = await fetch(`${BASE_URL}/api/chat`, {
            method: 'POST',
            headers: { 
                'Content-Type': 'application/json',
                'X-Auth-Token': authKey
            },
            body: JSON.stringify({ prompt: prompt })
        });

        if (handleAuthError(res)) return;

        if (!res.ok) throw new Error("Error en el servidor");
        const data = await res.json();

        appendMessage({
            id: crypto.randomUUID(),
            role: 'assistant',
            text: data.response
        });
    } catch (err) {
        console.error("Error al enviar mensaje:", err);
        appendMessage({ 
            role: 'assistant', 
            text: "Error de conexión: Asegúrese de que el servidor del laboratorio esté encendido." 
        });
    } finally {
        isLoading = false;
        updateUI();
    }
};

// Event Binding
btnOpenSidebar?.addEventListener('click', () => { isSidebarOpen = true; updateUI(); });
btnCloseSidebar?.addEventListener('click', () => { isSidebarOpen = false; updateUI(); });
btnUpload?.addEventListener('click', () => fileInput.click());
fileInput?.addEventListener('change', handleFiles);
chatForm?.addEventListener('submit', sendMessage);
chatInput?.addEventListener('input', () => {
    btnSend.disabled = !chatInput.value.trim() || isLoading;
});

// Init
updateUI();