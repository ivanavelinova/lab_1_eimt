import { useContext } from 'react';
import AuthorsContext from '../contexts/authorContext.ts';

const useAuthors = () => useContext(AuthorsContext);

export default useAuthors;