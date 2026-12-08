import NextLink from 'next/link'
import { ChevronLeftIcon } from '@chakra-ui/icons'
import {
    Box,
    Button,
    Container,
    Heading,
    Image,
    Link,
    SimpleGrid,
    Stack,
    Text,
    useColorModeValue,
    usePrefersReducedMotion
} from '@chakra-ui/react'
import Layout from '../../components/layouts/article'
import Section from '../../components/sections'
import { getTeaPost, teaPosts } from '../../lib/tea-posts'
import { FiArrowUpRight } from 'react-icons/fi'

const CodeWindow = ({ block }) => (
    <Box
        bg="#25231f"
        color="rgba(252, 249, 241, 0.88)"
        border="1px solid"
        borderColor="whiteAlpha.300"
        borderRadius="sm"
        overflow="hidden"
        my={2}
    >
        <Box
            display="flex"
            alignItems="center"
            gap={2}
            px={4}
            py={3}
            borderBottom="1px solid"
            borderColor="whiteAlpha.200"
        >
            <Box w="8px" h="8px" borderRadius="full" bg="teal.500" />
            <Box w="8px" h="8px" borderRadius="full" bg="#d1a34a" />
            <Box w="8px" h="8px" borderRadius="full" bg="tea.300" />
            <Text ml={3} color="whiteAlpha.700" fontFamily="mono" fontSize="xs">
                {block.filename}
            </Text>
        </Box>
        <Box as="pre" m={0} p={5} overflowX="auto">
            <Box
                as="code"
                fontFamily="mono"
                fontSize="13px"
                lineHeight="1.7"
                whiteSpace="pre"
            >
                {block.code.replace(/\\n/g, '\n')}
            </Box>
        </Box>
    </Box>
)

const MediaBlock = ({ block }) => {
    const borderColor = useColorModeValue('blackAlpha.300', 'whiteAlpha.300')
    const chromeBg = useColorModeValue('rgba(255, 255, 255, 0.28)', '#25231f')
    const captionColor = useColorModeValue('gray.600', 'whiteAlpha.600')
    const prefersReducedMotion = usePrefersReducedMotion()

    return (
        <Box as="figure" my={2}>
            <Box border="1px solid" borderColor={borderColor} borderRadius="sm" overflow="hidden">
                {block.label && (
                    <Box display="flex" alignItems="center" gap={3} bg={chromeBg} px={4} py={3}>
                        <Box w="7px" h="7px" borderRadius="full" bg="tea.300" />
                        <Text color={captionColor} fontFamily="mono" fontSize="xs">
                            {block.label}
                        </Text>
                    </Box>
                )}
                {block.kind === 'video' ? (
                    <Box
                        as="video"
                        src={block.src}
                        poster={block.poster}
                        aria-label={block.alt}
                        w="full"
                        display="block"
                        bg="#000"
                        autoPlay={!prefersReducedMotion}
                        controls
                        loop
                        muted
                        playsInline
                        preload="metadata"
                    />
                ) : (
                    <Image src={block.src} alt={block.alt} w="full" loading="lazy" />
                )}
            </Box>
            {block.caption && (
                <Text as="figcaption" color={captionColor} fontSize="xs" lineHeight="1.6" mt={2}>
                    {block.caption}
                </Text>
            )}
        </Box>
    )
}

const useVisualColors = () => ({
    surface: useColorModeValue('rgba(255, 255, 255, 0.24)', '#25231f'),
    border: useColorModeValue('rgba(32, 32, 35, 0.18)', 'rgba(240, 231, 219, 0.2)'),
    text: useColorModeValue('#202023', '#f0e7db'),
    muted: useColorModeValue('#666666', 'rgba(240, 231, 219, 0.62)'),
    accent: useColorModeValue('#2c7a7b', '#88ccca'),
    connector: useColorModeValue('#b9ab99', '#4b4a47')
})

const VisualFrame = ({ block, colors, children }) => (
    <Box
        as="figure"
        bg={colors.surface}
        borderY="1px solid"
        borderColor={colors.border}
        px={[4, 6]}
        py={[5, 6]}
        my={2}
        overflow="hidden"
    >
        <Text color={colors.accent} fontFamily="mono" fontSize="xs" letterSpacing="0.08em" textTransform="uppercase">
            {block.eyebrow}
        </Text>
        <Heading as="h3" color={colors.text} fontSize={['xl', '2xl']} mt={2}>
            {block.title}
        </Heading>
        <Text color={colors.muted} fontSize="sm" lineHeight="1.7" mt={2} maxW="620px">
            {block.subtitle}
        </Text>
        {children}
        <Text as="figcaption" color={colors.muted} fontSize="xs" lineHeight="1.6" mt={3}>
            {block.caption}
        </Text>
    </Box>
)

const StackRaceVisual = ({ block }) => {
    const colors = useVisualColors()
    const { border, muted, text } = colors

    return (
        <VisualFrame block={block} colors={colors}>
            <Stack spacing={5} mt={6}>
                {block.lanes.map(lane => (
                    <Box key={lane.label}>
                        <Text color={muted} fontFamily="mono" fontSize="11px" mb={2}>
                            {lane.label}
                        </Text>
                        <Box display="flex" flexWrap={['wrap', 'nowrap']} gap={2}>
                            {lane.hops.map((hop, index) => (
                                <Box
                                    key={hop}
                                    className="race-hop"
                                    flex="1"
                                    minW={['30%', 0]}
                                    border="1px solid"
                                    borderColor={border}
                                    color={text}
                                    fontFamily="mono"
                                    fontSize="11px"
                                    px={2}
                                    py={2}
                                    textAlign="center"
                                    whiteSpace="nowrap"
                                    // same delay per hop in every lane, so fewer hops finish sooner
                                    sx={{ animation: `race-hop-lit 6s ease-in-out ${index * 0.8}s infinite` }}
                                >
                                    {hop}
                                </Box>
                            ))}
                        </Box>
                    </Box>
                ))}
            </Stack>
        </VisualFrame>
    )
}

const GrowthVisual = ({ block }) => {
    const colors = useVisualColors()
    const { accent, connector, muted, text } = colors
    const max = Math.max(...block.bars.map(bar => bar.value))

    return (
        <VisualFrame block={block} colors={colors}>
            <Stack spacing={3} mt={6}>
                {block.bars.map((bar, index) => (
                    <Box key={bar.label} display="grid" gridTemplateColumns={['1fr', '190px 1fr 56px']} gap={[1, 3]} alignItems="center">
                        <Text color={muted} fontSize="xs">
                            {bar.label}
                        </Text>
                        <Box h="10px" bg={connector} overflow="hidden">
                            <Box
                                className="growth-bar"
                                h="full"
                                bg={accent}
                                w={`${(bar.value / max) * 100}%`}
                                sx={{ transformOrigin: 'left', animation: `growth-fill 7s cubic-bezier(0.45, 0, 0.25, 1) ${index * 0.35}s infinite backwards` }}
                            />
                        </Box>
                        <Text color={text} fontFamily="mono" fontSize="xs" textAlign={['left', 'right']}>
                            {bar.value.toLocaleString('en-US')}
                        </Text>
                    </Box>
                ))}
            </Stack>
        </VisualFrame>
    )
}

// A log that types itself out, one line after another, then clears and repeats.
const TerminalVisual = ({ block }) => {
    const colors = useVisualColors()
    const { accent, border, muted, text } = colors
    const lines = block.lines
    const step = 100 / (lines.length + 2)
    // Per-line keyframes so every line clears at the same moment, then the log restarts.
    const keyframes = lines
        .map((line, index) => {
            const start = (index * step).toFixed(2)
            const typed = (index * step + step * 0.7).toFixed(2)
            return `@keyframes term-line-${lines.length}-${index} {
                0%, ${start}% { max-width: 0; opacity: 1; }
                ${typed}%, 92% { max-width: ${line.length + 2}ch; opacity: 1; }
                97%, 100% { max-width: ${line.length + 2}ch; opacity: 0; }
            }`
        })
        .join('\n')

    return (
        <VisualFrame block={block} colors={colors}>
            <Box border="1px solid" borderColor={border} mt={6} px={4} py={4} fontFamily="mono" fontSize={['10px', '12px']} lineHeight="1.9" overflowX="auto">
                {lines.map((line, index) => {
                    const isCommand = line.startsWith('$ ')
                    return (
                        <Box
                            key={line}
                            className="term-line"
                            color={isCommand ? text : muted}
                            whiteSpace="pre"
                            overflow="hidden"
                            sx={{ animation: `term-line-${lines.length}-${index} 12s steps(28, end) infinite` }}
                        >
                            {isCommand ? (
                                <>
                                    <Box as="span" color={accent}>$</Box>
                                    {line.slice(1)}
                                </>
                            ) : (
                                line
                            )}
                        </Box>
                    )
                })}
                <Box className="term-caret" display="inline-block" w="0.6em" h="1.1em" bg={accent} mt={1} verticalAlign="middle" />
            </Box>
            <style jsx global>{`${keyframes}`}</style>
        </VisualFrame>
    )
}

// A ring with one arc orbiting it: the four stages repeat until the game runs further.
const LoopVisual = ({ block }) => {
    const colors = useVisualColors()
    const { accent, border, connector, muted, text } = colors
    const [first, second, third, fourth] = block.stages
    const Stage = ({ stage, align }) => (
        <Box textAlign={align} px={1}>
            <Text color={accent} fontFamily="mono" fontSize="10px">
                {stage[0]}
            </Text>
            <Text color={text} fontFamily="heading" fontWeight="700" fontSize={['sm', 'md']}>
                {stage[1]}
            </Text>
            <Text color={muted} fontFamily="mono" fontSize="11px">
                {stage[2]}
            </Text>
        </Box>
    )

    return (
        <VisualFrame block={block} colors={colors}>
            <Box display="grid" gridTemplateColumns="1fr auto 1fr" alignItems="center" gap={[2, 6]} mt={6}>
                <Stack spacing={10}>
                    <Stage stage={first} align="right" />
                    <Stage stage={fourth} align="right" />
                </Stack>
                <Box position="relative" w={['130px', '180px']} h={['130px', '180px']}>
                    <Box as="svg" viewBox="0 0 100 100" w="full" h="full" aria-hidden="true">
                        <circle cx="50" cy="50" r="44" fill="none" stroke={connector} strokeWidth="1" strokeDasharray="2 3" />
                        <circle cx="50" cy="50" r="44" fill="none" stroke={border} strokeWidth="1" />
                        <Box
                            as="circle"
                            className="loop-arc"
                            cx="50"
                            cy="50"
                            r="44"
                            fill="none"
                            stroke={accent}
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeDasharray="38 239"
                            sx={{ transformOrigin: '50px 50px', animation: 'loop-orbit 6s linear infinite' }}
                        />
                    </Box>
                    <Box position="absolute" inset={0} display="flex" alignItems="center" justifyContent="center" flexDirection="column">
                        <Text color={muted} fontFamily="mono" fontSize="10px">
                            {block.centerLabel}
                        </Text>
                        <Text color={text} fontFamily="mono" fontSize={['11px', '13px']}>
                            {block.center}
                        </Text>
                    </Box>
                </Box>
                <Stack spacing={10}>
                    <Stage stage={second} align="left" />
                    <Stage stage={third} align="left" />
                </Stack>
            </Box>
        </VisualFrame>
    )
}

const FlowVisual = ({ block }) => {
    const colors = useVisualColors()
    const { accent, border, connector, muted, text } = colors
    const steps = block.steps
    const cycle = steps.length * 1.25

    return (
        <VisualFrame block={block} colors={colors}>
            <SimpleGrid columns={[1, steps.length]} spacing={[3, 4]} mt={6}>
                {steps.map(([number, title, address, detail], index) => (
                    <Box
                        key={number}
                        position="relative"
                        minH={['auto', '142px']}
                        border="1px solid"
                        borderColor={border}
                        px={4}
                        py={4}
                        _after={index < steps.length - 1 ? {
                            content: '"→"',
                            display: ['none', 'block'],
                            position: 'absolute',
                            right: '-15px',
                            top: '57px',
                            color: connector,
                            fontSize: '18px',
                            zIndex: 1
                        } : undefined}
                    >
                        <Box
                            className="handoff-step"
                            display="inline-flex"
                            alignItems="center"
                            justifyContent="center"
                            w="28px"
                            h="28px"
                            borderRadius="full"
                            border="1px solid"
                            borderColor={accent}
                            color={accent}
                            fontFamily="mono"
                            fontSize="10px"
                            sx={{ animation: `handoff-step-pulse ${cycle}s ease-in-out ${index * 1.25}s infinite` }}
                        >
                            {number}
                        </Box>
                        <Text color={text} fontFamily="heading" fontWeight="700" mt={3}>
                            {title}
                        </Text>
                        <Text color={accent} fontFamily="mono" fontSize="11px" mt={1} whiteSpace="nowrap">
                            {address}
                        </Text>
                        <Text color={muted} fontSize="xs" mt={1}>
                            {detail}
                        </Text>
                    </Box>
                ))}
            </SimpleGrid>

            <Box position="relative" h="2px" bg={connector} mt={5} overflow="hidden">
                <Box
                    className="handoff-signal"
                    position="absolute"
                    insetY={0}
                    w="24%"
                    bg={accent}
                    sx={{ animation: `handoff-signal-flow ${cycle}s cubic-bezier(0.45, 0, 0.25, 1) infinite` }}
                />
            </Box>
        </VisualFrame>
    )
}

// One global copy of the keyframes, so any visual can appear alone on a page.
const VisualStyles = () => {
    const { accent, surface } = useVisualColors()

    return (
        <style jsx global>{`
            @keyframes handoff-step-pulse {
                0%, 14%, 100% { background: transparent; color: ${accent}; transform: scale(1); }
                6% { background: ${accent}; color: ${surface}; transform: scale(1.08); }
            }
            @keyframes handoff-signal-flow {
                from { left: -24%; }
                to { left: 100%; }
            }
            @keyframes race-hop-lit {
                0%, 100% { background: transparent; color: inherit; }
                4%, 12% { background: ${accent}; color: ${surface}; }
            }
            @keyframes growth-fill {
                0% { transform: scaleX(0); }
                35%, 100% { transform: scaleX(1); }
            }
            @keyframes loop-orbit {
                to { transform: rotate(360deg); }
            }
            @keyframes term-caret-blink {
                0%, 49% { opacity: 1; }
                50%, 100% { opacity: 0; }
            }
            .term-caret { animation: term-caret-blink 1.1s steps(1) infinite; }
            @media (prefers-reduced-motion: reduce) {
                .handoff-step, .handoff-signal, .race-hop, .growth-bar, .loop-arc, .term-line, .term-caret {
                    animation: none !important;
                }
            }
        `}</style>
    )
}

const TeaPost = ({ post }) => {
    const mutedText = useColorModeValue('ink.500', 'whiteAlpha.700')
    const dateText = useColorModeValue('gray.600', 'whiteAlpha.600')

    return (
        <Layout title={post.title}>
            <VisualStyles />
            <Container maxW="none" px={0}>
                <Section delay={0.05}>
                    <NextLink href="/tea-room" passHref>
                        <Button
                            as="a"
                            leftIcon={<ChevronLeftIcon />}
                            variant="ghost"
                            size="sm"
                            mb={7}
                            px={0}
                            color="tea.700"
                            _hover={{ bg: 'transparent', textDecoration: 'underline' }}
                        >
                            Tea Room
                        </Button>
                    </NextLink>

                    <Text color={dateText} fontSize="sm" fontFamily="mono" mb={4}>
                        {post.date} · {post.readingTime}
                    </Text>
                    <Heading as="h1" fontSize={['3xl', '5xl']} letterSpacing="-0.04em" maxW="850px">
                        {post.title}
                    </Heading>
                    <Text color={mutedText} fontSize="lg" lineHeight="1.85" mt={5} maxW="720px">
                        {post.excerpt}
                    </Text>
                </Section>

                <Section delay={0.12}>
                    <Stack spacing={6} maxW="760px">
                        {post.content.map((block, index) => {
                            if (block.type === 'code') {
                                return <CodeWindow key={`${block.filename}-${index}`} block={block} />
                            }

                            if (block.type === 'media') {
                                return <MediaBlock key={`${block.src}-${index}`} block={block} />
                            }

                            if (block.type === 'flow') {
                                return <FlowVisual key={`flow-${index}`} block={block} />
                            }

                            if (block.type === 'race') {
                                return <StackRaceVisual key={`race-${index}`} block={block} />
                            }

                            if (block.type === 'terminal') {
                                return <TerminalVisual key={`terminal-${index}`} block={block} />
                            }

                            if (block.type === 'loop') {
                                return <LoopVisual key={`loop-${index}`} block={block} />
                            }

                            if (block.type === 'growth') {
                                return <GrowthVisual key={`growth-${index}`} block={block} />
                            }

                            if (block.type === 'heading') {
                                return (
                                    <Heading key={`${block.text}-${index}`} as="h2" fontSize="2xl" mt={4}>
                                        {block.text}
                                    </Heading>
                                )
                            }

                            return (
                                <Text key={`${block.text.slice(0, 24)}-${index}`} lineHeight="1.95" color={mutedText}>
                                    {block.text}
                                </Text>
                            )
                        })}
                    </Stack>
                </Section>

                <Section delay={0.18}>
                    <NextLink href="/tea-room" passHref>
                        <Link display="inline-flex" alignItems="center" fontWeight="700">
                            More from the Tea Room <FiArrowUpRight />
                        </Link>
                    </NextLink>
                </Section>
            </Container>
        </Layout>
    )
}

export const getStaticPaths = async () => ({
    paths: teaPosts.map(post => ({ params: { slug: post.slug } })),
    fallback: false
})

export const getStaticProps = async ({ params }) => ({
    props: {
        post: getTeaPost(params.slug)
    }
})

export default TeaPost
