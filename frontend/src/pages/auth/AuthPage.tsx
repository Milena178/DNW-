import { Anchor, Checkbox, Group, PasswordInput, Stack, TextInput } from '@mantine/core';
import { useToggle, useDisclosure } from '@mantine/hooks';
import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { LoginForm } from '../../components/auth/LoginForm';
import { StyledModal } from '../../components/global/styledModal/StyledModal';
import { useSession } from '../../api/authClient';
import classes from './AuthPage.module.css';

export const AuthPage = () => {
  const [type, toggle] = useToggle(['login', 'register']);
  const [opened, { close }] = useDisclosure(true);
  const navigate = useNavigate();
  const { data: session } = useSession();

  useEffect(() => {
    if (session) {
      navigate('/dashboard');
    }
  }, [session, navigate]);
  const handleModalClose = () => {
    close();
    navigate('/');
  };
  return (
    <StyledModal
      opened={opened}
      onClose={handleModalClose}
      title={type === 'login' ? 'Willkommen zurück!' : 'Profil erstellen'}
      size='md'
    >
      <div style={{ pointerEvents: 'auto' }}>
        <Stack mt='md'>
          {type === 'login' ? (
            <LoginForm />
          ) : (
            <>
              <TextInput
                className={classes.input}
                label='Email'
                placeholder='deine@email.de'
                radius='md'
              />
              <PasswordInput
                className={classes.input}
                label='Passwort'
                placeholder='passwort'
                radius='md'
              />
              <PasswordInput
                className={classes.input}
                label='Passwort wiederholen'
                placeholder='passwort wiederholen'
                radius='md'
              />
              <Checkbox label='Ich akzeptiere die AGB' />
            </>
          )}
        </Stack>

        <Group
          justify='space-between'
          mt='xl'
        >
          <Anchor
            className={classes.link}
            component='button'
            size='xs'
            onClick={() => toggle()}
          >
            {type === 'register'
              ? 'Bereits ein Profil? Einloggen'
              : 'Noch kein Profil? Registrieren'}
          </Anchor>
        </Group>
      </div>
    </StyledModal>
  );
};
