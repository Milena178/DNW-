import { TextInput, PasswordInput, Stack, Alert } from '@mantine/core';
import { EnvelopeIcon, LockIcon, WarningIcon } from '@phosphor-icons/react';
import { useForm } from '@mantine/form';
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { signIn } from '../../api/authClient';
import { Button } from '../../components/global/button/Button';

type LoginFormType = {
  email: string;
  password: string;
};

export const LoginForm = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const form = useForm<LoginFormType>({
    mode: 'uncontrolled',
    initialValues: {
      email: '',
      password: '',
    },
    validate: {
      email: value =>
        /^\S+@\S+$/.test(value) ? null : 'Bitte gib eine gültige Email ein!',
      password: value => (value.length === 0 ? 'Bitte gib dein Passwort ein!' : null),
    },
  });

  const handleSubmit = async (values: LoginFormType) => {
    setLoading(true);
    setError(null);

    const result = await signIn.email({
      email: values.email,
      password: values.password,
    });

    if (result.error) {
      setError(result.error.message ?? 'Login fehlgeschlagen');
      setLoading(false);
      return;
    }

    setLoading(false);
    navigate('/dashboard');
  };

  return (
    <Stack gap='lg'>
      {error && (
        <Alert
          color='red'
          icon={<WarningIcon size={18} />}
        >
          {error}
        </Alert>
      )}

      <form onSubmit={form.onSubmit(handleSubmit)}>
        <Stack gap='md'>
          <TextInput
            leftSection={<EnvelopeIcon size={18} />}
            label='Email'
            placeholder='deine@email.de'
            required
            key={form.key('email')}
            {...form.getInputProps('email')}
          />

          <PasswordInput
            leftSection={<LockIcon size={18} />}
            label='Passwort'
            placeholder='Passwort'
            required
            key={form.key('password')}
            {...form.getInputProps('password')}
          />

          <Button
            type='submit'
            variant='filled'
            loading={loading}
          >
            Login
          </Button>
        </Stack>
      </form>
    </Stack>
  );
};
