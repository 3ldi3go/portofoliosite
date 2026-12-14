async function leesBody(response) {
  const tekst = await response.text();
  try {
    return JSON.parse(tekst);
  } catch {
    return tekst;
  }
}

// Je backend geeft bij fouten een string (login) of een lijst met
// { code, description } (register). Dit maakt daar leesbare tekst van.
function foutTekst(data) {
  if (Array.isArray(data)) {
    return data.map((e) => e.description).join(' ');
  }
  if (typeof data === 'string' && data) return data;
  if (data && data.title) return data.title;
  return 'Er ging iets mis. Probeer het opnieuw.';
}

async function post(pad, body) {
  const response = await fetch(pad, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include', 
    body: JSON.stringify(body),
  });

  const data = await leesBody(response);
  if (!response.ok) throw new Error(foutTekst(data));
  return data;
}

export function registreer(email, password) {
  return post('/api/register', { email, password });
}

export function login(email, password) {
  return post('/api/login', { email, password });
}

export async function getMe() {
  const response = await fetch('/api/me', { credentials: 'include' });
  if (!response.ok) throw new Error('Kon gebruiker niet ophalen.');
  return response.json(); // { ingelogd: false } of { ingelogd: true, email, roles: [...] }
}

export function logout() {
  return post('/api/logout', {});
}

export async function getCsrfToken() {
  const response = await fetch('/api/security/csrf-token', {
    credentials: 'include',
    cache: 'no-store'
  });

  if (!response.ok)
    throw new Error('Kon CSRF-token niet ophalen.');

  const data = await response.json();
  return data.token;
}