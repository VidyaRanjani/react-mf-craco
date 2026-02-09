import React from "react";
import {
  Box,
  List,
  ListItemButton,
  ListItemText,
  Typography,
} from "@mui/material";
import { Outlet, useNavigate } from "react-router-dom";

export default function DashboardLayout() {
  const navigate = useNavigate();
  const menuItems = [{ text: "Home", path: "/dashboard/home" }];

  return (
    <Box sx={{ display: "flex", minHeight: "100vh" }}>
      {/* Sidebar */}
      <Box
        sx={{
          width: 220,
          bgcolor: "#1976d2",
          color: "white",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <Typography
          variant="h6"
          sx={{
            textAlign: "center",
            p: 2,
            borderBottom: "1px solid rgba(255,255,255,0.3)",
          }}
        >
          Admin
        </Typography>
        <List>
          {menuItems.map((item) => (
            <ListItemButton
              key={item.path}
              onClick={() => navigate(item.path)}
              sx={{ color: "white", "&:hover": { bgcolor: "#1565c0" } }}
            >
              <ListItemText primary={item.text} />
            </ListItemButton>
          ))}
        </List>
      </Box>

      {/* Page Container */}
      <Box sx={{ flex: 1, p: 3, bgcolor: "#f5f5f5" }}>
        <Outlet />
      </Box>
    </Box>
  );
}
