import {useAxios} from '../../../hooks/useApi';
export const usePlaceList = () => {
  const {response, loading, error} = useAxios({
    method: 'GET',
    url: '/posts',
    // headers: { // no need to stringify
    //   accept: '*/*'
    // },
    // data: {  // no need to stringify
    //     userId: 1,
    //     id: 19392,
    //     title: 'title',
    //     body: 'Sample text',
    // },
  });
  return {response, error, loading};
};
