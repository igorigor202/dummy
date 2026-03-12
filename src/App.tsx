import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import LoginPage from './pages/LoginPage';
import ProductsPage from './pages/ProductsPage';
import Layout from './components/Layout';

const theme = createTheme({
  typography: {
    fontFamily: '"Inter", system-ui, sans-serif',
  },
  palette: {
    primary: { main: '#242EDB' },
  },
});

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route element={<Layout />}>
            <Route path="/products" element={<ProductsPage />} />
          </Route>
          <Route path="/" element={<Navigate to="/products" replace />} />
          <Route path="*" element={<Navigate to="/products" replace />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
