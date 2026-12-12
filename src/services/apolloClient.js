import { ApolloClient, InMemoryCache, HttpLink } from '@apollo/client';
import { BASE_URL } from '../utils/baseUrl';

export const apolloClient = new ApolloClient({
  link: new HttpLink({ uri: `${BASE_URL}graphql` }),
  cache: new InMemoryCache(),
});