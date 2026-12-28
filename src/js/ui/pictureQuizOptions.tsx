import React from 'react';
import GridSizeSlider from './optionControls/gridSizeSlider';
import ImageShapeSelect from './optionControls/imageShapeSelect';
import NumberSelect from './optionControls/numberSelect';
import {
    AnswerDisplay,
    ImageShape,
    isAnswerDisplay,
} from '../types';

interface PictureQuizOptionsProps {
    gridSize: number;
    imagesPerRow: number;
    minImagesPerRow: number;
    maxImagesPerRow: number;
    imageShape: ImageShape;
    cropImages: boolean;
    answerDisplay: AnswerDisplay;
    watermarkText: string;
    watermarkVertical: boolean;
    darkMode: boolean;
    randomiseOrder: boolean;
    headerText: string;
    onChangeGridSize: (value: number) => void;
    onChangeImagesPerRow: (value: number) => void;
    onChangeImageShape: (value: ImageShape) => void;
    onChangeCropImages: (value: boolean) => void;
    onChangeAnswerDisplay: (value: AnswerDisplay) => void;
    onChangeWatermarkText: (value: string) => void;
    onChangeWatermarkVertical: (value: boolean) => void;
    onChangeDarkMode: (value: boolean) => void;
    onChangeRandomiseOrder: (value: boolean) => void;
    onChangeHeaderText: (value: string) => void;
}

function PictureQuizOptions(
    props: PictureQuizOptionsProps
): React.ReactElement {
    return (
        <div id="options">
            <span></span>
            <span style={{ fontWeight: 'bold' }}>OPTIONS</span>
            <label>Grid size:</label>
            <GridSizeSlider
                defaultValue={props.gridSize}
                onChange={props.onChangeGridSize}
            />
            <label>Images per row:</label>
            <NumberSelect
                min={props.minImagesPerRow}
                max={props.maxImagesPerRow}
                defaultValue={props.imagesPerRow}
                onChange={props.onChangeImagesPerRow}
            />
            <label>Grid cell shape:</label>
            <ImageShapeSelect
                defaultValue={props.imageShape}
                onChange={props.onChangeImageShape}
            />
            <label>Crop images to fit:</label>
            <span>
                <input
                    type="checkbox"
                    defaultChecked={props.cropImages}
                    style={{ marginRight: '10px' }}
                    onChange={(e) =>
                        props.onChangeCropImages(e.currentTarget.checked)
                    }
                />
                <span className="tip" style={{ display: 'none' }}>
                    (You can also click a specific image to crop/uncrop it)
                </span>
            </span>
            <label>Show:</label>
            <span>
                <select
                    value={props.answerDisplay}
                    onChange={(e) => {
                        const value = e.currentTarget.value;
                        if (isAnswerDisplay(value)) {
                            props.onChangeAnswerDisplay(value);
                        }
                    }}
                >
                    <option value="none">No answer spaces or answers</option>
                    <option value="blankSpace">
                        Blank space for writing answers
                    </option>
                    <option value="answer">Answers</option>
                </select>
                <br />
                <span className="tip">
                    Answers are file names without their extensions.{' '}
                    <i>Elvis Presley.jpg</i> would be displayed as{' '}
                    <i>Elvis Presley</i>
                </span>
            </span>
            <label>Add images to grid in random order:</label>
            <span>
                <input
                    type="checkbox"
                    defaultChecked={props.randomiseOrder}
                    onChange={(e) =>
                        props.onChangeRandomiseOrder(e.currentTarget.checked)
                    }
                />
            </span>
            <label>Watermark text:</label>
            <span>
                <input
                    type="text"
                    value={props.watermarkText}
                    onChange={(e) =>
                        props.onChangeWatermarkText(e.currentTarget.value)
                    }
                />
                <br />
                <span className="tip">
                    Watermark can be dragged to your preferred location.
                </span>
            </span>
            <label>Vertical watermark:</label>
            <span>
                <input
                    type="checkbox"
                    defaultChecked={props.watermarkVertical}
                    onChange={(e) =>
                        props.onChangeWatermarkVertical(e.currentTarget.checked)
                    }
                />
            </span>
            <label>Dark mode:</label>
            <span>
                <input
                    type="checkbox"
                    defaultChecked={props.darkMode}
                    onChange={(e) =>
                        props.onChangeDarkMode(e.currentTarget.checked)
                    }
                />
            </span>
            <label>Header text:</label>
            <span>
                <input
                    type="text"
                    value={props.headerText}
                    style={{ width: '90%' }}
                    onChange={(e) =>
                        props.onChangeHeaderText(e.currentTarget.value)
                    }
                />
            </span>
        </div>
    );
}

export default PictureQuizOptions;
