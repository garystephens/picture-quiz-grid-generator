export type AnswerDisplay = 'none' | 'blankSpace' | 'answer';

export type ImageShape =
    | 'square'
    | 'portrait'
    | 'portraitTall'
    | 'landscape'
    | 'landscapeWide';

export interface FileDetails {
    fileName: string;
    filePath: string;
    isPlaceHolder?: boolean;
}

export interface Config {
    DEFAULT_OPTIONS: {
        gridSize: number;
        imagesPerRow: number;
        imageShape: ImageShape;
        cropImages: boolean;
        answerDisplay: AnswerDisplay;
        watermarkText: string;
        watermarkVertical: boolean;
        darkMode: boolean;
        randomiseOrder: boolean;
        headerText: string;
    };
    DEFAULT_NUM_ROWS_PLACEHOLDER_IMAGES: number;
    MIN_IMAGES_PER_ROW: number;
    MAX_IMAGES_PER_ROW: number;
}

export function isAnswerDisplay(value: unknown): value is AnswerDisplay {
    return (
        value === 'none' || value === 'blankSpace' || value === 'answer'
    );
}

export function isImageShape(value: unknown): value is ImageShape {
    return (
        value === 'square' ||
        value === 'portrait' ||
        value === 'portraitTall' ||
        value === 'landscape' ||
        value === 'landscapeWide'
    );
}

export function isFileDetails(value: unknown): value is FileDetails {
    if (typeof value !== 'object' || value === null) {
        return false;
    }

    const details = value as Record<string, unknown>;
    return (
        typeof details.fileName === 'string' &&
        typeof details.filePath === 'string' &&
        (details.isPlaceHolder === undefined ||
            typeof details.isPlaceHolder === 'boolean')
    );
}
