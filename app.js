import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import databaseConnection from './config/db.js';
import errorHandler from './middleware/errorHandler.middleware.js';
import nibssRoutes from './routes/nibss.routes.js'
import authRoute from './routes/auth.route.js';
import swaggerUi from 'swagger-ui-express';
import swaggerDocument from './config/swagger.js';
dotenv.config();
const port = process.env.PORT ?? 3000;
const app = express();
app.use(cors());
app.use(express.json());

databaseConnection()

app.get("/", (req, res) => {
    res.redirect("/api-docs")
})

app.use("/api/nibss", nibssRoutes);
app.use("/api", authRoute);
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
app.get('/api-docs.json', (req, res) => res.json(swaggerDocument));
app.use(errorHandler);


app.listen(port, () => console.log(`Server is running on port ${port}`))