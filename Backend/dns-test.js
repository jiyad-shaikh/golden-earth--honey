
import dns from "node:dns";

const hostname = "_mongodb._tcp.cluster0.eqwcl6i.mongodb.net";

async function testDNS(label) {
  try {
    const records = await dns.promises.resolveSrv(hostname);

    console.log(`\n${label}: SUCCESS`);
    console.log(records);
  } catch (error) {
    console.log(`\n${label}: FAILED`);
    console.log(error.code, error.message);
  }
}

// Test 1: Default DNS
await testDNS("Default Node DNS");

// Test 2: Public DNS
dns.setServers(["1.1.1.1", "8.8.8.8"]);

await testDNS("Cloudflare / Google DNS");
