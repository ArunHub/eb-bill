import React, { useState } from "react";
import { Box, Tabs, Tab, Container } from "@mui/material";
import BillCalculator from "./BillCalculator";
import ReturnsCalculator from "./ReturnsCalculator";

function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`tabpanel-${index}`}
      aria-labelledby={`tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ py: 3 }}>{children}</Box>}
    </div>
  );
}

function CalculatorTabs() {
  const [currentTab, setCurrentTab] = useState(0);

  const handleTabChange = (event, newValue) => {
    setCurrentTab(newValue);
  };

  return (
    <Box sx={{ width: "100%", bgcolor: "background.paper" }}>
      <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
        <Tabs
          value={currentTab}
          onChange={handleTabChange}
          aria-label="calculator tabs"
          variant="fullWidth"
        >
          <Tab label="Bill Calculator" id="tab-0" aria-controls="tabpanel-0" />
          <Tab label="Returns Calculator" id="tab-1" aria-controls="tabpanel-1" />
        </Tabs>
      </Box>
      <TabPanel value={currentTab} index={0}>
        <BillCalculator />
      </TabPanel>
      <TabPanel value={currentTab} index={1}>
        <ReturnsCalculator />
      </TabPanel>
    </Box>
  );
}

export default CalculatorTabs;
