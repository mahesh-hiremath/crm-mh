import React from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link, useNavigate } from 'react-router-dom';
import { useAuthStore } from '../../store/auth';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Select } from '../../components/ui/Select';
import { brand } from '../../theme/brand';
import { en } from '../../locales/en';

const registerSchema = z.object({
  firstName: z.string().min(1, en.errors.required),
  lastName: z.string().min(1, en.errors.required),
  email: z.string().email(en.errors.invalidEmail),
  password: z.string().min(6, en.errors.minLength.replace('{min}', '6')),
  confirmPassword: z.string().min(1, en.errors.required),
  role: z.enum(['admin', 'manager', 'staff'])
}).refine((data) => data.password === data.confirmPassword, {
  message: en.errors.passwordsDoNotMatch,
  path: ['confirmPassword']
});

type RegisterFormData = z.infer<typeof registerSchema>;

const roleOptions = [
  { value: 'staff', label: 'Staff' },
  { value: 'manager', label: 'Manager' },
  { value: 'admin', label: 'Admin' }
];

export const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const { register: registerUser, isLoading } = useAuthStore();

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      role: 'staff'
    }
  });

  const onSubmit = async (data: RegisterFormData) => {
    try {
      const { confirmPassword, ...userData } = data;
      await registerUser(userData);
      navigate('/');
    } catch (error) {
      // Error handling is done in the store
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-500 via-primary-600 to-accent-500 py-12 px-4 sm:px-6 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full space-y-8"
      >
        {/* Header */}
        <div className="text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2 }}
            className="mx-auto w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-lg"
          >
            <span className="text-2xl font-bold text-primary-500">S</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-6 text-3xl font-extrabold text-white"
          >
            {en.auth.createAccount}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-2 text-sm text-white/80"
          >
            Join {brand.name} today
          </motion.p>
        </div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8"
        >
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Input
                {...register('firstName')}
                type="text"
                label={en.auth.firstName}
                error={errors.firstName?.message}
                autoComplete="given-name"
              />

              <Input
                {...register('lastName')}
                type="text"
                label={en.auth.lastName}
                error={errors.lastName?.message}
                autoComplete="family-name"
              />
            </div>

            <Input
              {...register('email')}
              type="email"
              label={en.auth.email}
              error={errors.email?.message}
              autoComplete="email"
            />

            <Select
              {...register('role')}
              label="Role"
              error={errors.role?.message}
              options={roleOptions}
            />

            <Input
              {...register('password')}
              type="password"
              label={en.auth.password}
              error={errors.password?.message}
              autoComplete="new-password"
            />

            <Input
              {...register('confirmPassword')}
              type="password"
              label={en.auth.confirmPassword}
              error={errors.confirmPassword?.message}
              autoComplete="new-password"
            />

            <Button
              type="submit"
              className="w-full"
              loading={isLoading}
            >
              {en.auth.signUp}
            </Button>
          </form>

          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              {en.auth.alreadyHaveAccount}{' '}
              <Link
                to="/login"
                className="text-primary-600 hover:text-primary-500 font-medium transition-colors"
              >
                {en.auth.signIn}
              </Link>
            </p>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};