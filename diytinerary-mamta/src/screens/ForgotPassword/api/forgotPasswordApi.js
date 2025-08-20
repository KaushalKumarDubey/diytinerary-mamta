import {constants} from '../../../config/constant';

export const forgotPassword = async mail => {
  const BaseUrl = constants.BaseUrl;
  let responseData;
  const params = {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({
      email: mail,
    }),
  };
  try {
    await fetch(`${BaseUrl}user/auth/forgot-password`, params)
      .then(response => response.json())
      .then(data => {
        console.log("forgot paasword response=================", data);
        responseData = data;
      });
  } catch (err) {
    console.log('errrror in forgot passs========', err.response());
  }

  return responseData;
};

export const verifyOtp = async (token, email) => {
  const BaseUrl = constants.BaseUrl;
  let responseData;
  const params = {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({
      email: email,
      token: token,
    }),
  };
  try {
    await fetch(`${BaseUrl}user/auth/verify`, params)
      .then(response => response.json())
      .then(data => {
        responseData = data;
      });
  } catch (err) {
    console.log('errrror in forgot passs========', err.response());
  }

  return responseData;
};
