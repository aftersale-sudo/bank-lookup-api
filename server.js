const express = require("express");
const app = express();

app.use(express.json());

// Senarai Bank
const bankList = {
  "2": "CIMB Bank",
  "3": "Bank Islam",
  "4": "Public Bank",
  "5": "Hong Leong Bank",
  "6": "RHB Bank",
  "7": "Ambank",
  "8": "Bank Rakyat",
  "9": "Alliance Bank",
  "10": "Affin Bank",
  "11": "Bank Muamalat",
  "12": "Bank Simpanan Nasional",
  "13": "Standard Chartered",
  "14": "OCBC Bank",
  "15": "Agro Bank",
  "16": "UOB Bank",
  "17": "HSBC",
  "18": "Kuwait Finance House",
  "21": "Al Rajhi Bank",
  "22": "Citibank Berhad",
  "23": "Maybank",
  "24": "MBSB Bank"
};

// Route untuk lookup bank
app.post("/bank-lookup", (req, res) => {
  const { bank_id } = req.body;

  if (!bank_id) {
    return res.json({
      success: false,
      message: "bank_id is required"
    });
  }

  const bankName = bankList[String(bank_id)];

  if (!bankName) {
    return res.json({
      success: false,
      message: "Bank not found"
    });
  }

  return res.json({
    success: true,
    bank_name: bankName
  });
});

app.listen(3000, () => console.log("Bank Lookup API running on port 3000"));
