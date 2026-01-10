import {
  Box,
  Button,
  Container,
  Paper,
  TextField,
  Typography,
} from "@mui/material";
import React, { useState } from "react";

function ReturnsCalculator() {
  const [investment, setInvestment] = useState("");
  const [profit, setProfit] = useState("");
  const [months, setMonths] = useState("");
  const [bondAnnualReturn, setBondAnnualReturn] = useState("");
  const [result, setResult] = useState(null);

  const calculateReturns = ({ investment, profit, months, bondAnnualReturn }) => {
    const finalValue = investment + profit;

    // Absolute return
    const absoluteReturn = (profit / investment) * 100;

    // Annualized return
    const annualizedReturn =
      (Math.pow(finalValue / investment, 12 / months) - 1) * 100;

    // Comparison
    const comparison =
      annualizedReturn > bondAnnualReturn
        ? "This investment beats the bond return"
        : "This investment underperforms the bond return";

    return {
      absoluteReturn: absoluteReturn.toFixed(2),
      annualizedReturn: annualizedReturn.toFixed(2),
      comparison,
    };
  };

  const handleCalculate = () => {
    const investmentVal = parseFloat(investment);
    const profitVal = parseFloat(profit);
    const monthsVal = parseFloat(months);
    const bondVal = parseFloat(bondAnnualReturn);

    if (!investmentVal || !profitVal || !monthsVal || !bondVal) {
      alert("Please fill in all fields");
      return;
    }

    const calculatedResult = calculateReturns({
      investment: investmentVal,
      profit: profitVal,
      months: monthsVal,
      bondAnnualReturn: bondVal,
    });

    setResult(calculatedResult);
  };

  const handleReset = () => {
    setInvestment("");
    setProfit("");
    setMonths("");
    setBondAnnualReturn("");
    setResult(null);
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 4 }}>
      <Paper sx={{ p: 3 }}>
        <Typography variant="h5" gutterBottom>
          Returns Calculator
        </Typography>
        <TextField
          label="Investment Amount"
          type="number"
          fullWidth
          margin="normal"
          value={investment}
          onChange={(e) => setInvestment(e.target.value)}
          placeholder="e.g., 10000"
        />
        <TextField
          label="Profit"
          type="number"
          fullWidth
          margin="normal"
          value={profit}
          onChange={(e) => setProfit(e.target.value)}
          placeholder="e.g., 1000"
        />
        <TextField
          label="Duration (Months)"
          type="number"
          fullWidth
          margin="normal"
          value={months}
          onChange={(e) => setMonths(e.target.value)}
          placeholder="e.g., 5"
        />
        <TextField
          label="Bond Annual Return (%)"
          type="number"
          fullWidth
          margin="normal"
          value={bondAnnualReturn}
          onChange={(e) => setBondAnnualReturn(e.target.value)}
          placeholder="e.g., 10"
        />
        <Box sx={{ mt: 2, display: "flex", justifyContent: "space-between" }}>
          <Button variant="contained" onClick={handleCalculate}>
            Calculate
          </Button>
          <Button variant="outlined" onClick={handleReset}>
            Reset
          </Button>
        </Box>
        {result && (
          <Paper sx={{ mt: 3, p: 2, backgroundColor: "#f5f5f5" }}>
            <Typography variant="h6" gutterBottom>
              Investment Summary
            </Typography>
            <Typography>
              Absolute Return: {result.absoluteReturn}% in {months} months
            </Typography>
            <Typography>
              Annualized Return: {result.annualizedReturn}% per annum
            </Typography>
            <Typography>
              Bond Benchmark: {bondAnnualReturn}% per annum
            </Typography>
            <Typography sx={{ mt: 1, fontWeight: "bold" }}>
              Result: {result.comparison}
            </Typography>
          </Paper>
        )}
      </Paper>
    </Container>
  );
}

export default ReturnsCalculator;
