import {
  Anchor,
  Button,
  Checkbox,
  Divider,
  Group,
  Paper,
  PasswordInput,
  Stack,
  Text,
  TextInput,
  Center,
} from '@mantine/core';
import { upperFirst, useToggle } from '@mantine/hooks';
import { LoginForm } from '../../components/auth/LoginForm';
import classes from './AuthPage.module.css';

export const AuthPage = () => {
  const [type, toggle] = useToggle(['login', 'register']);

  return (
    <Center className={classes.center}>
      <Paper
        radius='md'
        p='xl'
        withBorder
        w={500}
        className={classes.paper}
      >
        <Text
          size='lg'
          fw={500}
          mb='md'
          className={classes.title}
        >
          {type === 'login' ? 'Willkommen zurück!' : 'Profil erstellen'}
        </Text>
        <Divider my='lg' />
        <Stack>
          {type === 'login' ? (
            //login
            <>
              {/*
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
              />*/}
              <LoginForm />
            </>
          ) : (
            //register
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
          <Button
            className={classes.button}
            radius='xl'
          >
            {upperFirst(type)}
          </Button>
        </Group>
      </Paper>
    </Center>
  );
};
