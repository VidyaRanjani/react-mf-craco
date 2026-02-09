import React, { Suspense } from "react";
import { Box, Typography } from "@mui/material";
const RemoteHome = React.lazy(() => import("remote/Home")); // matches the exposed module

export default function HomeContainer() {
  return (
    <Suspense
      fallback={
        <Box p={2}>
          {" "}
          <Typography>Loading Dashboard...</Typography>
        </Box>
      }
    >
      <RemoteHome />
    </Suspense>
  );
}
