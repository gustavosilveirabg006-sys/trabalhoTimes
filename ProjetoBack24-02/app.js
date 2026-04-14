const express = require("express");
const path = require("path");
const fs = require("fs");
const app = express();
const cors = require("cors");
const connectDB = require("./config/db");
const timeRoutes = require("./routes/timeRoutes");
const jogadorRoutes = require("./routes/jogadorRoutes");
const jogoRoutes = require("./routes/jogoRoutes");
const swaggerUI = require("swagger-ui-express");
const swaggerDocument = require("./swagger/swagger.json");
require('dotenv').config();

const uploadsPath = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadsPath)) {
    fs.mkdirSync(uploadsPath, { recursive: true });
}

connectDB();
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(uploadsPath));

app.use('/api-docs', swaggerUI.serve, swaggerUI.setup(swaggerDocument));
app.use(timeRoutes);
app.use(jogadorRoutes);
app.use(jogoRoutes);

const PORT = process.env.PORT;
app.listen(PORT, () => {
    console.log(`Servidor rodando: http://localhost:${PORT}/api-docs`)
})