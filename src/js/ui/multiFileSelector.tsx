import React from 'react';

interface MultiFileSelectorProps {
    label: string;
    onFilesSelected: (files: FileList) => void;
    title?: string;
}

function MultiFileSelector(
    props: MultiFileSelectorProps
): React.ReactElement {
    return (
        <div title={props.title || ''}>
            <label id="fileSelectorLabel" htmlFor="fileSelector">
                {props.label}
            </label>
            <input
                type="file"
                id="fileSelector"
                name="fileSelector"
                multiple
                onChange={(event) => {
                    if (event.currentTarget.files) {
                        props.onFilesSelected(event.currentTarget.files);
                    }
                }}
                onClick={(event) => {
                    // Reset value so that if same files are selected next time, it fires the onChange and reloads them (since file contents may have changed)
                    event.currentTarget.value = '';
                }}
            />
        </div>
    );
}

export default MultiFileSelector;
