# CapeTown Restaurant Device SDK

The CapeTown server-selection screen is an installable Progressive Web App (PWA). Install it on each restaurant tablet or phone so staff can open it from the device home screen.

## Device installation

- Android / Chrome: open `/server.html`, choose **Install app** (or Chrome menu → Install app).
- Windows / Edge or Chrome: open `/server.html`, choose **Install app** (or browser menu → Install CapeTown).
- iPad / iPhone: open `/server.html` in Safari → Share → Add to Home Screen.

The app uses the existing CapeTown service worker and server web manifest. It needs an internet connection to load the active staff list and submit feedback; the app shell itself is cached for faster reopening.

## Browser SDK

Load `/CapeTown-device-sdk.js` and create a device client:

```html
<script src="/CapeTown-device-sdk.js"></script>
<script>
  const device = CapeTownDeviceSDK.create({
    apiBase: '/api'
  });

  const servers = await device.getActiveServers();
  // After a staff member is selected:
  device.prepareCustomerSession({ serverId: servers[0].id });
</script>
```

Available methods:

- `getActiveServers()` — returns active restaurant servers.
- `prepareCustomerSession({ serverId, tableNumber? })` — opens the customer feedback screen with that server assigned.
- `registerServiceWorker()` — registers the installable/offline app shell.
- `isInstalled()` — detects standalone display mode.
- `onInstallAvailable(callback)` — notifies when the browser exposes its install prompt.
- `install()` — triggers the browser install prompt where supported, or returns platform guidance.

The customer feedback flow returns shared restaurant devices to `/server.html` after a completed review, so the next staff member must select their own name.
