import {constants} from '../../../config/constant';

export async function GetFavourite(authToken) {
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
    await fetch(`${BaseUrl}itinary/favourite`, params)
      .then(response => response.json())
      .then(data => {
        responseData = data;
        return responseData;
      });
  } catch (err) {
    console.log('errrror in favourite======', err.response());
  }
  return responseData;
}
