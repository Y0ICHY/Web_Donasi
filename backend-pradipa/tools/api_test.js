(async () => {
  const base = 'http://localhost:5000';
  const log = console.log;
  function ok(res) { return res.ok ? true : false }

  try {
    log('Registering admin...');
    let res = await fetch(base + '/api/admin/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: 'admin123', email: 'admin01@gmail.com', password: 'Admin01' })
    });
    let data = await res.json().catch(()=>({}));
    log('Register response:', data);

    log('Logging in admin...');
    res = await fetch(base + '/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username: 'admin123', password: 'Admin01' })
    });
    data = await res.json();
    log('Login response:', data);
    const token = data.token;
    if (!token) {
      log('No token received. Stopping.');
      process.exit(1);
    }

    log('Creating sample campaign...');
    res = await fetch(base + '/api/campaigns', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify({ title: 'Campaign Percobaan', description: 'Campaign untuk testing', goal: 1000000, endDate: '2026-12-31', imageUrl: 'https://via.placeholder.com/800x400' })
    });
    const campaign = await res.json();
    log('Create campaign response:', campaign);
    const campaignId = campaign._id || campaign.id || campaign.insertedId;
    if (!campaignId) {
      log('No campaign id returned. Stopping.');
      process.exit(1);
    }

    log('Simulating donation (50.000) via QRIS...');
    res = await fetch(base + '/api/payment', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
      body: JSON.stringify({ campaignId, method: 'Qris', amount: 50000 })
    });
    const paymentResp = await res.json();
    log('Payment response:', paymentResp);

    log('Fetching campaign to verify raised...');
    res = await fetch(base + '/api/campaigns/' + campaignId);
    const updated = await res.json();
    log('Updated campaign:', updated);

    log('Done.');
  } catch (err) {
    console.error('Error in script:', err);
    process.exit(1);
  }
})();
