import React from 'react';

interface ConfirmClearGridProps {
    onClose: () => void;
    onConfirm: () => void;
}

const ConfirmClearGrid = ({
    onClose,
    onConfirm,
}: ConfirmClearGridProps): React.ReactElement => (
    <div style={{ backgroundColor: 'white', padding: '20px' }}>
        <p> ⚠️ Are you sure you want to remove all images from the grid?</p>
        <button style={{ backgroundColor: 'red' }} onClick={onConfirm}>
            💣 Remove all images from grid
        </button>
        &nbsp;&nbsp;
        <button onClick={onClose}>🔙 No, go back!</button>
    </div>
);

export default ConfirmClearGrid;
