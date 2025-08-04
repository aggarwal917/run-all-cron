const axios = require('axios');

(async () => {
  try {
    const response = await axios.post('crstl-runner-production.up.railway.app/run-all', null, {
      headers: {
        'x-api-key': process.env.RUNNER_API_KEY,
      },
    });
    console.log("✅ Successfully triggered run-all:", response.data);
  } catch (err) {
    console.error("❌ Failed to trigger run-all:", err.response?.data || err.message);
  }
})();