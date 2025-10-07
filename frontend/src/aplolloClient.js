import { ApolloClient,InMemoryCache,HttpLink, createHttpLink} from "@apollo/client";
import { setContext } from '@apollo/client/link/context';

const httpLink = createHttpLink({
  uri: 'http://localhost:4000/graphql',
});

const authorize=setContext((_,{headers})=>
{
  const userId = localStorage.getItem('userId');
  const userRole = localStorage.getItem('userRole');
  return{
    headers:{
        ...headers,
        'x-user-id':userId||'',
        'x-user-role':userRole||''
    }
  } 

})
const client=new ApolloClient(
    { 
        link:authorize.concat(httpLink),
        cache:new InMemoryCache(),
    });

export default client;