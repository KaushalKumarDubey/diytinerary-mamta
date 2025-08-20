import {constants} from '../../../config/constant';

export async function GetViews(authToken, id) {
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
    await fetch(`${BaseUrl}itinary/view?id=${id}`, params)
      .then(response => response.json())
      .then(data => {
        responseData = data;
      });
  } catch (err) {
    console.log('errrror in itinary/view', err.response());
  }
  return responseData;
}
export async function GetItenaryFromShopify(id, authToken) {
  const BaseUrl = constants.BaseUrl;
  let responseData;
  // const params = {
  //   method: 'GET',
  //   headers: {
  //     'Content-Type': 'application/json',
  //     authorization: authToken,
  //   },
  // };
  try {
    console.log("url===============", `${BaseUrl}v2/itinary/view/meta?id=${id}`);
    await fetch(`${BaseUrl}v2/itinary/view/meta?id=${id}`)
      .then(response => response.json())
      .then(data => {
        console.log("response in meta api===============", data);
        responseData = data;
      });
  } catch (err) {
    console.log('errrror in itinary/view', err.response());
  }
  return responseData;
}
