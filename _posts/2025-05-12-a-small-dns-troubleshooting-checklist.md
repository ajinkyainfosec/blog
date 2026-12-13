---
title: "A small DNS troubleshooting checklist"
description: "A repeatable way to distinguish DNS lookup problems from application and connectivity problems."
date: 2025-05-12 09:00:00 +0530
category: Networking
tags: [dns, fundamentals, troubleshooting]
author: Ajinkya
sample: true
featured: true
---

## Start with the exact name

Record the hostname the application tried to resolve and the error it displayed. Compare that with the hostname in the configuration.

```shell
nslookup example.com
nslookup -type=AAAA example.com
```

## Compare the results

Record which resolver answered and whether the result contains an address. An absent AAAA record may be expected for a service reachable over IPv4.

### Record the context

Include the time, network, and whether a VPN was active. These details make it easier to compare results from different machines.

## Verify the next step

Once the name resolves, check whether the application can connect to the service. Capture connection errors separately from lookup errors.
