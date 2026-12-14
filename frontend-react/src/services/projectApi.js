import { getCsrfToken } from './AuthApi';

async function leesBody(response) {
  const tekst = await response.text();
  if (!tekst) return null;
  try {
    return JSON.parse(tekst);
  } catch {
    return tekst;
  }
}

function foutBericht(status) {
  if (status === 401) return 'Je bent niet ingelogd. Log eerst in.';
  if (status === 403) return 'Je hebt hier geen rechten voor. Alleen Admin of Editor mag dit.';
  if (status === 404) return 'Niet gevonden. Mogelijk is dit item al verwijderd.';
  return `Er ging iets mis (status ${status}).`;
}

async function vraag(pad, opties = {}) {

  const method = opties.method?.toUpperCase();

  if (['POST', 'PUT', 'DELETE'].includes(method)) {
    const token = await getCsrfToken();

    opties.headers = {
      ...opties.headers,
      'X-CSRF-TOKEN': token,
    };
  }

  const response = await fetch(pad, {
    credentials: 'include',
    ...opties,
  });

  if (!response.ok) {
    const error = new Error(foutBericht(response.status));
    error.status = response.status;
    throw error;
  }

  return leesBody(response);
}

function metBody(method, data) {
  return {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  };
}

export function getAlleProjecten() {
  return vraag('/api/projecten');
}

export function getProjectById(id) {
  return vraag(`/api/projecten/${id}`);
}

export function maakProject(data) {
  return vraag('/api/projecten', metBody('POST', data));
}

export function wijzigProject(id, data) {
  return vraag(`/api/projecten/${id}`, metBody('PUT', data));
}

export function verwijderProject(id) {
  return vraag(`/api/projecten/${id}`, { method: 'DELETE' });
}