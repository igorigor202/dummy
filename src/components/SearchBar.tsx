import { TextField, InputAdornment } from '@mui/material';
import { SearchIcon } from './icons';

type Props = {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
};

export default function SearchBar({ value, onChange, placeholder = 'Найти' }: Props) {
  return (
    <TextField
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      InputProps={{
        startAdornment: (
          <InputAdornment position="start" sx={{ mr: 0.5 }}>
            <SearchIcon sx={{ fontSize: 24, color: '#999999' }} />
          </InputAdornment>
        ),
      }}
      sx={{
        width: '100%',
        maxWidth: 600,
        '& .MuiOutlinedInput-root': {
          borderRadius: '8px',
          bgcolor: '#F3F3F3',
          fontSize: 14,
          padding: '12px 20px',
          '& fieldset': { border: 'none' },
          '& input': {
            padding: 0,
            '&::placeholder': { color: '#999999', opacity: 1 },
          },
        },
      }}
    />
  );
}
