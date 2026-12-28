import React from 'react';
import { createRoot } from 'react-dom/client';

import 'normalize.css';

import PictureQuizGenerator from './ui/pictureQuizGenerator';
import '../styles/styles.scss';

function injectPictureQuizGenerator(): void {
    const container = document.getElementById('content');
    if (!container) {
        throw new Error("The app container wasn't found.");
    }
    const root = createRoot(container);
    root.render(React.createElement(PictureQuizGenerator, {}));
}

function showBody(): void {
    $('body').show();
}

showBody();
injectPictureQuizGenerator();
