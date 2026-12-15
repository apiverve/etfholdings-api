ETF Holdings API
============

ETF Holdings returns the portfolio an exchange-traded fund reported to the SEC on Form N-PORT: net assets, every position with its value, weight, CUSIP, ISIN, quantity and asset type, plus asset and country allocation and top-10 concentration. Look up by ETF ticker, SEC series id or CIK; unit investment trust ETFs such as SPY are covered.


[![NuGet version](https://img.shields.io/nuget/v/APIVerve.API.ETFHoldings.svg)](https://www.nuget.org/packages/APIVerve.API.ETFHoldings)

This is a .NET wrapper for the [ETF Holdings API](https://apiverve.com/marketplace/etfholdings?utm_source=nuget&utm_medium=referral&utm_content=readme)

---

## Installation

Using the .NET CLI:
```
dotnet add package APIVerve.API.ETFHoldings
```

Using the Package Manager:
```
nuget install APIVerve.API.ETFHoldings
```

Using the Package Manager Console:
```
Install-Package APIVerve.API.ETFHoldings
```

From within Visual Studio:

1. Open the Solution Explorer
2. Right-click on a project within your solution
3. Click on Manage NuGet Packages
4. Click on the Browse tab and search for "APIVerve.API.ETFHoldings"
5. Click on the APIVerve.API.ETFHoldings package, select the appropriate version in the right-tab and click Install

---

## Configuration

Before using the ETF Holdings API client, you have to setup your account and obtain your API Key.
You can get it by signing up at [https://apiverve.com](https://apiverve.com?utm_source=nuget&utm_medium=referral&utm_content=readme)

---

## Quick Start

Here's a simple example to get you started quickly:

```csharp
using System;
using APIVerve.API.ETFHoldings;

class Program
{
    static async Task Main(string[] args)
    {
        // Initialize the API client
        var apiClient = new ETFHoldingsAPIClient("[YOUR_API_KEY]");

        var queryOptions = new ETFHoldingsQueryOptions {
            Ticker = "VOO",
            SeriesId = "S000002839",
            Cik = "884394",
            Limit = 25,
            AssetType = "EC"
        };

        // Make the API call
        try
        {
            var response = await apiClient.ExecuteAsync(queryOptions);

            if (response.Error != null)
            {
                Console.WriteLine($"API Error: {response.Error}");
            }
            else
            {
                Console.WriteLine("Success!");
                // Access response data using the strongly-typed ResponseObj properties
                Console.WriteLine(Newtonsoft.Json.JsonConvert.SerializeObject(response, Newtonsoft.Json.Formatting.Indented));
            }
        }
        catch (Exception ex)
        {
            Console.WriteLine($"Exception: {ex.Message}");
        }
    }
}
```

---

## Usage

The ETF Holdings API documentation is found here: [https://docs.apiverve.com/ref/etfholdings](https://docs.apiverve.com/ref/etfholdings?utm_source=nuget&utm_medium=referral&utm_content=readme).
You can find parameters, example responses, and status codes documented here.

### Setup

###### Authentication
ETF Holdings API uses API Key-based authentication. When you create an instance of the API client, you can pass your API Key as a parameter.

```csharp
// Create an instance of the API client
var apiClient = new ETFHoldingsAPIClient("[YOUR_API_KEY]");
```

---

## Usage Examples

### Basic Usage (Async/Await Pattern - Recommended)

The modern async/await pattern provides the best performance and code readability:

```csharp
using System;
using System.Threading.Tasks;
using APIVerve.API.ETFHoldings;

public class Example
{
    public static async Task Main(string[] args)
    {
        var apiClient = new ETFHoldingsAPIClient("[YOUR_API_KEY]");

        var queryOptions = new ETFHoldingsQueryOptions {
            Ticker = "VOO",
            SeriesId = "S000002839",
            Cik = "884394",
            Limit = 25,
            AssetType = "EC"
        };

        var response = await apiClient.ExecuteAsync(queryOptions);

        if (response.Error != null)
        {
            Console.WriteLine($"Error: {response.Error}");
        }
        else
        {
            Console.WriteLine(Newtonsoft.Json.JsonConvert.SerializeObject(response, Newtonsoft.Json.Formatting.Indented));
        }
    }
}
```

### Synchronous Usage

If you need to use synchronous code, you can use the `Execute` method:

```csharp
using System;
using APIVerve.API.ETFHoldings;

public class Example
{
    public static void Main(string[] args)
    {
        var apiClient = new ETFHoldingsAPIClient("[YOUR_API_KEY]");

        var queryOptions = new ETFHoldingsQueryOptions {
            Ticker = "VOO",
            SeriesId = "S000002839",
            Cik = "884394",
            Limit = 25,
            AssetType = "EC"
        };

        var response = apiClient.Execute(queryOptions);

        if (response.Error != null)
        {
            Console.WriteLine($"Error: {response.Error}");
        }
        else
        {
            Console.WriteLine(Newtonsoft.Json.JsonConvert.SerializeObject(response, Newtonsoft.Json.Formatting.Indented));
        }
    }
}
```

---

## Error Handling

The API client provides comprehensive error handling. Here are some examples:

### Handling API Errors

```csharp
using System;
using System.Threading.Tasks;
using APIVerve.API.ETFHoldings;

public class Example
{
    public static async Task Main(string[] args)
    {
        var apiClient = new ETFHoldingsAPIClient("[YOUR_API_KEY]");

        var queryOptions = new ETFHoldingsQueryOptions {
            Ticker = "VOO",
            SeriesId = "S000002839",
            Cik = "884394",
            Limit = 25,
            AssetType = "EC"
        };

        try
        {
            var response = await apiClient.ExecuteAsync(queryOptions);

            // Check for API-level errors
            if (response.Error != null)
            {
                Console.WriteLine($"API Error: {response.Error}");
                Console.WriteLine($"Status: {response.Status}");
                return;
            }

            // Success - use the data
            Console.WriteLine("Request successful!");
            Console.WriteLine(Newtonsoft.Json.JsonConvert.SerializeObject(response, Newtonsoft.Json.Formatting.Indented));
        }
        catch (ArgumentException ex)
        {
            // Invalid API key or parameters
            Console.WriteLine($"Invalid argument: {ex.Message}");
        }
        catch (System.Net.Http.HttpRequestException ex)
        {
            // Network or HTTP errors
            Console.WriteLine($"Network error: {ex.Message}");
        }
        catch (Exception ex)
        {
            // Other errors
            Console.WriteLine($"Unexpected error: {ex.Message}");
        }
    }
}
```

### Comprehensive Error Handling with Retry Logic

```csharp
using System;
using System.Threading.Tasks;
using APIVerve.API.ETFHoldings;

public class Example
{
    public static async Task Main(string[] args)
    {
        var apiClient = new ETFHoldingsAPIClient("[YOUR_API_KEY]");

        // Configure retry behavior (max 3 retries)
        apiClient.SetMaxRetries(3);        // Retry up to 3 times (default: 0, max: 3)
        apiClient.SetRetryDelay(2000);     // Wait 2 seconds between retries

        var queryOptions = new ETFHoldingsQueryOptions {
            Ticker = "VOO",
            SeriesId = "S000002839",
            Cik = "884394",
            Limit = 25,
            AssetType = "EC"
        };

        try
        {
            var response = await apiClient.ExecuteAsync(queryOptions);

            if (response.Error != null)
            {
                Console.WriteLine($"API Error: {response.Error}");
            }
            else
            {
                Console.WriteLine("Success!");
                Console.WriteLine(Newtonsoft.Json.JsonConvert.SerializeObject(response, Newtonsoft.Json.Formatting.Indented));
            }
        }
        catch (Exception ex)
        {
            Console.WriteLine($"Failed after retries: {ex.Message}");
        }
    }
}
```

---

## Advanced Features

### Custom Headers

Add custom headers to your requests:

```csharp
var apiClient = new ETFHoldingsAPIClient("[YOUR_API_KEY]");

// Add custom headers
apiClient.AddCustomHeader("X-Custom-Header", "custom-value");
apiClient.AddCustomHeader("X-Request-ID", Guid.NewGuid().ToString());

var queryOptions = new ETFHoldingsQueryOptions {
    Ticker = "VOO",
    SeriesId = "S000002839",
    Cik = "884394",
    Limit = 25,
    AssetType = "EC"
};

var response = await apiClient.ExecuteAsync(queryOptions);

// Remove a header
apiClient.RemoveCustomHeader("X-Custom-Header");

// Clear all custom headers
apiClient.ClearCustomHeaders();
```

### Request Logging

Enable logging for debugging:

```csharp
var apiClient = new ETFHoldingsAPIClient("[YOUR_API_KEY]", isDebug: true);

// Or use a custom logger
apiClient.SetLogger(message =>
{
    Console.WriteLine($"[LOG] {DateTime.Now:yyyy-MM-dd HH:mm:ss} - {message}");
});

var queryOptions = new ETFHoldingsQueryOptions {
    Ticker = "VOO",
    SeriesId = "S000002839",
    Cik = "884394",
    Limit = 25,
    AssetType = "EC"
};

var response = await apiClient.ExecuteAsync(queryOptions);
```

### Retry Configuration

Customize retry behavior for failed requests:

```csharp
var apiClient = new ETFHoldingsAPIClient("[YOUR_API_KEY]");

// Set retry options
apiClient.SetMaxRetries(3);           // Retry up to 3 times (default: 0, max: 3)
apiClient.SetRetryDelay(1500);        // Wait 1.5 seconds between retries (default: 1000ms)

var queryOptions = new ETFHoldingsQueryOptions {
    Ticker = "VOO",
    SeriesId = "S000002839",
    Cik = "884394",
    Limit = 25,
    AssetType = "EC"
};

var response = await apiClient.ExecuteAsync(queryOptions);
```

### Dispose Pattern

The API client implements `IDisposable` for proper resource cleanup:

```csharp
var queryOptions = new ETFHoldingsQueryOptions {
    Ticker = "VOO",
    SeriesId = "S000002839",
    Cik = "884394",
    Limit = 25,
    AssetType = "EC"
};

using (var apiClient = new ETFHoldingsAPIClient("[YOUR_API_KEY]"))
{
    var response = await apiClient.ExecuteAsync(queryOptions);
    Console.WriteLine(Newtonsoft.Json.JsonConvert.SerializeObject(response, Newtonsoft.Json.Formatting.Indented));
}
// HttpClient is automatically disposed here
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

Need any assistance? [Get in touch with Customer Support](https://apiverve.com/contact?utm_source=nuget&utm_medium=referral&utm_content=readme).

---

## Updates
Stay up to date by following [@apiverveHQ](https://twitter.com/apiverveHQ) on Twitter.

---

## Legal

All usage of the APIVerve website, API, and services is subject to the [APIVerve Terms of Service](https://apiverve.com/terms?utm_source=nuget&utm_medium=referral&utm_content=readme) and all legal documents and agreements.

---

## License
Licensed under the MIT License (MIT)

Copyright (&copy;) 2026 APIVerve, and EvlarSoft LLC

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.
