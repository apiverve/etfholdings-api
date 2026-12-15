/**
 * ETF Holdings API - Basic Usage Example
 *
 * This example demonstrates the basic usage of the ETF Holdings API.
 * API Documentation: https://docs.apiverve.com/ref/etfholdings
 */

const API_KEY = process.env.APIVERVE_API_KEY || 'YOUR_API_KEY_HERE';
const API_URL = 'https://api.apiverve.com/v1/etfholdings';

/**
 * Make a GET request to the ETF Holdings API
 */
async function callETFHoldingsAPI() {
  try {
    // Query parameters
    const params &#x3D; new URLSearchParams({
            ticker: &#x27;VOO&#x27;,
            seriesId: &#x27;S000002839&#x27;,
            cik: &#x27;884394&#x27;
        });

    const response = await fetch(`${API_URL}?${params}`, {
      method: 'GET',
      headers: {
        'x-api-key': API_KEY
      }
    });

    // Check if response is successful
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    // Check API response status
    if (data.status === 'ok') {
      console.log('✓ Success!');
      console.log('Response data:', data.data);
      return data.data;
    } else {
      console.error('✗ API Error:', data.error || 'Unknown error');
      return null;
    }

  } catch (error) {
    console.error('✗ Request failed:', error.message);
    return null;
  }
}

// Run the example
callETFHoldingsAPI()
  .then(result => {
    if (result) {
      console.log('\n📊 Final Result:');
      console.log(JSON.stringify(result, null, 2));
    }
  });
