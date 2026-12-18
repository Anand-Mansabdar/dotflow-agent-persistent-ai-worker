import { buildContentDisposition } from "../data/assets.js";
import { fileRecordModel } from "../models/fileRecord.model.js";
import {
  deletePrivateFile,
  readPrivateFile,
} from "../services/storage.service.js";

// List all files and reports for user
export const listFiles = async (req, res) => {
  const filter = { userId: req.user._id };
  if (req.query?.format && req.query.format !== "all")
    filter.format = String(req.query.format).toLowerCase();

  const files = await fileRecordModel
    .find(filter)
    .select("-data")
    .sort({ createdAt: -1 })
    .limit(200)
    .populate("taskId", "title")
    .populate("botId", "name")
    .lean();

  return res.status(200).json({ files });
};

export const downloadFile = async (req, res) => {
  const fileRecord = await fileRecordModel.findOne({
    _id: req.params.id,
    userId: req.user._id,
  });

  if (!fileRecord) {
    return res.status(404).json({
      error: "File not found.",
    });
  }

  const buffer = await readPrivateFile(fileRecord);
  const inline = req.query?.inline === "1";
  const downloadName =
    fileRecord.originalName || `file.${fileRecord.format || "text"}`;

  res
    .set({
      "Content-Type": fileRecord.mimeType || "application/octet-stream",
      "Content-Length": buffer.length,
      "Content-Disposition": buildContentDisposition(downloadName, inline),
      "X-Content-Type-Options": "nosniff",
    })
    .send(buffer);
};

export const deleteFile = async (req, res) => {
  const fileRecord = await fileRecordModel.findOne({
    _id: req.params.id,
    userId: req.user._id,
  });

  if (!fileRecord)
    return res.status(404).json({
      error: "File not found",
    });

  await deletePrivateFile(fileRecord);

  return res.status(200).json({
    ok: true,
  });
};
