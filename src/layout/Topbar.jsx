import { Box, IconButton, Avatar, Typography } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import NotificationsNoneIcon from "@mui/icons-material/NotificationsNone";

export default function Topbar() {
  return (
    <Box
      sx={{
        height: 50,
        px: 3,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        borderBottom: "1px solid #eee",
        bgcolor: "#f7f9fc",
      }}
    >
      {/* Breadcrumb */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        <Box
          component="span"
          sx={{ cursor: "pointer", color: "#1976d2", fontSize: 14 }}
        >
          <Typography> Home</Typography>
        </Box>

        <Box component="span" sx={{ color: "#999" }}>
          /
        </Box>

        <Box
          component="span"
          sx={{ fontWeight: 600, fontSize: 14, color: "#000" }}
        >
          <Typography>Dashboard</Typography>
        </Box>
      </Box>

      {/* Actions */}
      <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
        <IconButton size="small">
          <SearchIcon />
        </IconButton>

        <IconButton size="small">
          <NotificationsNoneIcon />
        </IconButton>

        <Avatar sx={{ bgcolor: "#1976d2", width: 32, height: 32 }}>CP</Avatar>
      </Box>
    </Box>
  );
}
