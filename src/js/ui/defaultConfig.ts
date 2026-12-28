import { Config } from '../types';

const config: Config = {
    DEFAULT_OPTIONS: {
        gridSize: 100,
        imagesPerRow: 5,
        imageShape: 'square',
        cropImages: true,
        answerDisplay: 'none',
        watermarkText: '',
        watermarkVertical: false,
        darkMode: false,
        randomiseOrder: false,
        headerText: '',
    },
    DEFAULT_NUM_ROWS_PLACEHOLDER_IMAGES: 3,
    MIN_IMAGES_PER_ROW: 1,
    MAX_IMAGES_PER_ROW: 14,
};

export default config;
