import { Box } from '@mui/material';
import type { Product } from '../types';

type Props = {
  product: Product;
  size?: number;
};

export default function ProductImage({ product, size = 48 }: Props) {
  if (product.thumbnail) {
    return (
      <Box
        component="img"
        src={product.thumbnail}
        alt=""
        sx={{
          width: size,
          height: size,
          borderRadius: 1,
          objectFit: 'cover',
          flexShrink: 0,
        }}
      />
    );
  }
  return (
    <Box
      sx={{
        width: size,
        height: size,
        borderRadius: 1,
        bgcolor: 'grey.300',
        flexShrink: 0,
      }}
    />
  );
}
