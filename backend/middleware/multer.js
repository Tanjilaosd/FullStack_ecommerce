import multer from 'multer'
import fs from 'fs'
import path from 'path'
import os from 'os'

const uploadDir = path.join(os.tmpdir(), 'ecommerce-uploads')
fs.mkdirSync(uploadDir, { recursive: true })

const storage = multer.diskStorage({
  destination: function (req, file, callback) {
    callback(null, uploadDir)
  },
  filename: function (req, file, callback) {
    const uniqueName = `${Date.now()}-${Math.round(Math.random() * 1e9)}${path.extname(file.originalname)}`
    callback(null, uniqueName)
  }
});

const upload = multer({ storage });
export default upload;
