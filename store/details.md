## What the module provides

The module extends the GraphQL API of Jahia with functions for server management and server health.
Its core features are:

- the list of the critical background tasks that are running;
- the shutdown of the server;
- the status of the health check probes.

## Where the health check answers

Once the module is started, the health check answers in two places:

| Access | Address |
| --- | --- |
| Servlet | `/modules/healthcheck` |
| GraphQL query | `admin { jahia { healthCheck } }` |

## Reference documentation

The
[monitoring page of the Jahia Academy](https://academy.jahia.com/documentation/jahia-cms/jahia-8.2/system-administrator/monitoring-your-jahia-servers)
is the reference of the module. It describes the probes, their severity and their configuration.
