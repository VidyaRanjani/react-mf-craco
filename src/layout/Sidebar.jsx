import {
  Box,
  Typography,
  List,
  ListItemButton,
  ListItemIcon,
} from "@mui/material";
import DashboardIcon from "@mui/icons-material/Dashboard";

export default function Sidebar() {
  return (
    <Box
      sx={{
        width: 200,
        height: "120vh",
        bgcolor: "#f7f9fc",
        borderRight: "1px solid #e0e0e0",
        marginTop: 0,
        p: 2,
      }}
    >
      <Typography fontWeight={700} fontSize={18} mb={3}>
        CENTER FIRST
      </Typography>

      <List>
        <ListItemButton
          sx={{
            borderRadius: 2,
            bgcolor: "#eaf1ff",
          }}
        >
          <ListItemIcon>{/* <DashboardIcon color="primary" /> */}</ListItemIcon>
          <Typography fontWeight={600}>Dashboard</Typography>
        </ListItemButton>
      </List>
    </Box>
  );
}
