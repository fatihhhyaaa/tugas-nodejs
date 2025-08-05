const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");

const app = express();
const port = 8000;

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Celsius
app.get("/convert/celcius/:value", (req, res) => {
  const c = parseFloat(req.params.value);
  const r = (4 / 5) * c;
  const f = (9 / 5) * c + 32;
  const k = c + 273;

  res.json({
    celcius: req.params.value,
    result: { reamur: r, fahrenheit: f, kelvin: k }
  });
});

// Reamur
app.get("/convert/reamur/:value", (req, res) => {
  const r = parseFloat(req.params.value);
  const c = (5 / 4) * r;
  const f = (9 / 4) * r + 32;
  const k = c + 273;

  res.json({
    reamur: req.params.value,
    result: { celcius: c, fahrenheit: f, kelvin: k }
  });
});

// Kelvin
app.get("/convert/kelvin/:value", (req, res) => {
  const k = parseFloat(req.params.value);
  const c = k - 273;
  const f = (9 / 5) * c + 32;
  const r = (4 / 5) * c;

  res.json({
    kelvin: req.params.value,
    result: {
      celcius: c,
      fahrenheit: parseFloat(f.toFixed(2)),
      reamur: parseFloat(r.toFixed(2))
    }
  });
});

// Fahrenheit
app.get("/convert/fahrenheit/:value", (req, res) => {
  const f = parseFloat(req.params.value);
  const c = (5 / 9) * (f - 32);
  const r = (4 / 9) * (f - 32);
  const k = c + 273;

  res.json({
    fahrenheit: req.params.value,
    result: {
      celcius: c,
      reamur: r,
      kelvin: k
    }
  });
});


// Decimal
app.get("/convert/decimal/:value", (req, res) => {
  const dec = parseInt(req.params.value);
  res.json({
    decimal: dec.toString(),
    result: {
      binary: dec.toString(2),
      octal: dec.toString(8),
      hexadecimal: dec.toString(16)
    }
  });
});

// Binary
app.get("/convert/binary/:value", (req, res) => {
  const bin = req.params.value;
  const dec = parseInt(bin, 2);
  res.json({
    binary: bin,
    result: {
      decimal: dec,
      octal: dec.toString(8),
      hexadecimal: dec.toString(16)
    }
  });
});

// Octal
app.get("/convert/octal/:value", (req, res) => {
  const oct = req.params.value;
  const dec = parseInt(oct, 8);
  res.json({
    octal: oct,
    result: {
      decimal: dec,
      binary: dec.toString(2),
      hexadecimal: dec.toString(16)
    }
  });
});

// Hexadecimal
app.get("/convert/hexadecimal/:value", (req, res) => {
  const hex = req.params.value;
  const dec = parseInt(hex, 16);
  res.json({
    hexadecimal: hex,
    result: {
      decimal: dec,
      binary: dec.toString(2),
      octal: dec.toString(8)
    }
  });
});

/* ========================
   HITUNG BMI
======================== */

app.post("/bmi", (req, res) => {
  const berat = (req.body.berat);
  const tinggi = (req.body.tinggi);
  const bmi = berat / (tinggi * tinggi);

  let status = "";
  if (bmi < 18.5) {
    status = "Kekurangan berat badan";
  } else if (bmi >= 18.5 && bmi <= 24.9) {
    status = "Normal (ideal)";
  } else if (bmi >= 25 && bmi <= 29.9) {
    status = "Kelebihan berat badan";
  } else {
    status = "Kegemukan (Obesitas)";
  }

  res.json({
    tinggi,
    berat,
    bmi: parseFloat(bmi.toFixed(1)),
    status
  });
});

app.listen(port, () => {
  console.log(`Server run on port ${port}`);
});
