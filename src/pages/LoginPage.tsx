import { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import {
  Box,
  TextField,
  Button,
  Checkbox,
  FormControlLabel,
  Typography,
  InputAdornment,
  IconButton,
} from '@mui/material';
import {
  PersonIcon,
  CloseIcon,
  LockIcon,
  VisibilityIcon,
  VisibilityOffIcon,
  SpeakerIcon,
} from '../components/icons';
import { useAuth } from '../hooks';

type LoginForm = {
  username: string;
  password: string;
  rememberMe: boolean;
};

export default function LoginPage() {
  const { apiError, login } = useAuth();
  const [showPassword, setShowPassword] = useState(false);

  const {
    control,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<LoginForm>({
    defaultValues: { username: '', password: '', rememberMe: false },
  });

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: '#FFFFFF' }}>
      <Box sx={{ width: '100%', maxWidth: 527, p: '6px', borderRadius: '40px', overflow: 'hidden', boxShadow: '0px 24px 32px 0px rgba(0, 0, 0, 0.04)' }}>
        <Box
          sx={{
            p: 6,
            borderRadius: '34px',
            background: 'linear-gradient(180deg, rgba(35, 35, 35, 0.03) 0%, rgba(35, 35, 35, 0) 50%)',
            border: '1px solid rgba(237, 237, 237, 0.8)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 4,
          }}>
          <Box
            sx={{
              width: 52,
              height: 52,
              borderRadius: '100px',
              background: 'linear-gradient(0deg, rgba(35, 35, 35, 0) 50%, rgba(35, 35, 35, 0.06) 100%), #FFFFFF',
              border: '1px solid',
              borderColor: 'rgba(237, 237, 237, 0.7)',
              boxShadow: '0px 12px 8px 0px rgba(0, 0, 0, 0.03), 0px 0px 0px 2px rgba(255, 255, 255, 1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
            <SpeakerIcon sx={{ fontSize: 35, color: '#232323' }} />
          </Box>

          <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1.5, width: '100%' }}>
            <Typography sx={{ fontWeight: 600, fontSize: 40, lineHeight: 1.1, letterSpacing: '-0.015em', color: '#232323', textAlign: 'center' }}>
              Добро пожаловать!
            </Typography>
            <Typography sx={{ fontWeight: 500, fontSize: 18, lineHeight: 1.5, color: '#E0E0E0', textAlign: 'center' }}>
              Пожалуйста, авторизируйтесь
            </Typography>
          </Box>

          <form onSubmit={handleSubmit(login)} style={{ width: '100%', maxWidth: 431 }}>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Controller
                  name="username"
                  control={control}
                  rules={{ required: 'Обязательное поле' }}
                  render={({ field }) => (
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.75 }}>
                      <Typography sx={{ fontWeight: 500, fontSize: 18, color: '#232323' }}>Логин</Typography>
                      <TextField
                        {...field}
                        fullWidth
                        error={!!errors.username}
                        helperText={errors.username?.message}
                        placeholder=""
                        variant="outlined"
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            borderRadius: '12px',
                            bgcolor: '#FFFFFF',
                            '& fieldset': { border: '1.5px solid #EDEDED' },
                            '&.Mui-focused fieldset': { borderColor: '#242EDB' },
                            '& input': { padding: '14px 16px', fontSize: 18 },
                          },
                        }}
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start" sx={{ ml: 0.5 }}>
                              <PersonIcon sx={{ fontSize: 24, color: '#C9C9C9' }} />
                            </InputAdornment>
                          ),
                          endAdornment: field.value && (
                            <InputAdornment position="end">
                              <IconButton size="small" onClick={() => setValue('username', '')} sx={{ mr: 0.5 }}>
                                <CloseIcon sx={{ fontSize: 20 }} />
                              </IconButton>
                            </InputAdornment>
                          ),
                        }}
                      />
                    </Box>
                  )}
                />

                <Controller
                  name="password"
                  control={control}
                  rules={{ required: 'Обязательное поле' }}
                  render={({ field }) => (
                    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.75 }}>
                      <Typography sx={{ fontWeight: 500, fontSize: 18, color: '#232323' }}>Пароль</Typography>
                      <TextField
                        {...field}
                        fullWidth
                        type={showPassword ? 'text' : 'password'}
                        error={!!errors.password}
                        helperText={errors.password?.message}
                        variant="outlined"
                        sx={{
                          '& .MuiOutlinedInput-root': {
                            borderRadius: '12px',
                            bgcolor: '#FFFFFF',
                            '& fieldset': { border: '1.5px solid #EDEDED' },
                            '&.Mui-focused fieldset': { borderColor: '#242EDB' },
                            '& input': { padding: '14px 16px', fontSize: 18 },
                          },
                        }}
                        InputProps={{
                          startAdornment: (
                            <InputAdornment position="start" sx={{ ml: 0.5 }}>
                              <LockIcon sx={{ fontSize: 24, color: '#C9C9C9' }} />
                            </InputAdornment>
                          ),
                          endAdornment: (
                            <InputAdornment position="end">
                              <IconButton onClick={() => setShowPassword(!showPassword)} edge="end" sx={{ mr: 0.5 }}>
                                {showPassword ? <VisibilityOffIcon sx={{ fontSize: 24 }} /> : <VisibilityIcon sx={{ fontSize: 24 }} />}
                              </IconButton>
                            </InputAdornment>
                          ),
                        }}
                      />
                    </Box>
                  )}
                />
              </Box>

              {apiError && (
                <Typography sx={{ color: 'error.main', fontSize: 14 }}>{apiError}</Typography>
              )}

              <Controller
                name="rememberMe"
                control={control}
                render={({ field }) => (
                  <FormControlLabel
                    control={
                      <Checkbox
                        checked={field.value}
                        onChange={(e) => field.onChange(e.target.checked)}
                        onBlur={field.onBlur}
                        inputRef={field.ref}
                        sx={{ p: 0, mr: 1.25 }}
                      />
                    }
                    label={
                      <Typography sx={{ fontWeight: 500, fontSize: 16, color: '#9C9C9C' }}>Запомнить данные</Typography>
                    }
                    sx={{ alignItems: 'center', m: 0 }}
                  />
                )}
              />

              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  sx={{
                    py: 2,
                    px: 1,
                    borderRadius: '12px',
                    fontWeight: 600,
                    fontSize: 18,
                    background:
                      'linear-gradient(0deg, rgba(255, 255, 255, 0) 0%, rgba(255, 255, 255, 0.12) 100%), #242EDB',
                    border: '1px solid #367AFF',
                    boxShadow:
                      '0px 8px 8px 0px rgba(54, 122, 255, 0.03), inset 0px -2px 0px 1px rgba(0, 0, 0, 0.08)',
                    textTransform: 'none',
                  }}>
                  Войти
                </Button>

                <Box
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1.25,
                    '&::before, &::after': { content: '""', flex: 1, height: 1, bgcolor: '#EDEDED' },
                  }}>
                  <Typography sx={{ fontWeight: 500, fontSize: 16, color: '#EBEBEB' }}>или</Typography>
                </Box>
              </Box>
            </Box>
          </form>

          <Typography sx={{ fontWeight: 400, fontSize: 18, color: '#6C6C6C', textAlign: 'center' }}>
            Нет аккаунта?{' '}
            <Typography
              component="span"
              sx={{ color: '#242EDB', textDecoration: 'underline', cursor: 'pointer', fontWeight: 400, '&:hover': { opacity: 0.8 } }}
              onClick={() => {}}>
              Создать
            </Typography>
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
