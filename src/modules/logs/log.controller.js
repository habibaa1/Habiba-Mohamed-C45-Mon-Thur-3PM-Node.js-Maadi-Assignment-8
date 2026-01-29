import * as service from "./log.service.js";

export const createLogsCollection = async (req, res) => {
    await service.createCappedLogs();
    res.json({ message: "Logs collection created" });
};

export const insertLog = async (req, res) => {
    const log = await service.insertLog(req.body);
    res.json(log);
};
