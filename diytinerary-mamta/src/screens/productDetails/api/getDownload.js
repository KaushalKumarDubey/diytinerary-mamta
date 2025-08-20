import {constants} from '../../../config/constant';

export async function GetDownload(authToken, id) {
  const BaseUrl = constants.BaseUrl;
  let responseData;
  const params = {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      authorization: authToken,
    },
  };
  try {
    await fetch(`${BaseUrl}itinary/download?id=${id}`, params)
      .then(response => response.json())
      .then(data => {
        responseData = data;
      });
  } catch (err) {
    console.log('errrror in itinary/download', err.response());
  }
  return responseData;
}
