
async function leesBody(response) {
  const tekst = await response.text();
  try {
    return JSON.parse(tekst);
  } catch {
    return tekst;
  }
}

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
    credentials: 'include', // nodig zodat de login-cookie wordt opgeslagen en meegestuurd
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