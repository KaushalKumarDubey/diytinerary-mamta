import {constants} from '../../../config/constant';

export async function ResetPassword(authToken, password) {
  const BaseUrl = constants.BaseUrl;
  let responseData;
  const params = {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      authorization: authToken,
    },
    body: JSON.stringify({
      password: password,
    }),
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
