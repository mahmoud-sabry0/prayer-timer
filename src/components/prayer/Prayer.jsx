import { Card, CardContent, CardMedia, Typography } from "@mui/material";
import React from "react";

export default function Prayer({ name, time, img, active }) {
  return (
    <Card
      sx={{
        height: "100%",
        textAlign: "center",
        outline: active ? "3px solid" : "none",
        outlineColor: "primary.main",
      }}
    >
      <CardMedia
        component="img"
        alt={name}
        image={img}
        sx={{ height: { xs: 100, md: 140 }, objectFit: "cover" }}
      />
      <CardContent>
        <Typography
          variant="h5"
          component="h2"
          sx={{ fontSize: { xs: "1.1rem", md: "1.4rem" } }}
        >
          {name}
        </Typography>
        <Typography
          variant="h4"
          component="p"
          sx={{ fontSize: { xs: "1.6rem", md: "2.2rem" }, fontWeight: 700 }}
        >
          {time}
        </Typography>
      </CardContent>
    </Card>
  );
}
