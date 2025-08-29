import {
  Box,
  Button,
  Container,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import React, { useState } from "react";

function BillCalculator() {
  const currentMonth = new Date().toLocaleString("default", { month: "long" });

  const [month, setMonth] = useState(currentMonth);
  const [ebBill, setEbBill] = useState("");
  const [waterBill, setWaterBill] = useState("");
  const [propertyBill, setPropertyBill] = useState("");
  const [miscBill, setMiscBill] = useState("");
  const [miscName, setMiscName] = useState("Motor repair")
  const [result, setResult] = useState("");

  const handleCalculate = () => {
    const eb = parseFloat(ebBill) || 0;
    const water = parseFloat(waterBill) || 0;
    const property = parseFloat(propertyBill) || 0;
    const misc = parseFloat(miscBill) || 0;

    const tenantCollectable = 1600;

    let message = "";
    const billDetails = [];

    if (eb > 0) billDetails.push(`Common EB bill (0917102473) for ${month} is Rs.${eb}`);
    if (water > 0) billDetails.push(`Water Tax: Rs.${water}`);
    if (property > 0) billDetails.push(`Property Tax: Rs.${property}`);
    if (misc > 0) billDetails.push(`${miscName}: Rs.${misc}`);

    if (eb > 0) {
      const tenantsTotal = 3200;
      const total = eb + water + property + misc;
      const diff = tenantsTotal - total;
      const perHead = Math.abs(diff) / 3;

      const adjustment =
        diff >= 0
          ? `Remaining amount (${tenantsTotal} - ${total}) = ${diff}\nShare by 3 = ${perHead.toFixed(0)}`
          : `Shortfall amount (${total} - ${tenantsTotal}) = ${-diff}\nShare by 3 = ${perHead.toFixed(0)}`;

      const payable =
        perHead > 0
          ? `${tenantCollectable} ${diff >= 0 ? "-" : "+"} ${perHead.toFixed(0)} = ${(tenantCollectable + (diff >= 0 ? -perHead : perHead)).toFixed(0)}`
          : `${tenantCollectable}`;

      message = `${billDetails.join("\n")}
  Total = ${total}
  ${adjustment}
  \nPls pay: ${payable}`;
    } else {
      const total = water + property + misc;
      const perHead = total / 3;
      message = `${billDetails.join("\n")}
  Total = ${total}
  Share by 3 = ${perHead.toFixed(0)}
  \nPls pay: ${perHead.toFixed(0)}`;
    }

    setResult(message);
  };

  const handleReset = () => {
    setMonth(currentMonth);
    setEbBill("");
    setWaterBill("");
    setPropertyBill("");
    setMiscBill("");
    setResult("");
    setMiscName("Motor repair")
  };

  const handleSendWhatsApp = (phoneNumber) => {
    const encodedMessage = encodeURIComponent(result);
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${encodedMessage}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" gutterBottom>
          Bill Calculator
        </Typography>
        <TextField
          label="Month"
          fullWidth
          margin="normal"
          value={month}
          onChange={(e) => setMonth(e.target.value)}
        />
        <TextField
          label="Electricity Bill"
          type="number"
          fullWidth
          margin="normal"
          value={ebBill}
          onChange={(e) => setEbBill(e.target.value)}
        />
        <TextField
          label="Water Tax"
          type="number"
          fullWidth
          margin="normal"
          value={waterBill}
          onChange={(e) => setWaterBill(e.target.value)}
        />
        <TextField
          label="Property Tax"
          type="number"
          fullWidth
          margin="normal"
          value={propertyBill}
          onChange={(e) => setPropertyBill(e.target.value)}
        />
        <TextField
          label="Misc Name"
          fullWidth
          margin="normal"
          value={miscName}
          onChange={(e) => setMiscName(e.target.value)}
        />
        <TextField
          label="Misc"
          type="number"
          fullWidth
          margin="normal"
          value={miscBill}
          onChange={(e) => setMiscBill(e.target.value)}
        />
        <Box sx={{ mt: 2, display: 'flex', justifyContent: 'space-between' }}>
          <Button variant="contained" onClick={handleCalculate}>
            Calculate
          </Button>
          <Button variant="outlined" onClick={handleReset}>
            Reset
          </Button>
        </Box>
        {result && (
          <>
            <Paper sx={{ mt: 3, p: 2, backgroundColor: "#f5f5f5" }}>
              <Typography variant="subtitle1">Message:</Typography>
              <Typography component="pre">{result}</Typography>
            </Paper>
            <Box sx={{ mt: 2 }}>
              <Button
                variant="contained"
                color="primary"
                onClick={() => handleSendWhatsApp("+919789924122")}
              >
                Send to Uncle
              </Button>
            </Box>
          </>
        )}
      </Paper>
    </Container>
  );
}

export default BillCalculator;
