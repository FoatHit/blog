---
layout: post
title: "Tracing Reflected XSS Through a Search Workflow"
date: 2026-01-01
categories: [web]
tags: [xss, input-validation, methodology]
description: "A sample research note documenting a reflected XSS verification workflow from input discovery to impact analysis."
comments: false
---

A sample Foathit research note. Replace this content with the final write-up later.

## Summary

The search endpoint reflects user-controlled input into an HTML response without contextual output encoding. A harmless proof of concept confirms script execution in the victim browser.

## Scope

- Endpoint: `/search`
- Parameter: `q`
- Context: HTML body
- Impact: arbitrary JavaScript execution in the application's origin

## Reproduction

Use a local lab or an explicitly authorized target only:

```http
GET /search?q=%3Cscript%3Ealert(document.domain)%3C%2Fscript%3E HTTP/1.1
Host: lab.example
```

Expected result: the payload executes when the response is rendered as HTML.

## Root cause

The application inserts the `q` parameter into the response without HTML-context encoding. Validation alone is insufficient because alternate payloads can bypass deny lists.

## Remediation

- Encode output for its actual rendering context.
- Prefer safe DOM APIs such as `textContent`.
- Apply a restrictive Content Security Policy as defense in depth.
- Add regression tests covering special characters and browser rendering.

## Verification notes

This is demonstration content for the blog scaffold. Replace the host, evidence, screenshots, and remediation details before publication.
