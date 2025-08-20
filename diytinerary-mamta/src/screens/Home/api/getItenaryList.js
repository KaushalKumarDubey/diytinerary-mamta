import {constants} from '../../../config/constant';

export async function GetItenaryList(authToken, queryParam) {
  const BaseUrl = constants.BaseUrl;
  let responseData;
  const params = {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  };
  try {
    await fetch(`${BaseUrl}itinary?${queryParam}`, params)
      .then(response => response.json())
      .then(data => {
        responseData = data;
      });
  } catch (err) {
    console.log('errrror in get itinary list');
  }
  return {responseData};
}
