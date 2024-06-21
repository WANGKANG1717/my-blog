// CanvasGrid.js
import React, { useEffect, useRef } from 'react';

const CanvasGrid = ({ color = '#ccc', stepX = 20, stepY = 20 }) => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const context = canvas.getContext('2d');

        const drawGrid = () => {
            context.clearRect(0, 0, canvas.width, canvas.height);
            context.save();
            context.strokeStyle = color;
            context.lineWidth = 0.5;

            for (let i = stepX + 0.5; i < canvas.width; i += stepX) {
                context.beginPath();
                context.moveTo(i, 0);
                context.lineTo(i, canvas.height);
                context.stroke();
            }

            for (let i = stepY + 0.5; i < canvas.height; i += stepY) {
                context.beginPath();
                context.moveTo(0, i);
                context.lineTo(canvas.width, i);
                context.stroke();
            }

            context.restore();
        };

        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            drawGrid();
        };

        window.addEventListener('resize', resizeCanvas);
        resizeCanvas();

        return () => {
            window.removeEventListener('resize', resizeCanvas);
        };
    }, [color, stepX, stepY]);

    return <canvas ref={canvasRef} style={{ position: 'fixed', top: 0, left: 0, zIndex: -1 }} />;
};

export default CanvasGrid;
