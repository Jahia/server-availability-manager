---
server-availability-manager: patch
---

Fixed the health check so it no longer logs a Support Tools access warning when the caller has no Support Tools access. The result of the RenderingChain health check probe no longer depends on Support Tools being installed or on the Support Tools access of the caller.
