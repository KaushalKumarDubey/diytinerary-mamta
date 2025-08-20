import {constants} from '../../../config/constant';

export const loginUser = async (mail, password) => {
  const BaseUrl = constants.BaseUrl;
  let responseData;
  const params = {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({
      email: mail,
      password: password,
    }),
  };
  try {
    await fetch(`${BaseUrl}user/auth/login`, params)
      .then(response => response.json())
      .then(data => {
        console.log("login response============", data);
        responseData = data;
      });
  } catch (err) {
    console.log("errrror in login");
  }

  return responseData;
};
