# ETF Holdings API

ETF Holdings returns the portfolio an exchange-traded fund reported to the SEC on Form N-PORT: net assets, every position with its value, weight, CUSIP, ISIN, quantity and asset type, plus asset and country allocation and top-10 concentration. Look up by ETF ticker, SEC series id or CIK; unit investment trust ETFs such as SPY are covered.

[![npm version](https://img.shields.io/npm/v/@apiverve/etfholdings.svg)](https://www.npmjs.com/package/@apiverve/etfholdings)

This is a JavaScript wrapper for the [ETF Holdings API](https://apiverve.com/marketplace/etfholdings?utm_source=npm&utm_medium=referral&utm_content=readme)

---

## Installation

Using npm:
```shell
npm install @apiverve/etfholdings
```

Using yarn:
```shell
yarn add @apiverve/etfholdings
```

---

## Configuration

Before using the ETF Holdings API client, you have to setup your account and obtain your API Key.
You can get it by signing up at [https://apiverve.com](https://apiverve.com?utm_source=npm&utm_medium=referral&utm_content=readme)

---

## Quick Start

[Get started with the Quick Start Guide](https://docs.apiverve.com/quickstart?utm_source=npm&utm_medium=referral&utm_content=readme)

The ETF Holdings API documentation is found here: [https://docs.apiverve.com/ref/etfholdings](https://docs.apiverve.com/ref/etfholdings?utm_source=npm&utm_medium=referral&utm_content=readme).
You can find parameters, example responses, and status codes documented here.

### Setup

```javascript
const etfholdingsAPI = require('@apiverve/etfholdings');
const api = new etfholdingsAPI({
    api_key: '[YOUR_API_KEY]'
});
```

---

## Usage

---

### Perform Request

Using the API is simple. All you have to do is make a request. The API will return a response with the data you requested.

```javascript
var query = {
  ticker: "VOO",
  seriesId: "S000002839",
  cik: "884394",
  limit: 25,
  assetType: "EC"
};

api.execute(query, function (error, data) {
    if (error) {
        return console.error(error);
    } else {
        console.log(data);
    }
});
```

---

### Using Promises

You can also use promises to make requests. The API returns a promise that you can use to handle the response.

```javascript
var query = {
  ticker: "VOO",
  seriesId: "S000002839",
  cik: "884394",
  limit: 25,
  assetType: "EC"
};

api.execute(query)
    .then(data => {
        console.log(data);
    })
    .catch(error => {
        console.error(error);
    });
```

---

### Using Async/Await

You can also use async/await to make requests. The API returns a promise that you can use to handle the response.

```javascript
async function makeRequest() {
    var query = {
  ticker: "VOO",
  seriesId: "S000002839",
  cik: "884394",
  limit: 25,
  assetType: "EC"
};

    try {
        const data = await api.execute(query);
        console.log(data);
    } catch (error) {
        console.error(error);
    }
}
```

---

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

---

## Customer Support

Need any assistance? [Get in touch with Customer Support](https://apiverve.com/contact?utm_source=npm&utm_medium=referral&utm_content=readme).

---

## Updates

Stay up to date by following [@apiverveHQ](https://twitter.com/apiverveHQ) on Twitter.

---

## Legal

All usage of the APIVerve website, API, and services is subject to the [APIVerve Terms of Service](https://apiverve.com/terms?utm_source=npm&utm_medium=referral&utm_content=readme) and [Privacy Policy](https://apiverve.com/privacy?utm_source=npm&utm_medium=referral&utm_content=readme).

---

## License
Licensed under the MIT License (MIT)

Copyright (&copy;) 2026 APIVerve, and EvlarSoft LLC

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
