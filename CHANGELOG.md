# server-availability-manager Changelog

## 0.1.0

### New Features

* Added a health check probe that reports a module whose internal components failed to start. A module can be reported as started while a component inside it never ran, and no probe covered that state before.

### Bug Fixes

* Added maven.jahia.com to the Maven repositories server-availability-manager uses to download its dependencies.

* Fixed the health check so it no longer logs a Support Tools access warning when the caller has no Support Tools access. The result of the RenderingChain health check probe no longer depends on Support Tools being installed or on the Support Tools access of the caller.

* Fixed the Health check endpoint authorization to work reliably under all security profiles.

* Fixed the JahiaErrors health check probe reporting errors for log lines that only mention the word ERROR, such as the startup lines of the request-safety-patch module.

* A configuration change now updates the probes registry and the health check servlet in place. Before, the change restarted both, so while the restart was in progress the health check could report no probes and the `/healthcheck` endpoint could answer 404.

* Restricted caching of the server health check response so each call is answered by the server, not from a cache.

* Fixed the health check response when a probe message carries a non-ASCII character. The response was cut short, and the character itself was corrupted.
