/**
 * Basic Example - ETF Holdings API
 *
 * This example demonstrates how to use the ETF Holdings API.
 * Make sure to set your API key in the .env file or replace '[YOUR_API_KEY]' below.
 */

require('dotenv').config();
const etfholdingsAPI = require('../index.js');

// Initialize the API client
const api = new etfholdingsAPI({
    api_key: process.env.API_KEY || '[YOUR_API_KEY]'
});

// Example query
var query = {
  ticker: "VOO",
  seriesId: "S000002839",
  cik: "884394",
  limit: 25,
  assetType: "EC"
};

// Make the API request using callback
console.log('Making request to ETF Holdings API...\n');

api.execute(query, function (error, data) {
    if (error) {
        console.error('Error occurred:');
        if (error.error) {
            console.error('Message:', error.error);
            console.error('Status:', error.status);
        } else {
            console.error(JSON.stringify(error, null, 2));
        }
        return;
    }

    console.log('Response:');
    console.log(JSON.stringify(data, null, 2));
});
