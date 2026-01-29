import {NODE_ENV, port} from '../config/config.service.js';
import { authenticateDB } from './DB/connection.db.js';
import express from 'express';
import booksRoutes from "./modules/books/index.js";
import logsRoutes from "./modules/logs/index.js";
import authorsRoutes from "./modules/authors/index.js";

async function bootstrapApp(){
    const app = express();
    app.use(express.json());
    app.use(booksRoutes);
    app.use(logsRoutes);
    app.use(authorsRoutes);

    //database authentication
    await authenticateDB();

    app.use('{/*dummy}', (req,res)=>{
        return res.status(404).json({message:`invalid app routing`});
    })
    app.listen(port, ()=>{
        console.log(`App is running in ${NODE_ENV} mode on port ${port}`);
    });
}
export default bootstrapApp;