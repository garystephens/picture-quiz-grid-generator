import React from 'react';
import Slider from 'rc-slider';
import 'rc-slider/assets/index.css';

interface GridSizeSliderProps {
    defaultValue: number;
    onChange: (gridSize: number) => void;
}

function GridSizeSlider(props: GridSizeSliderProps): React.ReactElement {
    return (
        <div className="slider">
            <Slider
                defaultValue={props.defaultValue}
                onChange={(gridSize) => {
                    if (typeof gridSize === 'number') {
                        props.onChange(gridSize);
                    }
                }}
                trackStyle={{ backgroundColor: '#09968f' }}
                handleStyle={{ borderColor: '#09968f' }}
                min={40}
                max={100}
            />
        </div>
    );
}

export default GridSizeSlider;
