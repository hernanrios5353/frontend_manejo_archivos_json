// URL base de la API
const API_URL = import.meta.env.VITE_API_URL;

// Función para realizar peticiones HTTP al backend
export async function api(endpoint: string, options: RequestInit = {}) {

    // Realizar petición HTTP
    const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...options.headers
        }
    });

    // Verificar si la petición fue exitosa
    if (!response.ok) {
        throw new Error('Error en la petición');
    }

    // Convertir la respuesta JSON en un objeto JavaScript
    return response.json();
}