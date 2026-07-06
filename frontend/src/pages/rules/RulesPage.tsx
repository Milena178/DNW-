import ReactMarkdown from 'react-markdown';
import rehypeSlug from 'rehype-slug';
import rehypeAutoLinkHeadings from 'rehype-autolink-headings';
import { Title, Text, Anchor, Stack } from '@mantine/core';
import { useEffect, useState } from 'react';
import rulesContent from '../../content/rules.md?raw';
import classes from './RulesPage.module.css';
import { StyledCard } from '../../components/global/styledCard/StyledCard';
import { StyledDivider } from '../../components/global/styledDivider/StyledDivider';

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
          .trim()
          .replace(/\s+/g, '-')
          .replace(/[^\w-]/g, ''),
      }))
    );
  }, []);

  return (
    <>
      <Title order={1}>Das Regelwerk</Title>
      <div className={classes.layout}>
        <StyledCard
          variant='normal'
          p='md'
          className={classes.tocCard}
        >
          <nav className={classes.toc}>
            <Title
              order={4}
              ta='left'
            >
              Inhaltsverzeichnis
            </Title>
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
        </StyledCard>

        <div className={classes.content}>
          <ReactMarkdown
            rehypePlugins={[rehypeSlug, rehypeAutoLinkHeadings]}
            components={{
              h1: ({ children, id }) => (
                <Title
                  id={id}
                  order={1}
                  mb='md'
                >
                  {children}
                </Title>
              ),
              h2: ({ children, id }) => (
                <Title
                  id={id}
                  order={2}
                  mt='xl'
                  mb='sm'
                >
                  {children}
                </Title>
              ),
              h3: ({ children, id }) => (
                <Title
                  id={id}
                  order={3}
                  mt='lg'
                  mb='sm'
                >
                  {children}
                </Title>
              ),
              p: ({ children }) => (
                <Text
                  mb='md'
                  style={{ lineHeight: 1.7 }}
                >
                  {children}
                </Text>
              ),
              a: ({ href, children }) => <Anchor href={href}>{children}</Anchor>,
              hr: () => <StyledDivider />,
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
