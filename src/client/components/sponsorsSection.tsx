import { Heading, Link, Text, VStack } from '@chakra-ui/react';

const CONTACT_EMAIL = 'spaceinitiative@stanford.edu';

export function SponsorsSection() {
  return (
    <VStack
      spacing={8}
      py={16}
      px={{ base: 6, md: 32 }}
      bg="gray.900"
      width="full"
    >
      <Heading size="2xl" textAlign="center">
        Interested in working with SSI?
      </Heading>
      <Text color="gray.400" textAlign="center">
        Contact{' '}
        <Link
          href={`mailto:${CONTACT_EMAIL}`}
          color="white"
          textDecoration="underline"
        >
          {CONTACT_EMAIL}
        </Link>
        .
      </Text>
    </VStack>
  );
}
