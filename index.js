const API_KEY = 'aquí va mi clave de API';

const button = document.querySelector('.js-send-button');
const input = document.querySelector('.js-input');
const form = document.querySelector('.js-form');
const chatContainer = document.querySelector('.chat-container');

const conversation = [
    {
        role: 'developer',
        content: 'eres un asistente virtual, y haces parte de la clase de ing de software de la UPB en medellin, respondeme en texto plano, y reemplaza los saltos de linea por etiquetas br'
    }
];

const getChatResponse = async () => {
    const headers = {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${API_KEY}`
    }

    const body = {
        model: 'gpt-5',
        messages: conversation
    }

    const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers,
        body: JSON.stringify(body)
    });

    if (!response.ok) {
        throw new Error('Network response was not ok');
    }

    const data = await response.json();
    
    return data.choices[0].message.content;
}

const renderChat = () => {
    chatContainer.innerHTML = '';

    conversation.forEach((message) => {
        if(message.role === 'user') {
            chatContainer.innerHTML += `<h2 class="user-message">${message.content}</h2>`;
        }
        else if(message.role === 'assistant') {
            chatContainer.innerHTML += `<div class="assistant-message">${message.content}</div>`;
        }
    });
}
 
const handleSubmit = async (event) => {
    event.preventDefault();

    const inputValue = input.value.trim();

    conversation.push({
        role: 'user',
        content: inputValue
    });

    renderChat();
    cleanInput();

    const chatResponse = await getChatResponse()

    conversation.push({
        role: 'assistant',
        content: chatResponse
    });

    renderChat();
}

const cleanInput = () => {
    input.value = '';
}

const initListeners = () => {
    form.addEventListener('submit', handleSubmit);
}

const main = () => {
    initListeners();
}

main()