import React, { useRef } from 'react';
import Draggable from 'react-draggable';
import { useTemporarilyHighlightChange } from '../utils/reactUtils';

interface DraggableWatermarkProps {
    watermarkText: string;
    watermarkVertical: boolean;
}

function DraggableWatermark(
    props: DraggableWatermarkProps
): React.ReactElement {
    useTemporarilyHighlightChange(
        '#watermarkText',
        'highlight',
        500,
        props.watermarkText
    );
    const nodeRef = useRef<HTMLDivElement>(null);

    return (
        <Draggable nodeRef={nodeRef}>
            <div id="watermark" ref={nodeRef}>
                <div
                    id="watermarkText"
                    className={props.watermarkVertical ? 'rotate90' : ''}
                    style={{
                        display: props.watermarkText === '' ? 'none' : '',
                    }}
                >
                    {props.watermarkText}
                </div>
            </div>
        </Draggable>
    );
}

export default DraggableWatermark;
