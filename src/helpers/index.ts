export * from './getEnv';
export * from './form/InputHelper';
export * from './files';

/**
 * Convierte un título con espacios a un nombre de archivo usando guiones bajos
 * @param title - El título a convertir
 * @returns El nombre de archivo con guiones bajos
 */
export const convertTitleToFileName = (title: string): string => {
    return title
        .toLowerCase()
        .trim()
        .replace(/\s+/g, '_') // Reemplaza espacios múltiples con un solo guión bajo
        .replace(/[áéíóúüñ]/g, (match) => {
            const accents: { [key: string]: string } = {
                'á': 'a', 'é': 'e', 'í': 'i', 'ó': 'o', 'ú': 'u', 'ü': 'u', 'ñ': 'n'
            };
            return accents[match] || match;
        })
        .replace(/[^a-z0-9_]/g, '') // Remueve caracteres especiales excepto guiones bajos
        .replace(/_+/g, '_') // Reemplaza múltiples guiones bajos consecutivos con uno solo
        .replace(/^_|_$/g, ''); // Remueve guiones bajos al inicio y final
};