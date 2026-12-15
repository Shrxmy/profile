import { Container, Badge, Link, List, ListItem, Box } from '@chakra-ui/react'
import { ExternalLinkIcon } from '@chakra-ui/icons'
import { Title, Meta } from '../../components/pageprops'
import P from '../../components/paragraphs'
import Layout from '../../components/layouts/article'

const Work = () => {
    return (
        <Layout title="VitaGS">
            <Container>
                <Title>
                    VitaGS <Badge>2026</Badge>
                </Title>


                <Box maxW="xl" borderWidth="4px" borderColor="grey" borderRadius="xl" overflow="hidden">
                    <Box p={3} mt={1} as="h4" lineHeight="tight">
                        <P>
                            VitaGS draws PS2 graphics straight on the PS Vita GPU. It takes the packets a PS2 game sends to its Graphics Synthesizer and turns them into native Vita draw calls, with no OpenGL layer in between. It is being tested with a recompiled retail game, Fate/stay night [Realta Nua], on a real Vita.
                        </P>
                    </Box>
                </Box>

                <Box p={2} />

                <Box maxW="xl" borderWidth="1px" borderColor="grey" borderRadius="xl" overflow="hidden">
                    <List ml={30} my={2}>
                        <ListItem>
                            <Meta>Source:</Meta>
                            <Link href="https://github.com/Shrxmy/vitaGS" isExternal>
                                GitHub Repository <ExternalLinkIcon mx="1px" />
                            </Link>
                        </ListItem>
                        <ListItem>
                            <Meta>Type:</Meta>
                            <span>PS2 graphics renderer for the PS Vita</span>
                        </ListItem>
                        <ListItem>
                            <Meta>Stack:</Meta>
                            <span>C++17, VitaSDK, sceGxm, ARM NEON</span>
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
