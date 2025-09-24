export const blobToBase64 = (blob: Blob, callback: (base64String: string) => void): void => {
    const reader = new FileReader();
    reader.onload = function () {
        const base64String = (reader.result as string).split(',')[1];
        callback(base64String);
    };
    reader.readAsDataURL(blob);
}

export const base64ToBlob = (base64String: string, contentType: string = ''): Blob => {
    const byteCharacters = atob(base64String);
    const byteArrays: Uint8Array[] = [];

    for (let offset = 0; offset < byteCharacters.length; offset += 512) {
        const slice = byteCharacters.slice(offset, offset + 512);

        const byteNumbers = new Array(slice.length);
        for (let i = 0; i < slice.length; i++) {
            byteNumbers[i] = slice.charCodeAt(i);
        }

        const byteArray = new Uint8Array(byteNumbers);
        byteArrays.push(byteArray);
    }

    return new Blob(byteArrays, { type: contentType });
}