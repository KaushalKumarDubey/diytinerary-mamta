import {constants} from '../../../config/constant';

export async function GetUserDetails(authToken) {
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
    await fetch(`${BaseUrl}user/profile`, params)
      .then(response => response.json())
      .then(data => {
        responseData = data;
      });
  } catch (err) {
    console.log('errrror in user/profile', err.response());
  }
  return responseData;
}
