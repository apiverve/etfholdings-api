# ETF Holdings API - PHP Package

ETF Holdings returns the portfolio an exchange-traded fund reported to the SEC on Form N-PORT: net assets, every position with its value, weight, CUSIP, ISIN, quantity and asset type, plus asset and country allocation and top-10 concentration. Look up by ETF ticker, SEC series id or CIK; unit investment trust ETFs such as SPY are covered.

## Installation

Install via Composer:

```bash
composer require apiverve/etfholdings
```

## Getting Started

Get your API key at [APIVerve](https://apiverve.com)

### Basic Usage

```php
<?php

require_once 'vendor/autoload.php';

use APIVerve\Etfholdings\Client;

// Initialize the client
$client = new Client('YOUR_API_KEY');

// Make a request
$response = $client->execute([
    'ticker' => 'VOO',
    'seriesId' => 'S000002839',
    'cik' => '884394',
    'limit' => 25,
    'assetType' => 'EC'
]);

// Print the response
print_r($response);
```


### Error Handling

```php
use APIVerve\Etfholdings\Client;
use APIVerve\Etfholdings\Exceptions\APIException;
use APIVerve\Etfholdings\Exceptions\ValidationException;

try {
    $response = $client->execute(['ticker' => 'VOO', 'seriesId' => 'S000002839', 'cik' => '884394', 'limit' => 25, 'assetType' => 'EC']);
    print_r($response['data']);
} catch (ValidationException $e) {
    echo "Validation error: " . implode(', ', $e->getErrors());
} catch (APIException $e) {
    echo "API error: " . $e->getMessage();
    echo "Status code: " . $e->getStatusCode();
}
```

### Debug Mode

```php
// Enable debug logging
$client = new Client(
    apiKey: 'YOUR_API_KEY',
    debug: true
);
```

## Example Response

```json
{
  "status": "ok",
  "error": null,
  "data": {
    "ticker": "SPY",
    "fundName": "State Street(R) SPDR(R) S&P 500(R) ETF Trust",
    "registrantName": "State Street(R) SPDR(R) S&P 500(R) ETF Trust",
    "cik": 884394,
    "seriesId": null,
    "lei": "549300NZAMSJ8FXPQQ63",
    "shareClassTickers": [
      "SPY"
    ],
    "reportDate": "2026-09-30",
    "fiscalYearEnd": "2026-09-30",
    "filingDate": "2026-11-25",
    "formType": "NPORT-P",
    "totalNetAssets": 809216143062.12,
    "totalAssets": 811386374798.52,
    "totalLiabilities": 2170231736.4,
    "holdingsCount": 504,
    "holdingsReturned": 5,
    "topTenConcentration": 39.0476,
    "assetAllocation": [
      {
        "assetType": "Equity (common)",
        "assetTypeCode": "EC",
        "percentOfNetAssets": 99.9702
      },
      {
        "assetType": "Derivative (equity)",
        "assetTypeCode": "DE",
        "percentOfNetAssets": 0
      }
    ],
    "countryAllocation": [
      {
        "country": "US",
        "percentOfNetAssets": 97.1959
      },
      {
        "country": "IE",
        "percentOfNetAssets": 1.9309
      },
      {
        "country": "CH",
        "percentOfNetAssets": 0.2706
      },
      {
        "country": "BM",
        "percentOfNetAssets": 0.1452
      },
      {
        "country": "NL",
        "percentOfNetAssets": 0.1135
      },
      {
        "country": "CW",
        "percentOfNetAssets": 0.1095
      },
      {
        "country": "LR",
        "percentOfNetAssets": 0.1001
      },
      {
        "country": "SG",
        "percentOfNetAssets": 0.0615
      },
      {
        "country": "JE",
        "percentOfNetAssets": 0.0431
      }
    ],
    "holdings": [
      {
        "name": "NVIDIA Corp",
        "title": "NVIDIA Corp",
        "ticker": null,
        "cusip": "67066G104",
        "isin": "US67066G1040",
        "lei": "549300S4KLFTLO7GSQ80",
        "assetType": "Equity (common)",
        "assetTypeCode": "EC",
        "value": 67812984164.3,
        "percentOfNetAssets": 8.3801,
        "quantity": 296930485,
        "quantityUnit": "shares",
        "currency": "USD",
        "country": "US",
        "position": "Long",
        "maturityDate": null,
        "couponRate": null
      },
      {
        "name": "Apple Inc",
        "title": "Apple Inc",
        "ticker": null,
        "cusip": "037833100",
        "isin": "US0378331005",
        "lei": "HWUPKR0MPOU8FGXBT394",
        "assetType": "Equity (common)",
        "assetTypeCode": "EC",
        "value": 59633225360,
        "percentOfNetAssets": 7.3693,
        "quantity": 179068000,
        "quantityUnit": "shares",
        "currency": "USD",
        "country": "US",
        "position": "Long",
        "maturityDate": null,
        "couponRate": null
      },
      {
        "name": "Microsoft Corp",
        "title": "Microsoft Corp",
        "ticker": null,
        "cusip": "594918104",
        "isin": "US5949181045",
        "lei": "INR2EJN1ERAN0W5ZP974",
        "assetType": "Equity (common)",
        "assetTypeCode": "EC",
        "value": 46730013311.6,
        "percentOfNetAssets": 5.7747,
        "quantity": 91109404,
        "quantityUnit": "shares",
        "currency": "USD",
        "country": "US",
        "position": "Long",
        "maturityDate": null,
        "couponRate": null
      },
      {
        "name": "Amazon.com Inc",
        "title": "Amazon.com Inc",
        "ticker": null,
        "cusip": "023135106",
        "isin": "US0231351067",
        "lei": "ZXTILKJKG63JELOEG630",
        "assetType": "Equity (common)",
        "assetTypeCode": "EC",
        "value": 30007171052.1,
        "percentOfNetAssets": 3.7082,
        "quantity": 120438174,
        "quantityUnit": "shares",
        "currency": "USD",
        "country": "US",
        "position": "Long",
        "maturityDate": null,
        "couponRate": null
      },
      {
        "name": "Alphabet Inc",
        "title": "Alphabet Inc",
        "ticker": null,
        "cusip": "02079K305",
        "isin": "US02079K3059",
        "lei": "5493006MHB84DD0ZWV18",
        "assetType": "Equity (common)",
        "assetTypeCode": "EC",
        "value": 24772684061.84,
        "percentOfNetAssets": 3.0613,
        "quantity": 71996873,
        "quantityUnit": "shares",
        "currency": "USD",
        "country": "US",
        "position": "Long",
        "maturityDate": null,
        "couponRate": null
      }
    ],
    "filingUrl": "https://www.sec.gov/Archives/edgar/data/884394/000141036826123764/"
  }
}
```

## Requirements

- PHP 7.4 or higher
- Guzzle HTTP client

## Documentation

For more information, visit the [API Documentation](https://docs.apiverve.com/ref/etfholdings?utm_source=packagist&utm_medium=referral&utm_content=readme).

## Support

- Website: [https://apiverve.com/marketplace/etfholdings?utm_source=php&utm_medium=referral&utm_content=readme](https://apiverve.com/marketplace/etfholdings?utm_source=php&utm_medium=referral&utm_content=readme)
- Email: hello@apiverve.com

## License

This package is available under the [MIT License](LICENSE).
