import { FileDetails } from '../types';

function removeExtensionFromFileName(fileName: string): string {
    return fileName.substr(0, fileName.lastIndexOf('.')) || fileName;
}

function convertFileNameToAnswer(fileName: string): string {
    return removeExtensionFromFileName(fileName).replace(/_/g, ' ');
}

let addClassTemporarilyTimeout: ReturnType<typeof setTimeout> | undefined;

function addClassToElementTemporarily(
    selector: string,
    className: string,
    delay: number
): void {
    $(selector).addClass(className);
    if (addClassTemporarilyTimeout) {
        clearTimeout(addClassTemporarilyTimeout);
    }
    addClassTemporarilyTimeout = setTimeout(function () {
        $(selector).removeClass(className);
    }, delay);
}

function logLoadImagesToGoogleAnalytics(numberOfImages: number): void {
    gtag('event', 'loadImages', {
        event_category: 'loadImages',
        event_label: numberOfImages,
        value: Number(numberOfImages),
    });
}

function readAsDataURLPromise(file: File): Promise<FileDetails> {
    return new Promise((resolve, reject) => {
        const fr = new FileReader();
        fr.onerror = reject;
        fr.onload = function (e) {
            if (typeof e.target?.result !== 'string') {
                reject(new Error('Unable to read the selected image.'));
                return;
            }
            resolve({
                fileName: file.name,
                filePath: e.target.result,
            });
        };
        fr.readAsDataURL(file);
    });
}

async function readFilelist(
    filelist: Iterable<File>
): Promise<FileDetails[]> {
    const fileDetailsArray: FileDetails[] = [];
    for await (const file of filelist) {
        fileDetailsArray.push(await readAsDataURLPromise(file));
    }
    return fileDetailsArray;
}

function shuffleArray<T>(array: readonly T[]): T[] {
    const shuffled = array.slice(); // Copy to keep original unchanged
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

export {
    removeExtensionFromFileName,
    convertFileNameToAnswer,
    addClassToElementTemporarily,
    logLoadImagesToGoogleAnalytics,
    readFilelist,
    shuffleArray,
};
