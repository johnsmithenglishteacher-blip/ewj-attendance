// Makes the EWJ pages installable as phone apps. It stores nothing: every page
// and every piece of data still comes fresh from the internet, so an upload goes
// live straight away and nobody is ever shown an old version.
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',()=>{});
