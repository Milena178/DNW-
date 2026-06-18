import ReactMarkdown from 'react-markdown';
import rehypeSlug from 'rehype-slug';
import rehypeAutoLinkHeadings from 'rehype-autolink-headings';
import { Title, Text, Anchor, Divider, Stack } from '@mantine/core';
import { useEffect, useState } from 'react';
import rulesContent from '../../content/rules.md?raw';
import classes from './RulesPage.module.css';

export const RulesPage = () => {
  const [headings, setHeadings] = useState<{ id: string; text: string; level: number }[]>(
    []
  );

  useEffect(() => {
    const matches = [...rulesContent.matchAll(/^(#{2,3})\s+(.+)$/gm)];
    setHeadings(
      matches.map(m => ({
        level: m[1].length,
        text: m[2],
        id: m[2]
          .toLowerCase()
          .replace(/\s+/g, '-')
          .replace(/[^\w-]/g, ''),
      }))
    );
  }, []);

  return (
    <>
      <Title order={1}>Das Regelwerk</Title>
      <div className={classes.layout}>
        <nav className={classes.toc}>
          <Text
            fw={700}
            c='gold.4'
            mb='xs'
            ta='left'
          >
            Inhalt
          </Text>
          <Stack
            gap={4}
            align='flex-start'
          >
            {headings.map(h => (
              <Anchor
                key={h.id}
                href={`#${h.id}`}
                c='gold.4'
                size='sm'
                pl={h.level === 3 ? 'md' : 0}
              >
                {h.text}
              </Anchor>
            ))}
          </Stack>
        </nav>

        <div className={classes.content}>
          <ReactMarkdown
            rehypePlugins={[rehypeSlug, rehypeAutoLinkHeadings]}
            components={{
              h1: ({ children }) => (
                <Title
                  order={1}
                  c='gold.4'
                  mb='md'
                >
                  {children}
                </Title>
              ),
              h2: ({ children }) => (
                <Title
                  order={2}
                  c='gold.4'
                  mt='xl'
                  mb='sm'
                >
                  {children}
                </Title>
              ),
              h3: ({ children }) => (
                <Title
                  order={3}
                  c='gold.4'
                  mt='lg'
                  mb='sm'
                >
                  {children}
                </Title>
              ),
              p: ({ children }) => (
                <Text
                  c='gold.4'
                  mb='md'
                  style={{ lineHeight: 1.7 }}
                >
                  {children}
                </Text>
              ),
              a: ({ href, children }) => (
                <Anchor
                  href={href}
                  c='gold.3'
                >
                  {children}
                </Anchor>
              ),
              hr: () => (
                <Divider
                  color='gold.6'
                  my='xl'
                />
              ),
              img: ({ src, alt }) => (
                <img
                  src={src}
                  alt={alt}
                  className={classes.markdownImage}
                />
              ),
              ul: ({ children }) => (
                <Text
                  component='ul'
                  c='gold.4'
                  mb='md'
                  pl='lg'
                  style={{ lineHeight: 2 }}
                >
                  {children}
                </Text>
              ),
              ol: ({ children }) => (
                <Text
                  component='ol'
                  c='gold.4'
                  mb='md'
                  pl='lg'
                  style={{ lineHeight: 2 }}
                >
                  {children}
                </Text>
              ),
              li: ({ children }) => <li>{children}</li>,
            }}
          >
            {rulesContent}
          </ReactMarkdown>
        </div>
      </div>
    </>
  );
};
