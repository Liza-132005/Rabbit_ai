import express from "express";
import multer from "multer";
import { parseCSV } from "../services/fileParser.js";
import { generateSummary } from "../services/aiService.js";
import { sendEmail } from "../services/emailService.js";

const router = express.Router();

const upload = multer({ dest: "uploads/" });

router.post("/", upload.single("file"), async (req, res) => {

  try {

    const email = req.body.email;

    const data = await parseCSV(req.file.path);

    const summary = await generateSummary(data);

    await sendEmail(email, summary);

    res.json({
      message: "Summary generated and emailed"
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }

});

export default router;