import {constants} from '../../../config/constant';

export async function MarkFav(authToken, id) {
  const BaseUrl = constants.BaseUrl;
  let responseData;
  const params = {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      authorization: authToken,
    },
    body: JSON.stringify({
      itinary_id: id,
    }),
  };
  try {
    await fetch(`${BaseUrl}itinary/favourite`, params)
      .then(response => response.json())
      .then(data => {
        responseData = data;
      });
  } catch (err) {
    console.log('errrror in balance', err.response());
  }
  return responseData;
}

export async function UnmarkFav(authToken, id) {
  const BaseUrl = constants.BaseUrl;
  let responseData;
  const params = {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
      authorization: authToken,
    },
    body: JSON.stringify({
      itinary_id: id,
    }),
  };
  try {
    await fetch(`${BaseUrl}itinary/favourite/${id}`, params)
      .then(response => response.json())
      .then(data => {
        responseData = data;
      });
  } catch (err) {
    console.log('errrror in balance', err.response());
  }
  return responseData;
}
