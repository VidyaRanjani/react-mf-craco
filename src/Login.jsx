import React, { useState } from "react";
import {
  Container,
  TextField,
  Button,
  Typography,
  Box,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  CssBaseline,
} from "@mui/material";
import { useMutation } from "@tanstack/react-query";
import { translations } from "./i18n";
import { login as loginApi } from "./api/auth";
import { useLogin } from "./hook/useLogin";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [lang, setLang] = useState("en");

  const { mutate: login, isLoading } = useLogin();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/dashboard/home");
    // login({
    //   mutationFn: loginApi,
    //   onSuccess: (data) => {
    //     alert(`${translations[lang].loginSuccess} ${data.user.name}`);
    //   },
    //   onError: (error) => {
    //     alert(translations[lang].loginError);
    //   },
    // });
  };

  const handleLanguageChange = (e) => setLang(e.target.value);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        // background: "linear-gradient(to bottom right, #1976d2, #42a5f5)",
      }}
    >
      <Container maxWidth="xs">
        <Box
          sx={{
            p: 3,
            borderRadius: 2,
            bgcolor: "white",
            boxShadow: 5,
            textAlign: "center",
            direction: lang === "ar" ? "rtl" : "ltr",
          }}
        >
          <Typography
            variant="h5"
            sx={{ mb: 2, fontWeight: "bold", fontSize: "1.3rem" }}
          >
            {translations[lang].login}
          </Typography>

          <FormControl fullWidth sx={{ mb: 2 }}>
            {/* <InputLabel sx={{ fontSize: "0.8rem" }}>
              {translations[lang].selectLanguage}
            </InputLabel> */}
            <Select
              value={lang}
              size="small"
              onChange={handleLanguageChange}
              sx={{ fontSize: "0.85rem" }}
            >
              <MenuItem value="en">English</MenuItem>
              <MenuItem value="ar">العربية</MenuItem>
            </Select>
          </FormControl>

          <form onSubmit={handleSubmit}>
            <TextField
              fullWidth
              margin="dense"
              size="small"
              placeholder={translations[lang].username}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              sx={{ mb: 1.5, fontSize: "0.85rem" }}
            />
            <TextField
              placeholder={translations[lang].password}
              type="password"
              fullWidth
              margin="dense"
              size="small"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              sx={{ mb: 2, fontSize: "0.85rem" }}
            />
            <Button
              type="submit"
              variant="contained"
              color="primary"
              fullWidth
              size="medium"
              sx={{ fontSize: "0.9rem", py: 1 }}
              disabled={isLoading}
            >
              {/* {mutation.isLoading ? "Loading..." : translations[lang].login} */}
              {translations[lang].login}
            </Button>
          </form>
        </Box>
      </Container>
    </Box>
  );
}
