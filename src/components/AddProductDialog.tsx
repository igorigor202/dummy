import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
} from '@mui/material';
import { useForm, Controller } from 'react-hook-form';
import type { Product } from '../types';

type Props = {
  open: boolean;
  onClose: () => void;
  onAdd: (product: Omit<Product, 'id'>) => void;
};

type AddProductForm = {
  title: string;
  price: string;
  brand: string;
  sku: string;
};

export default function AddProductDialog({ open, onClose, onAdd }: Props) {
  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AddProductForm>({
    defaultValues: {
      title: '',
      price: '',
      brand: '',
      sku: '',
    },
  });

  const onSubmit = (data: AddProductForm) => {
    onAdd({
      title: data.title.trim(),
      price: Number(data.price),
      brand: data.brand.trim(),
      sku: data.sku.trim(),
      category: '',
      rating: 0,
    });
    reset();
    onClose();
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>Добавить товар</DialogTitle>
      <form onSubmit={handleSubmit(onSubmit)}>
        <DialogContent>
          <Controller
            name="title"
            control={control}
            rules={{ required: 'Обязательное поле' }}
            render={({ field }) => (
              <TextField
                {...field}
                autoFocus
                margin="dense"
                label="Наименование"
                fullWidth
                error={!!errors.title}
                helperText={errors.title?.message}
                required
              />
            )}
          />
          <Controller
            name="price"
            control={control}
            rules={{
              required: 'Обязательное поле',
              validate: (v) => {
                const n = Number(v);
                if (isNaN(n) || n < 0) return 'Введите корректную цену';
                return true;
              },
            }}
            render={({ field }) => (
              <TextField
                {...field}
                margin="dense"
                label="Цена"
                type="number"
                fullWidth
                error={!!errors.price}
                helperText={errors.price?.message}
                required
              />
            )}
          />
          <Controller
            name="brand"
            control={control}
            rules={{ required: 'Обязательное поле' }}
            render={({ field }) => (
              <TextField
                {...field}
                margin="dense"
                label="Вендор"
                fullWidth
                error={!!errors.brand}
                helperText={errors.brand?.message}
                required
              />
            )}
          />
          <Controller
            name="sku"
            control={control}
            rules={{ required: 'Обязательное поле' }}
            render={({ field }) => (
              <TextField
                {...field}
                margin="dense"
                label="Артикул"
                fullWidth
                error={!!errors.sku}
                helperText={errors.sku?.message}
                required
              />
            )}
          />
        </DialogContent>
        <DialogActions>
          <Button type="button" onClick={handleClose}>
            Отмена
          </Button>
          <Button type="submit" variant="contained">
            Добавить
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
