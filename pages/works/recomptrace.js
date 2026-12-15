import { Container, Badge, Link, List, ListItem, Box } from '@chakra-ui/react'
import { ExternalLinkIcon } from '@chakra-ui/icons'
import { Title, Meta } from '../../components/pageprops'
import P from '../../components/paragraphs'
import Layout from '../../components/layouts/article'

const Work = () => {
    return (
        <Layout title="RecompTrace">
            <Container>
                <Title>
                    RecompTrace <Badge>2026</Badge>
                </Title>


                <Box maxW="xl" borderWidth="4px" borderColor="grey" borderRadius="xl" overflow="hidden">
                    <Box p={3} mt={1} as="h4" lineHeight="tight">
                        <P>
                            RecompTrace helps static recompilers turn PS2 games into native code. It scans the game binary and combines that with emulator traces to find every function and jump target, then exports a ready-made config for PS2Recomp, work that usually takes weeks of manual reverse engineering per game.
                        </P>
                    </Box>
                </Box>

                <Box p={2} />

                <Box maxW="xl" borderWidth="1px" borderColor="grey" borderRadius="xl" overflow="hidden">
                    <List ml={30} my={2}>
                        <ListItem>
                            <Meta>Source:</Meta>
                            <Link href="https://github.com/Shrxmy/recomp-trace" isExternal>
                                GitHub Repository <ExternalLinkIcon mx="1px" />
                            </Link>
                        </ListItem>
                        <ListItem>
                            <Meta>Type:</Meta>
                            <span>Static recompilation tooling</span>
                        </ListItem>
                        <ListItem>
                            <Meta>Stack:</Meta>
                            <span>Rust, PCSX2 traces, PS2Recomp</span>
                        </ListItem>
                        <ListItem>
                            <Meta>Write-up:</Meta>
                            <Link href="/tea-room/recomptrace-and-vitags-ps2-games-on-the-vita">
                                Tea Room post
                            </Link>
                        </ListItem>
                    </List>
                </Box>
            </Container>
        </Layout>
    )
}

export default Work
export { getServerSideProps } from '../../components/chakra'
