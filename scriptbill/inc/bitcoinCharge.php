<?php
require_once('vendor/autoload.php');

$client = new \GuzzleHttp\Client();

//charge a client
$response = $client->request('POST', 'https://api.opennode.com/v1/charges', [
  'body' => '{"amount":30,"currency":"BTC","description":"Bicoin Charge Tes","customer_email":"celebpastordon@gmail.com","notif_email":"celebpastordon@gmail.com","customer_name":"Phillip Samuel","order_id":"police","callback_url":"https://cmbf-bank.pantheonsite.io","success_url":"https://cmbf-bank.pantheonsite.io","auto_settle":false}',
  'headers' => [
	'Authorization' => 'API-KEY',
    'Content-Type' => 'application/json',
    'accept' => 'application/json',
  ],
]);

echo $response->getBody();

//curl example

$curl = curl_init();

curl_setopt_array($curl, [
  CURLOPT_URL => "https://api.opennode.com/v1/charges",
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_ENCODING => "",
  CURLOPT_MAXREDIRS => 10,
  CURLOPT_TIMEOUT => 30,
  CURLOPT_HTTP_VERSION => CURL_HTTP_VERSION_1_1,
  CURLOPT_CUSTOMREQUEST => "POST",
  CURLOPT_POSTFIELDS => "{\"amount\":10,\"currency\":\"BTC\",\"description\":\"Good Charge\",\"customer_email\":\"emissariespresidentdon@gmail.com\",\"notif_email\":\"emissariespresidentdon@gmail.com\",\"customer_name\":\"Phillip Samuel\",\"order_id\":\"order_id\",\"callback_url\":\"https://dev-cmbf-bank.pantheonsite.io\",\"success_url\":\"https://dev-cmbf-bank.pantheonsite.io\",\"auto_settle\":true,\"ttl\":1440}",
  CURLOPT_HTTPHEADER => [
    "Authorization: API_KEY",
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



//list all charges
$response = $client->request('GET', 'https://api.opennode.com/v2/charges?page=1&pageSize=10&search=email', [
  'headers' => [
    'Authorization' => 'API-KEY',
    'Content-Type' => 'application/json',
    'accept' => 'application/json',
  ],
]);

echo $response->getBody();

//curl example
$curl = curl_init();

curl_setopt_array($curl, [
  CURLOPT_URL => "https://api.opennode.com/v1/charges",
  CURLOPT_RETURNTRANSFER => true,
  CURLOPT_ENCODING => "",
  CURLOPT_MAXREDIRS => 10,
  CURLOPT_TIMEOUT => 30,
  CURLOPT_HTTP_VERSION => CURL_HTTP_VERSION_1_1,
  CURLOPT_CUSTOMREQUEST => "POST",
  CURLOPT_HTTPHEADER => [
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

//get information about a charge
$response = $client->request('GET', 'https://api.opennode.com/v2/charge/CHARGE_ID', [
  'headers' => [
    'Authorization' => 'API-KEY',
    'Content-Type' => 'application/json',
    'accept' => 'application/json',
  ],
]);

echo $response->getBody();

//Decode a Charge
$response = $client->request('POST', 'https://api.opennode.com/v1/charge/decode', [
  'body' => '{"pay_req":"nnffnf"}',
  'headers' => [
    'Authorization' => 'API-KEY',
    'accept' => 'application/json',
    'content-type' => 'application/json',
  ],
]);

echo $response->getBody();