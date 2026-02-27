import express from 'express';
import dotenv from 'dotenv';
import db from './configuration/dbConnection.js';
import router from './routers/userRouter.js';
import Prouter from './routers/productRouter.js';
import Orouter from './routers/orderRouter.js';
import Grouter from './routers/getRouter.js';

dotenv.config();
const app = express();
const port = process.env.PORT || 9000;
app.use(express.json());

db.sync()
    .then(() => console.log("database connected successfully."))
    .catch((err) => console.log(err));

app.listen(port, () => console.log(`server running on ${port}`));
app.use('/api', router);
app.use('/api', Prouter);
app.use('/api', Orouter);
app.use('/api', Grouter);