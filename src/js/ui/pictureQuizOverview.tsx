import React from 'react';
import MultiFileSelector from './multiFileSelector';

interface PictureQuizOverviewProps {
    enableClearGrid: boolean;
    enableShuffle: boolean;
    onFilesSelected: (files: FileList) => void;
    onSaveGridImageToFile: () => void;
    onCopyGridImageToClipboard: () => void;
    onClearGrid: () => void;
    onRandomiseGridOrder: () => void;
}

function PictureQuizOverview(
    props: PictureQuizOverviewProps
): React.ReactElement {
    return (
        <div id="overview">
            <div id="sampleImage">
                <img src="images/samplequiz.jpg" />
            </div>
            <div id="intro">
                <p style={{ marginTop: 0 }}>
                    Easily create a picture quiz, displayed in a numbered grid.
                </p>
                <p>
                    Just select the images to display in the grid, and then save
                    to a file or print it out.
                </p>
                <br />
                <MultiFileSelector
                    label="➕ ADD IMAGE(S) TO GRID..."
                    onFilesSelected={props.onFilesSelected}
                    title="Select one or more image files to add to the grid"
                />
                <br />
                <button
                    onClick={props.onSaveGridImageToFile}
                    title="Save the image of the grid to a file on your device"
                >
                    📁 SAVE GRID TO FILE
                </button>{' '}
                <div style={{ display: 'inline-block' }}>
                    &nbsp;&nbsp;or&nbsp;&nbsp;
                </div>
                <button
                    onClick={props.onCopyGridImageToClipboard}
                    title="Copy the image of the grid to the clipboard so you can paste it into another app or website"
                >
                    📋 COPY GRID TO CLIPBOARD
                </button>
                <br />
                <br />
                <button
                    className="btnSecondary"
                    disabled={!props.enableClearGrid}
                    onClick={props.onClearGrid}
                    title="Remove all images from the grid"
                >
                    ✖️ CLEAR GRID
                </button>
                &nbsp;
                <button
                    className="btnSecondary"
                    disabled={!props.enableShuffle}
                    onClick={props.onRandomiseGridOrder}
                    title="Randomise the order of images in the grid"
                >
                    🔀 SHUFFLE IMAGES
                </button>
                <br />
            </div>
            <div style={{ clear: 'both' }}></div>
        </div>
    );
}

export default PictureQuizOverview;
