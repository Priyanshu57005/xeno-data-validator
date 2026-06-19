const path = require("path");

const parseCSV = require("../services/csvParser");
const validatePhone = require("../services/phoneValidator");
const validateDate = require("../services/dateValidator");
const validatePayment = require("../services/paymentValidator");
const generateCSV = require("../services/reportGenerator");
const splitCSV = require("../services/csvSplitter");

const validateCSV = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                error: "No file uploaded",
            });
        }

        const rows = await parseCSV(req.file.path);

        console.log(rows[0]);

        const validRows = [];
        const invalidRows = [];

        rows.forEach((row) => {
            const errors = [];

            if (!validatePhone(row.country, row.phone)) {
                errors.push("Invalid Phone");
            }

            if (!validateDate(row.transaction_date)) {
                errors.push("Invalid Date");
            }

            if (!validatePayment(row.payment_mode)) {
                errors.push("Invalid Payment Mode");
            }

            if (errors.length > 0) {
                invalidRows.push({
                    ...row,
                    errors: errors.join(", "),
                });
            } else {
                validRows.push(row);
            }
        });

        // Generate cleaned CSV
        generateCSV(
            validRows,
            "./output/cleaned.csv"
        );

        // Split cleaned CSV into chunks of 1000 rows
        splitCSV(validRows, 1000);

        // Generate error CSV
        generateCSV(
            invalidRows,
            "./output/errors.csv"
        );

        res.json({
            totalRows: rows.length,
            validRows: validRows.length,
            invalidRows: invalidRows.length,
            cleanedFile: "cleaned.csv",
            errorFile: "errors.csv",
        });

    } catch (error) {
        console.error(error);

        res.status(500).json({
            error: error.message,
        });
    }
};

const downloadCleanedFile = (req, res) => {
    const filePath = path.join(
        __dirname,
        "../output/cleaned.csv"
    );

    res.download(filePath);
};

const downloadErrorFile = (req, res) => {
    const filePath = path.join(
        __dirname,
        "../output/errors.csv"
    );

    res.download(filePath);
};

module.exports = {
    validateCSV,
    downloadCleanedFile,
    downloadErrorFile,
};