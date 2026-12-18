// Read binary file content from MongoDB(data excluded by default)

import { getMimeType, sanitizeFilenameWithExtension } from "../data/assets.js";
import { fileRecordModel } from "../models/fileRecord.model.js";

export const readPrivateFile = async (fileRecord) => {
  if (!fileRecord) throw new Error("File record is required");

  if (fileRecord.data && Buffer.isBuffer(fileRecord.data)) {
    return fileRecord.data;
  }

  const doc = await fileRecordModel.findById(fileRecord._id).select("+data");
  if (!doc?.data) throw new Error("File content not found in the database.");

  return doc.data;
};

export const deletePrivateFile = async (fileRecord) => {
  if (!fileRecord?._id) return;
  await fileRecordModel.deleteOne({ _id: fileRecord._id });
};

// Store a file buffer in MongoDB
export const savePrivateFile = async ({
  userId,
  taskId = null,
  botId = null,
  originalName,
  buffer,
  mimeType,
  format,
}) => {
  if (!buffer || !Buffer.isBuffer(buffer)) {
    throw new Error("A valid file buffer is required.");
  }

  const { safeName, format: resolvedFormat } = sanitizeFilenameWithExtension(
    originalName,
    format || "txt",
  );

  return fileRecordModel.create({
    userId,
    taskId,
    botId,
    originalName: safeName,
    mimeType: mimeType || getMimeType(safeName),
    format: resolvedFormat,
    size: buffer.length,
    data: buffer,
  });
};
