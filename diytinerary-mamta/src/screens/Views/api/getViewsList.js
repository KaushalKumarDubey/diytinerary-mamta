import {constants} from '../../../config/constant';

export async function GetViewList(authToken, id) {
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
    await fetch(`${BaseUrl}itinary/viewed`, params)
      .then(response => response.json())
      .then(data => {
        responseData = data;
      });
  } catch (err) {
    console.log('errrror in itinary/viewed', err.response());
  }
  return responseData;
}
