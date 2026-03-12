import { useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Checkbox,
  CircularProgress,
  LinearProgress,
  Snackbar,
  Pagination,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  IconButton,
} from '@mui/material';
import { RefreshIcon, AddIcon, MoreVertIcon } from '../components/icons';
import { useProducts, useAuth } from '../hooks';
import ProductImage from '../components/ProductImage';
import SearchBar from '../components/SearchBar';
import AddProductDialog from '../components/AddProductDialog';
import { PAGE_SIZES } from '../constants';

export default function ProductsPage() {
  const { logout } = useAuth();
  const {
    items,
    total,
    loading,
    searchInput,
    setSearchInput,
    sortBy,
    sortOrder,
    page,
    limit,
    selectedIds,
    handleSort,
    handleAddProduct,
    formatPrice,
    setPage,
    setLimit,
    refreshProducts,
  } = useProducts();

  const [addDialogOpen, setAddDialogOpen] = useState(false);
  const [toastOpen, setToastOpen] = useState(false);

  const onAddProduct = (product: Parameters<typeof handleAddProduct>[0]) => {
    handleAddProduct(product);
    setAddDialogOpen(false);
    setToastOpen(true);
  };

  return (
    <Box sx={{ px: '30px', py: 3 }}>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 2,
          mb: 2.25,
        }}>
        <Typography component="h1" sx={{ fontWeight: 700, fontSize: 24, lineHeight: 1.87, color: '#202020' }}>
          Товары
        </Typography>
        <Box sx={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
          <SearchBar value={searchInput} onChange={setSearchInput} />
        </Box>
      </Box>

      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
        <Typography sx={{ fontWeight: 700, fontSize: 18, color: '#202020' }}>
          Все позиции
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Button variant="outlined" size="small" onClick={logout}>
            Выйти
          </Button>
          <IconButton
            onClick={refreshProducts}
            sx={{
              bgcolor: '#F3F3F3',
              border: '1px solid #EDEDED',
              borderRadius: '8px',
              '&:hover': { bgcolor: '#EBEBEB' },
            }}>
            <RefreshIcon sx={{ fontSize: 24, color: '#202020' }} />
          </IconButton>
          <Button variant="contained" startIcon={<AddIcon />} onClick={() => setAddDialogOpen(true)} sx={{ borderRadius: '8px' }}>
            Добавить
          </Button>
        </Box>
      </Box>

      {loading && <LinearProgress sx={{ mb: 0, position: 'sticky', top: 0, zIndex: 2 }} />}
      <TableContainer
        component={Paper}
        sx={{
          position: 'relative',
          boxShadow: 'none',
          '& .MuiTableCell-root': { borderLeft: 'none', borderRight: 'none' },
        }}>
        {loading && (
          <Box
            sx={{
              position: 'absolute',
              inset: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              bgcolor: 'rgba(255,255,255,0.7)',
              zIndex: 1,
            }}>
            <CircularProgress />
          </Box>
        )}
        <Table>
          <TableHead>
            <TableRow>
              <TableCell padding="checkbox">
                <Checkbox size="small" />
              </TableCell>
              <TableCell
                onClick={() => handleSort('title')}
                sx={{ cursor: 'pointer', color: 'grey', fontSize: 16, fontWeight: 500 }}>
                Наименование
                {sortBy === 'title' && <span> {sortOrder === 'asc' ? '↑' : '↓'}</span>}
              </TableCell>
              <TableCell
                onClick={() => handleSort('brand')}
                sx={{ cursor: 'pointer', color: 'grey', fontSize: 16, fontWeight: 500 }}>
                Вендор
                {sortBy === 'brand' && <span> {sortOrder === 'asc' ? '↑' : '↓'}</span>}
              </TableCell>
              <TableCell
                onClick={() => handleSort('sku')}
                sx={{ cursor: 'pointer', color: 'grey', fontSize: 16, fontWeight: 500 }}>
                Артикул
                {sortBy === 'sku' && <span> {sortOrder === 'asc' ? '↑' : '↓'}</span>}
              </TableCell>
              <TableCell
                onClick={() => handleSort('rating')}
                sx={{ cursor: 'pointer', color: 'grey', fontSize: 16, fontWeight: 500 }}>
                Оценка
                {sortBy === 'rating' && <span> {sortOrder === 'asc' ? '↑' : '↓'}</span>}
              </TableCell>
              <TableCell
                onClick={() => handleSort('price')}
                sx={{ cursor: 'pointer', color: 'grey', fontSize: 16, fontWeight: 500 }}>
                Цена, Р{sortBy === 'price' && <span> {sortOrder === 'asc' ? '↑' : '↓'}</span>}
              </TableCell>
              <TableCell align="right" width={100} sx={{ color: 'grey', fontSize: 16, fontWeight: 500 }} />
            </TableRow>
          </TableHead>
          <TableBody>
            {items.map((row) => (
              <TableRow key={row.id} hover selected={selectedIds.includes(row.id)}>
                <TableCell padding="checkbox">
                  <Checkbox size="small" />
                </TableCell>
                <TableCell>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <ProductImage product={row} />
                    <Box>
                      <Typography variant="body2">{row.title}</Typography>
                      <Typography variant="caption" color="text.secondary">
                        {row.category || '—'}
                      </Typography>
                    </Box>
                  </Box>
                </TableCell>
                <TableCell>{row.brand || '—'}</TableCell>
                <TableCell>{row.sku || '—'}</TableCell>
                <TableCell>
                  <Typography variant="body2" sx={{ color: (row.rating ?? 0) < 3 ? 'error.main' : 'inherit' }}>
                    {row.rating != null ? `${row.rating.toFixed(1)}/5` : '—'}
                  </Typography>
                </TableCell>
                <TableCell>{formatPrice(row.price)}</TableCell>
                <TableCell align="right">
                  <IconButton size="small" color="primary">
                    <AddIcon fontSize="small" />
                  </IconButton>
                  <IconButton size="small">
                    <MoreVertIcon fontSize="small" />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 2,
          py: 2,
          px: 0,
        }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <FormControl size="small" sx={{ minWidth: 140 }}>
            <InputLabel id="rows-per-page">Строк на странице</InputLabel>
            <Select
              labelId="rows-per-page"
              value={limit}
              onChange={(e) => setLimit(Number(e.target.value))}
              label="Строк на странице">
              {PAGE_SIZES.map((size) => (
                <MenuItem key={size} value={size}>
                  {size}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <Typography variant="body2" color="text.secondary">
            Показано {total === 0 ? '0-0' : `${page * limit + 1}-${Math.min(page * limit + limit, total)}`} из {total}
          </Typography>
        </Box>
        <Pagination
          count={Math.ceil(total / limit) || 1}
          page={page + 1}
          onChange={(_, p) => setPage(p - 1)}
          color="primary"
          showFirstButton={false}
          showLastButton={false}
          siblingCount={2}
          boundaryCount={1}
          shape="rounded"
        />
      </Box>

      <AddProductDialog open={addDialogOpen} onClose={() => setAddDialogOpen(false)} onAdd={onAddProduct} />

      <Snackbar
        open={toastOpen}
        autoHideDuration={3000}
        onClose={() => setToastOpen(false)}
        message="Товар успешно добавлен"
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      />
    </Box>
  );
}
