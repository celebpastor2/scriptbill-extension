<?php
require_once('vendor/autoload.php');

$client = new \GuzzleHttp\Client();

//initiate a bitcoin transafer, type can contain "chain", "In" & "wire"
//amount should be writing in satocshi
//the bitcoin address to transfer to.
$response = $client->request('POST', 'https://api.opennode.com/v2/withdrawals', [
  'body' => '{"type":"wire","amount":40,"address":"_spVGUBREvjfgJU"}',
  'headers' => [
    'Authorization' => 'API-KEY',
    'Content-Type' => 'application/json',
    'accept' => 'application/json',
  ],
]);

echo $response->getBody();


//list the withdrawals that has been requested
//search field can be used to search foor any field
//type can contain values like "chain", "In", "wire", "exchange", "internal-fiat", "internal-btc", "exchange-to-btc"
$response = $client->request('GET', 'https://api.opennode.com/v2/withdrawals?page=1&pageSize=10&search=hdhs&type=exchange', [
  'headers' => [
    'Authorization' => 'API-KEY',
    'Content-Type' => 'application/json',
    'accept' => 'application/json',
  ],
]);

echo $response->getBody();

//used to request the withdrawal info
$response = $client->request('GET', 'https://api.opennode.com/v1/withdrawal/WITHDRAW_ID', [
  'headers' => [
    'Authorization' => 'API-KEY',
    'Content-Type' => 'application/json',
    'accept' => 'application/json',
  ],
]);

echo $response->getBody();

//curl example to the above.
$curl = curl_init();

curl_setopt_array($curl, [
  CURLOPT_URL => "https://api.opennode.com/v1/withdrawal/WITHDRAWAL_ID",
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_ENCODING => "",
  CURLOPT_MAXREDIRS => 10,
  CURLOPT_TIMEOUT => 30,
  CURLOPT_HTTP_VERSION => CURL_HTTP_VERSION_1_1,
  CURLOPT_CUSTOMREQUEST => "GET",
  CURLOPT_HTTPHEADER => [
    "Authorization: API-KEY",
    "Content-Type: application/json",
    "accept: application/json"
  ],
]);

$response = curl_exec($curl);
$err = curl_error($curl);

curl_close($curl);

if ($err) {
  echo "cURL Error #:" . $err;
} else {
  echo $response;
}

//curl sample
//used to initaite LNURL withdrawal

$curl = curl_init();

curl_setopt_array($curl, [
  CURLOPT_URL => "https://api.opennode.com/v2/lnurl-withdrawal",
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_ENCODING => "",
  CURLOPT_MAXREDIRS => 10,
  CURLOPT_TIMEOUT => 30,
  CURLOPT_HTTP_VERSION => CURL_HTTP_VERSION_1_1,
  CURLOPT_CUSTOMREQUEST => "POST",
  CURLOPT_POSTFIELDS => "{\"min_amt\":10,\"max_amt\":1000,\"callback_url\":\"https://google.com\",\"external_id\":\"jsndjsj\",\"expiry_date\":\"1992948304837\",\"description\":\"Good WIthdrawal\"}",
  CURLOPT_HTTPHEADER => [
    "Authorization: API-KEY",
    "Content-Type: application/json",
    "accept: application/json"
  ],
]);

$response = curl_exec($curl);
$err = curl_error($curl);

curl_close($curl);

if ($err) {
  echo "cURL Error #:" . $err;
} else {
  echo $response;
}