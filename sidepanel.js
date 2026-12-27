const $ = selector => document.querySelector(selector);
const send = message => chrome.runtime.sendMessage(message);
$('#open').onclick = () => send({ type: 'dashboard:open', path: '/workspace' });
$('#settings').onclick = () => send({ type: 'dashboard:openSettings' });
document.querySelectorAll('[data-path]').forEach(button => { button.onclick = () => send({ type: 'dashboard:open', path: button.dataset.path }); });
const result = await send({ type: 'connection:check' });
$('#status').textContent = result?.result?.ok ? 'Connected' : result?.result?.status === 401 ? 'Sign in required' : 'Dashboard offline';
$('#status').className = result?.result?.ok ? 'ok' : 'warning';
