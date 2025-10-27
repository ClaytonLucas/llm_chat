import { pipeline } from "https://cdn.jsdelivr.net/npm/@xenova/transformers@2.5.0";

const chat = await pipeline('text-generation', 'Xenova/distilgpt2');

const input = document.getElementById('userInput');
const output = document.getElementById('chatOutput');
const button = document.getElementById('sendBtn');

button.addEventListener('click', async () => {
  const userMessage = input.value;
  const user = document.createElement('div');
  user.className = 'message user';
  user.textContent = userMessage;
  output.appendChild(user);

  const response = await chat(userMessage, { max_new_tokens: 100, temperature: 0.8, top_p: 0.9, repetition_penalty: 1.2 });
  const bot = document.createElement('div');
  bot.className = 'message bot';
  bot.textContent = response[0].generated_text;
  output.appendChild(bot);

  input.value = '';
});
