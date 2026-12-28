import React, { useState, useEffect } from 'react';
import { usePrevious } from '../utils/reactUtils';
import { convertFileNameToAnswer } from '../utils/utils';
import { AnswerDisplay } from '../types';

interface PictureQuizGridCellProps {
    index: number;
    filePath: string;
    fileName: string;
    widthPercentage: number;
    cropImages: boolean;
    answerDisplay: AnswerDisplay;
    reduceFontSize: boolean;
    allowDelete: boolean;
    onDeleteImage: () => void;
}

function PictureQuizGridCell(
    props: PictureQuizGridCellProps
): React.ReactElement {
    const [cropThisImage, setCropThisImage] = useState(props.cropImages);
    const [isGeneralCropSettingOverridden, setIsGeneralCropSettingOverridden] =
        useState(false);

    const prevCropThisImageValue = usePrevious(cropThisImage);

    useEffect(() => {
        function generalCropSettingHasBeenChanged() {
            return props.cropImages !== prevCropThisImageValue;
        }

        if (generalCropSettingHasBeenChanged()) {
            setIsGeneralCropSettingOverridden(false);
        }
        if (!isGeneralCropSettingOverridden) {
            setCropThisImage(props.cropImages);
        }
    }, [
        props.cropImages,
        prevCropThisImageValue,
        isGeneralCropSettingOverridden,
    ]);

    function toggleImageCropping(): void {
        //setIsGeneralCropSettingOverridden(true);
        //setCropThisImage(!cropThisImage);
    }

    function onMouseOverDeleteImageButton(
        e: React.MouseEvent<HTMLSpanElement>
    ): void {
        e.currentTarget.style.opacity = '1.0';
    }

    function onMouseOutDeleteImageButton(
        e: React.MouseEvent<HTMLSpanElement>
    ): void {
        e.currentTarget.style.opacity = '0.5';
    }

    return (
        <div style={{ width: props.widthPercentage + '%' }}>
            <span
                className={
                    'imageNumber ' + (props.reduceFontSize ? 'small' : '')
                }
            >
                {props.index}
            </span>
            {props.answerDisplay === 'answer' && (
                <span className="answer">
                    {convertFileNameToAnswer(props.fileName)}
                </span>
            )}
            {props.answerDisplay === 'blankSpace' && (
                <span className="spaceForAnswer"></span>
            )}
            {props.allowDelete && (
                <span
                    className="deleteImage exclude-from-output-image"
                    title="Remove this image"
                    onMouseOver={onMouseOverDeleteImageButton}
                    onMouseOut={onMouseOutDeleteImageButton}
                    onClick={props.onDeleteImage}
                >
                    Remove
                </span>
            )}
            <img
                className={cropThisImage ? 'cropImage' : ''}
                src={props.filePath}
                onClick={toggleImageCropping}
            ></img>
        </div>
    );
}

export default PictureQuizGridCell;
