---
title: "Reading Linux file permissions"
description: "A short walkthrough of ownership, permission bits, and what a directory’s execute bit means."
date: 2025-05-18 09:00:00 +0530
category: Linux
tags: [linux, fundamentals, administration]
author: Ajinkya
sample: true
featured: true
last_modified_at: 2025-05-20 10:00:00 +0530
---

## Read the permission string

A permission string displays the file type followed by three groups of permissions. The groups describe access for the owner, group, and everyone else.

```bash
ls -ld .
ls -l README.md
```

### Interpret the three groups

A string such as `-rw-r--r--` describes a regular file. The owner can read and write it. Everyone in the group and everyone else can read it.

## Check directory access

On a directory, execute permission allows traversal. Read permission allows listing entries, while write permission governs changes to those entries in combination with other permissions.

If a file appears readable but opening it fails, inspect each directory along the path as part of the diagnosis.
