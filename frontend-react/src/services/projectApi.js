export async function getAlleProjecten(){
    const response = await fetch('/api/projecten');
    return response.json();
}

export async function getProjectById(id){
    const response = await fetch(`/api/projecten/${id}`);
    return response.json();
}