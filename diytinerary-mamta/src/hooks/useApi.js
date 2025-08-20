import React, {useState, useEffect} from 'react';
import {axios} from 'axios';
import {constants} from '../config/constant/';
axios.defaults.baseURL = constants.BaseUrl;

const useAxios = ({url, method, body = null, headers = null, config = {}}) => {
  const [response, setResponse] = useState(undefined);
  const [error, setError] = useState('');
  const [loading, setloading] = useState(true);
  const fetchData = () => {
    axios.get(url, JSON.parse(headers), JSON.parse(body), ...config)
      .then(res => {
        setResponse(res.data);
      })
      .catch(err => {
        setError(err);
      })
      .finally(() => {
        setloading(false);
      });
  };

  useEffect(() => {
    fetchData();
  }, [method, url, body, headers, config]);

  return {response, error, loading};
};

export default useAxios;
