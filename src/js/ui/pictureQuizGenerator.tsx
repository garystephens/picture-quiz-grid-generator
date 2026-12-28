import React, { useState, useEffect } from 'react';
import domtoimage from 'dom-to-image-more';
import toast, { Toaster } from 'react-hot-toast';
import { confirmAlert } from 'react-confirm-alert';
import 'react-confirm-alert/src/react-confirm-alert.css';

import PictureQuizGrid from './pictureQuizGrid';
import PictureQuizOptions from './pictureQuizOptions';
import PictureQuizInstructions from './pictureQuizInstructions';
import PictureQuizOverview from './pictureQuizOverview';
import config from './defaultConfig';
import { shuffleArray } from '../utils/utils';
import {
    readFilelist,
    logLoadImagesToGoogleAnalytics,
} from '../utils/utils';
import PersistData from '../utils/persistData';
import CustomConfirm from './confirmClearGrid';
import {
    AnswerDisplay,
    FileDetails,
    ImageShape,
    isAnswerDisplay,
    isFileDetails,
    isImageShape,
} from '../types';

function PictureQuizGenerator(): React.ReactElement {
    const persistGridSize = new PersistData('gridSize');
    const persistAnswerDisplay = new PersistData('answerDisplay');
    const persistWatermarkText = new PersistData('watermarkText');
    const persistWatermarkVertical = new PersistData('watermarkVertical');
    const persistCropImages = new PersistData('cropImages');
    const persistImagesPerRow = new PersistData('imagesPerRow');
    const persistImageShape = new PersistData('imageShape');
    const persistDarkMode = new PersistData('darkMode');
    const persistRandomiseOrder = new PersistData('randomiseOrder');
    const persistFiles = new PersistData('files');
    const persistHeaderText = new PersistData('headerText');

    function getPersistedFiles(): FileDetails[] | undefined {
        const persistedFiles = persistFiles.get();
        if (persistedFiles === null) {
            return undefined;
        }
        try {
            const parsedData: unknown = JSON.parse(persistedFiles);
            if (
                Array.isArray(parsedData) &&
                parsedData.every(isFileDetails)
            ) {
                return parsedData;
            }
            persistFiles.clear();
        } catch {
            // Persisted list of files must be corrupted - so wipe it
            persistFiles.clear();
        }
        return undefined;
    }

    function makeDefaultFilesArray(imagesPerRow: number): FileDetails[] {
        return Array(
            imagesPerRow * config.DEFAULT_NUM_ROWS_PLACEHOLDER_IMAGES
        ).fill({
            filePath: 'images/answer goes here.png',
            fileName: 'answer goes here.png',
            isPlaceHolder: true,
        });
    }

    function weAreShowingPlaceholderImages(): boolean {
        return files[0]?.isPlaceHolder === true;
    }

    const [imagesPerRow, setImagesPerRow] = useState<number>(
        persistImagesPerRow.getNumber() || config.DEFAULT_OPTIONS.imagesPerRow
    );
    const [files, setFiles] = useState<FileDetails[]>(
        getPersistedFiles() || makeDefaultFilesArray(imagesPerRow)
    );
    const [gridSize, setGridSize] = useState<number>(
        persistGridSize.getNumber() || config.DEFAULT_OPTIONS.gridSize
    );
    const persistedImageShape = persistImageShape.get();
    const [imageShape, setImageShape] = useState<ImageShape>(
        isImageShape(persistedImageShape)
            ? persistedImageShape
            : config.DEFAULT_OPTIONS.imageShape
    );
    const persistedCropImages = persistCropImages.getBoolean();
    const [cropImages, setCropImages] = useState<boolean>(
        persistedCropImages !== null
            ? persistedCropImages
            : config.DEFAULT_OPTIONS.cropImages
    );
    const persistedAnswerDisplay = persistAnswerDisplay.get();
    const [answerDisplay, setAnswerDisplay] = useState<AnswerDisplay>(
        isAnswerDisplay(persistedAnswerDisplay)
            ? persistedAnswerDisplay
            : config.DEFAULT_OPTIONS.answerDisplay
    );
    const [watermarkText, setWatermarkText] = useState<string>(
        persistWatermarkText.get() || config.DEFAULT_OPTIONS.watermarkText
    );
    const persistedWatermarkVertical =
        persistWatermarkVertical.getBoolean();
    const [watermarkVertical, setWatermarkVertical] = useState<boolean>(
        persistedWatermarkVertical !== null
            ? persistedWatermarkVertical
            : config.DEFAULT_OPTIONS.watermarkVertical
    );
    const persistedDarkMode = persistDarkMode.getBoolean();
    const [darkMode, setDarkMode] = useState<boolean>(
        persistedDarkMode !== null
            ? persistedDarkMode
            : config.DEFAULT_OPTIONS.darkMode
    );
    const persistedRandomiseOrder = persistRandomiseOrder.getBoolean();
    const [randomiseOrder, setRandomiseOrder] = useState<boolean>(
        persistedRandomiseOrder !== null
            ? persistedRandomiseOrder
            : config.DEFAULT_OPTIONS.randomiseOrder
    );
    const [headerText, setHeaderText] = useState<string>(
        persistHeaderText.get() || config.DEFAULT_OPTIONS.headerText
    );

    async function readNewSetOfFiles(filelist: FileList): Promise<void> {
        const filesToRead = randomiseOrder
            ? shuffleArray(Array.from(filelist))
            : Array.from(filelist);
        const fileDetails = await readFilelist(filesToRead);
        const filesToAddTo = weAreShowingPlaceholderImages() ? [] : files;
        const newFileList = filesToAddTo.concat(fileDetails);
        setFiles(newFileList);
        persistFiles.set(JSON.stringify(newFileList));
    }

    function onFilesSelected(filelist: FileList): void {
        readNewSetOfFiles(filelist);
        logLoadImagesToGoogleAnalytics(filelist.length);
    }

    function doClearingOfGrid(): void {
        const defaultFileArray = makeDefaultFilesArray(imagesPerRow);
        setFiles(defaultFileArray);
        persistFiles.set(JSON.stringify(defaultFileArray));
    }

    function clearGrid(): void {
        confirmAlert({
            customUI: ({ onClose }) => (
                <CustomConfirm
                    onClose={onClose}
                    onConfirm={() => {
                        doClearingOfGrid();
                        onClose();
                    }}
                />
            ),
        });
    }

    function randomiseGridOrder(): void {
        const filesInNewOrder = shuffleArray(files);
        setFiles(filesInNewOrder);
        persistFiles.set(JSON.stringify(filesInNewOrder));
    }

    useEffect(() => {
        function updateDarkMode() {
            $('body').toggleClass('darkMode', darkMode);
        }

        updateDarkMode();
    }, [darkMode]);

    function onChangeGridSize(gridSize: number): void {
        setGridSize(gridSize);
        persistGridSize.set(gridSize);
    }

    function onChangeImagesPerRow(imagesPerRow: number): void {
        setImagesPerRow(imagesPerRow);
        persistImagesPerRow.set(imagesPerRow);
    }

    function onChangeImageShape(imageShape: ImageShape): void {
        setImageShape(imageShape);
        persistImageShape.set(imageShape);
    }

    function onChangeCropImages(cropImages: boolean): void {
        setCropImages(cropImages);
        persistCropImages.set(cropImages);
    }

    function onChangeAnswerDisplay(answerDisplay: AnswerDisplay): void {
        setAnswerDisplay(answerDisplay);
        persistAnswerDisplay.set(answerDisplay);
    }

    function onChangeWatermarkText(watermarkText: string): void {
        setWatermarkText(watermarkText);
        persistWatermarkText.set(watermarkText);
    }

    function onChangeWatermarkVertical(
        watermarkVertical: boolean
    ): void {
        setWatermarkVertical(watermarkVertical);
        persistWatermarkVertical.set(watermarkVertical);
    }

    function onChangeDarkMode(darkMode: boolean): void {
        setDarkMode(darkMode);
        persistDarkMode.set(darkMode);
    }

    function onChangeRandomiseOrder(randomiseOrder: boolean): void {
        setRandomiseOrder(randomiseOrder);
        persistRandomiseOrder.set(randomiseOrder);
    }

    function onChangeHeaderText(headerText: string): void {
        setHeaderText(headerText);
        persistHeaderText.set(headerText);
    }

    function excludeMarkedElements(node: Node): boolean {
        return !(
            node instanceof Element &&
            node.classList.contains('exclude-from-output-image')
        );
    }

    function saveGridImageToFile(): void {
        const grid = document.getElementById('gridAreaToSaveToDisk');
        if (!grid) {
            throw new Error("The grid area wasn't found.");
        }
        domtoimage
            .toPng(grid, {
                filter: excludeMarkedElements,
            })
            .then(function (dataUrl) {
                const downloadLink = document.createElement('a');
                downloadLink.href = dataUrl;
                switch (answerDisplay) {
                    case 'answer':
                        downloadLink.download = 'picture-quiz-with-answers.png';
                        break;
                    case 'blankSpace':
                        downloadLink.download =
                            'picture-quiz-with-spaces-for-answers.png';
                        break;
                    default:
                        downloadLink.download = 'picture-quiz.png';
                        break;
                }
                downloadLink.click();
                toast(
                    `✅ Image saved to file '${downloadLink.download}'.\n\nIt should be in your Downloads folder.`
                );
            })
            .catch(function (error) {
                console.error('oops, something went wrong!', error);
            });
    }

    async function copyGridImageToClipboard(): Promise<void> {
        try {
            const grid = document.getElementById('gridAreaToSaveToDisk');
            if (!grid) {
                throw new Error("The grid area wasn't found.");
            }
            const blob = await domtoimage.toBlob(
                grid,
                {
                    filter: excludeMarkedElements,
                }
            );
            const item = new ClipboardItem({ 'image/png': blob });
            await navigator.clipboard.write([item]);
            toast(
                '✅ Image copied to clipboard 📋.\n\nYou can now paste it into another app or website.'
            );
        } catch (err) {
            console.error('Failed to copy image: ', err);
        }
    }

    function deleteImage(index: number): void {
        const newFileList = [
            ...files.slice(0, index),
            ...files.slice(index + 1),
        ];
        setFiles(newFileList);
        persistFiles.set(JSON.stringify(newFileList));
    }

    return (
        <div>
            <div id="main">
                <PictureQuizOverview
                    enableClearGrid={!weAreShowingPlaceholderImages()}
                    enableShuffle={
                        !weAreShowingPlaceholderImages() && files.length > 1
                    }
                    onFilesSelected={onFilesSelected}
                    onSaveGridImageToFile={saveGridImageToFile}
                    onCopyGridImageToClipboard={copyGridImageToClipboard}
                    onClearGrid={clearGrid}
                    onRandomiseGridOrder={randomiseGridOrder}
                />
                <PictureQuizOptions
                    gridSize={gridSize}
                    imagesPerRow={imagesPerRow}
                    minImagesPerRow={config.MIN_IMAGES_PER_ROW}
                    maxImagesPerRow={config.MAX_IMAGES_PER_ROW}
                    imageShape={imageShape}
                    cropImages={cropImages}
                    answerDisplay={answerDisplay}
                    watermarkText={watermarkText}
                    watermarkVertical={watermarkVertical}
                    darkMode={darkMode}
                    randomiseOrder={randomiseOrder}
                    headerText={headerText}
                    onChangeGridSize={onChangeGridSize}
                    onChangeImagesPerRow={onChangeImagesPerRow}
                    onChangeImageShape={onChangeImageShape}
                    onChangeCropImages={onChangeCropImages}
                    onChangeAnswerDisplay={onChangeAnswerDisplay}
                    onChangeWatermarkText={onChangeWatermarkText}
                    onChangeWatermarkVertical={onChangeWatermarkVertical}
                    onChangeDarkMode={onChangeDarkMode}
                    onChangeRandomiseOrder={onChangeRandomiseOrder}
                    onChangeHeaderText={onChangeHeaderText}
                />
            </div>
            <PictureQuizInstructions />
            <div style={{ clear: 'both', height: '12px' }}></div>
            <div id="gridAreaToSaveToDisk">
                <PictureQuizGrid
                    files={files}
                    gridSize={gridSize}
                    imagesPerRow={imagesPerRow}
                    imageShape={imageShape}
                    cropImages={cropImages}
                    answerDisplay={answerDisplay}
                    watermarkText={watermarkText}
                    watermarkVertical={watermarkVertical}
                    darkMode={darkMode}
                    randomiseOrder={randomiseOrder}
                    headerText={headerText}
                    onDeleteImage={deleteImage}
                />
                <div id="pageUrl">
                    garystephens.github.io/picture-quiz-grid-generator
                </div>
            </div>
            <Toaster />
        </div>
    );
}

export default PictureQuizGenerator;
