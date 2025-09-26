<?php
require_once('vendor/autoload.php');

$client = new \GuzzleHttp\Client();

$response = $client->request('GET', 'https://api.opennode.com/v2/charge/CHARGE_ID', [
  'headers' => [
    'Authorization' => 'API-KEY',
    'Content-Type' => 'application/json',
    'accept' => 'application/json',
  ],
]);

echo $response->getBody();