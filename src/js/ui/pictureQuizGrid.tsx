import React from 'react';
import PictureQuizGridCell from './pictureQuizGridCell';
import DraggableWatermark from './draggableWatermark';
import { AnswerDisplay, FileDetails, ImageShape } from '../types';

interface PictureQuizGridProps {
    files: FileDetails[];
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
    onDeleteImage: (index: number) => void;
}

function PictureQuizGrid(props: PictureQuizGridProps): React.ReactElement {
    return (
        <div id="pictureQuizGrid">
            {props.headerText && (
                <div
                    id="header"
                    style={{
                        width: props.gridSize + '%',
                        fontSize: 30 * (props.gridSize / 100) + 'px',
                        lineHeight: 30 * (props.gridSize / 100) + 'px',
                    }}
                >
                    {props.headerText}
                </div>
            )}
            <DraggableWatermark
                watermarkText={props.watermarkText}
                watermarkVertical={props.watermarkVertical}
            />
            <div
                id="grid"
                style={{ width: props.gridSize + '%' }}
                className={props.imageShape}
            >
                {props.files.map((file, index) => (
                    <PictureQuizGridCell
                        key={index + 1}
                        fileName={file.fileName}
                        filePath={file.filePath}
                        index={index + 1}
                        widthPercentage={100 / props.imagesPerRow}
                        cropImages={props.cropImages}
                        answerDisplay={props.answerDisplay}
                        reduceFontSize={props.imagesPerRow > 6}
                        allowDelete={file.isPlaceHolder !== true}
                        onDeleteImage={() => props.onDeleteImage(index)}
                    ></PictureQuizGridCell>
                ))}
            </div>
        </div>
    );
}

export default PictureQuizGrid;
