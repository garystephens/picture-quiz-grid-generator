import React from 'react';

interface NumberSelectProps {
    defaultValue: number;
    onChange: (value: number) => void;
    min: number;
    max: number;
}

function NumberSelect(props: NumberSelectProps): React.ReactElement {
    const numberarray = [];
    for (let i = props.min; i <= props.max; i++) {
        numberarray.push(i);
    }

    return (
        <select
            value={props.defaultValue}
            onChange={(e) => props.onChange(Number(e.currentTarget.value))}
        >
            {numberarray.map((i) => (
                <option key={i} value={i}>
                    {i}
                </option>
            ))}
        </select>
    );
}

export default NumberSelect;
