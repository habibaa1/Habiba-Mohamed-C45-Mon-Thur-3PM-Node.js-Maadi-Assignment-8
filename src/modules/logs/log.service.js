import mongoose from "mongoose";
import { Log } from "../../DB/model/index.js";

export const createCappedLogs = () =>
    mongoose.connection.createCollection("logs", {
    capped: true,
    size: 1024 * 1024
    });

export const insertLog = (data) =>
    Log.create(data);
