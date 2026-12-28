import React from 'react';
import { ImageShape, isImageShape } from '../../types';

interface ImageShapeSelectProps {
    defaultValue: ImageShape;
    onChange: (imageShape: ImageShape) => void;
}

function ImageShapeSelect(
    props: ImageShapeSelectProps
): React.ReactElement {
    return (
        <select
            value={props.defaultValue}
            onChange={(e) => {
                const value = e.currentTarget.value;
                if (isImageShape(value)) {
                    props.onChange(value);
                }
            }}
        >
            <option value="square">Square</option>
            <option value="portrait">Portrait (3:4)</option>
            <option value="portraitTall">Portrait, tall (9:16)</option>
            <option value="landscape">Landscape (4:3)</option>
            <option value="landscapeWide">Landscape, wide (16:9)</option>
        </select>
    );
}

export default ImageShapeSelect;
