const express = require('express');
const app = express();
const PORT = 3000;

// Ruta principal
app.get('/', (req, res) => {
    res.send(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
        <meta charset="UTF-8">
        <title>Sistema de Estudiantes</title>
        <style>
            body {
                margin: 0;
                font-family: Arial, sans-serif;
                background: linear-gradient(135deg, #1e1e2f, #3a3a5a);
                color: #fff;
                display: flex;
                justify-content: center;
                align-items: center;
                height: 100vh;
            }

            .card {
                background: rgba(255, 255, 255, 0.1);
                padding: 30px;
                border-radius: 15px;
                width: 350px;
                box-shadow: 0 10px 25px rgba(0,0,0,0.3);
                backdrop-filter: blur(10px);
                text-align: center;
                transition: transform 0.3s ease;
            }

            .card:hover {
                transform: scale(1.05);
            }

            h1 {
                font-size: 20px;
                margin-bottom: 20px;
                color: #00d4ff;
            }

            .info {
                text-align: left;
                margin-top: 15px;
            }

            .info p {
                margin: 8px 0;
                padding: 10px;
                background: rgba(255,255,255,0.1);
                border-radius: 8px;
            }

            .estado {
                color: #00ff9d;
                font-weight: bold;
            }
        </style>
    </head>
    <body>

        <div class="card">
            <h1> Sistema de Registro de Estudiantes</h1>

            <div class="info">
                <p><strong> Nombre:</strong> Juan Pérez</p>
                <p><strong> Curso:</strong> Programación Web</p>
                <p><strong> Estado:</strong> <span class="estado">Activo</span></p>
            </div>
        </div>

    </body>
    </html>
    `);
});
// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});