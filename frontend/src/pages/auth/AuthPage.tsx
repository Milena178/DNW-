import { Anchor, Checkbox, Group, PasswordInput, Stack, TextInput } from '@mantine/core';
import { useToggle } from '@mantine/hooks';
import { LoginForm } from '../../components/auth/LoginForm';
import { StyledModal } from '../../components/global/styledModal/StyledModal';
import classes from './AuthPage.module.css';

export const AuthPage = () => {
  const [type, toggle] = useToggle(['login', 'register']);

  return (
    <StyledModal
      opened={true}
      onClose={() => {}}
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
