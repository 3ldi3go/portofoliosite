import { getCsrfToken } from './AuthApi';

async function leesBody(response){
    const tekst = await response.text();
    if (!tekst) return null;
    try{
        return JSON.parse(tekst);
    }
    catch{
        return tekst;
    }
}

function foutBericht(status){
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

function metBody(method, data){
    return {
        method,
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
    };
}

export async function getAllePosts() {
    return vraag('/api/posts');
}

export async function getPostById(id) {
    return vraag(`/api/posts/${id}`);
}

export function maakPost(data) {
    return vraag('/api/posts', metBody('POST', data));
}

export function wijzigPost(id, data) {
    return vraag(`/api/posts/${id}`, metBody('PUT', data));
}

export function verwijderPost(id) {
    return vraag(`/api/posts/${id}`, { method: 'DELETE' });
}