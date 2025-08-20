import {constants} from '../../../config/constant';

export async function logOut(authToken) {
  const BaseUrl = constants.BaseUrl;
  let responseData;
  const params = {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      authorization: authToken,
    },
  };
  try {
    await fetch(`${BaseUrl}user/logout`, params)
      .then(response => response.json())
      .then(data => {
        responseData = data;
      });
  } catch (err) {
    console.log('errrror in logout', err.response());
  }
  return responseData;
}
