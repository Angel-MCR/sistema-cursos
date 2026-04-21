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
        <title>Sistema de Cursos</title>
        <style>
            body {
                margin: 0;
                font-family: Arial, sans-serif;
                background: linear-gradient(135deg, #141e30, #243b55);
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
                margin-bottom: 10px;
                color: #00c6ff;
            }

            .sub {
                font-size: 12px;
                color: #ccc;
                margin-bottom: 20px;
            }

            .info {
                text-align: left;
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
            <h1> Sistema de Registro de Cursos</h1>
            <p class="sub">Funcionando correctamente</p>

            <div class="info">
                <p><strong> Curso:</strong> Programación Web</p>
                <p><strong> Duración:</strong> 3 meses</p>
                <p><strong> Instructor:</strong> Carlos Gómez</p>
                <p><strong> Estado:</strong> <span class="estado">Activo</span></p>
            </div>
        </div>

    </body>
    </html>
    `);
});

// Iniciar servidor
app.listen(PORT, () => {
    console.log("Servidor corriendo en http://localhost:" + PORT);
});