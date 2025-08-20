import {constants} from '../../../config/constant';

export async function GetInvoice(authToken, orderId) {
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
    await fetch(`${BaseUrl}order/invoice/download?order_id=${orderId}`, params)
      .then(response => response.json())
      .then(data => {
        responseData = data;
      });
  } catch (err) {
    console.log('errrror in get orders', err.response());
  }
  return responseData;
}


