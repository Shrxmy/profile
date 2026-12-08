import dynamic from 'next/dynamic'
import NextLink from 'next/link'
import { Box, Button, Container, Flex, Heading, SimpleGrid, Text, useColorModeValue } from '@chakra-ui/react'
import { ChevronLeftIcon } from '@chakra-ui/icons'
import { FiArrowUpRight } from 'react-icons/fi'
import Layout from '../components/layouts/article'
import Section from '../components/sections'
import MushroomLoader from '../components/mushroom-loader'

const LazyMushroom = dynamic(() => import('../components/mushroom'), {
    ssr: false,
    loading: () => <MushroomLoader />
})

const NotFound = () => {
    const mutedText = useColorModeValue('ink.500', 'whiteAlpha.700')
    const accent = useColorModeValue('teal.600', 'teal.200')
    const outlineHoverBg = useColorModeValue('teal.50', 'whiteAlpha.100')

    return (
        <Layout title="Page not found">
            <Container maxW="none" px={0}>
                <Section delay={0.05}>
                    <SimpleGrid columns={{ base: 1, md: 2 }} gap={[6, 16]} alignItems="center">
                        <Box order={{ base: 2, md: 1 }}>
                            <Text color={accent} fontFamily="mono" fontSize="sm" mb={4}>
                                404 · page not found
                            </Text>
                            <Heading as="h1" variant="page-title">
                                Nothing grew here yet
                            </Heading>
                            <Text mt={5} maxW="520px" color={mutedText} lineHeight="1.8">
                                Hello, message from the Dev. The page you&apos;re looking for was not
                                found. It&apos;s probably down or I have not updated the page yet.
                                Anyways, Stan LOONA and SEVENTEEN.
                            </Text>

                            <Flex mt={8} gap={3} wrap="wrap">
                                <NextLink href="/" passHref>
                                    <Button
                                        as="a"
                                        bg="teal"
                                        color="white"
                                        leftIcon={<ChevronLeftIcon />}
                                        borderRadius="lg"
                                        _hover={{ bg: 'teal.600', transform: 'translateY(-2px)' }}
                                        transition="all 0.2s ease"
                                    >
                                        Go back home
                                    </Button>
                                </NextLink>
                                <NextLink href="/tea-room" passHref>
                                    <Button
                                        as="a"
                                        variant="outline"
                                        borderColor="teal.500"
                                        color={accent}
                                        rightIcon={<FiArrowUpRight />}
                                        borderRadius="lg"
                                        _hover={{ bg: outlineHoverBg, transform: 'translateY(-2px)' }}
                                        transition="all 0.2s ease"
                                    >
                                        Tea Room
                                    </Button>
                                </NextLink>
                            </Flex>
                        </Box>
                        <Box order={{ base: 1, md: 2 }} aria-label="Spinning 3D mushroom model">
                            <LazyMushroom />
                        </Box>
                    </SimpleGrid>
                </Section>
            </Container>
        </Layout>
    )
}

export default NotFound
