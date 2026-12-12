---
title: Incyte Studios
description: Software Developer on the Spyglass app team in Edmond, OK.
---

# Incyte Studios

## Contact Info
Incyte Studios
412 NW 147th Ter, Edmond, OK 73013
(833) 446-2983

## Role
Software Developer

## Description
Worked in a small team that mainly focused on building the app Spyglass.

Incyte mostly does software contracting for Summit ESP (which was acquired by Halliburton)

I was laid off in September 2026 after the Strait of Hormuz closure. No one was building new oil wells while the straight was closed so Halliburton pulled the plug on our contract.

## Stack
Vue 3 + Typescript + Vite
Primevue, SCSS
Hasura GraphQL API
URQL GraphQL Client
Okta Auth
Nuxt + Nuxt UI
GraphQL Codegen
PostgreSQL
Python + Falcon
AWS Fargate
Docker Compose
Github Actions
Nx Monorepo


## Projects

### Spyglass
- Web application that could simulate all parts of an oil well using different component parts
- Worked with Petroleum engineers to ensure the math was correct in our simulations
- Primarily used by Halliburton oil well salesmen to spec parts for clients potential wells
- Offline first functionality! App would work as well offline or online. 
- Data could be saved locally while offline and saved to the servers when data is restored completely seamlessly to the user

### Spyglass Lib & Verification App
- It was decided we should extract the calculation engine from Spyglass and bundle it under its own installable npm library package 
- We would build a companion web app where you could verify the calculations do not have any breaking changes when new features get added

## Accomplishments

I was brought in at the very early stages of Spyglass where most of the design decisions were not made yet.
It was my insistence that we switch to typescript and vue 3 beta that ended up saving us lots of potential headache had we not.

I championed a few parts of Spyglass
### URQL GraphQL Client with custom offline support
- I created custom exchanges that would cache updates locally in IndexedDB and send them out when connection is restored
- I created a conflict resolution system that would let the user choose which data is the correct one
- Offline saves were optimistically updated so the user would not notice a difference whether online or off

### GraphQL Code Generation
- I created the scripts and tools to create typescript operation and type definitions by examining the introspected schema
- This kept the GraphQL schema as the source of data truth and all gql and ts files would use types generated from the codegen

### Spyglass Lite
- We wanted to create a stripped down version of spyglass without proprietary information that could be used on public facing sales site
- This was a solo project I worked on
- Set up a custom authentication process where they would build their well and save under a generic user. Their info would be forwarded to salesforce agents.  If they bought into the ecosystem they would make a login and would attach the well they built to their new user.
- Updated falcon python api to support this functionality

### Spyglass Auth & SK Login Service Integration
- Set up authentication scheme for URQL client to automatically start login process if credentials are missing or expired.
- Worked on falcon python api to enable oauth login flow from okta, while getting user information from sk login service, attaching it into the payload that goes back to the frontend with extended user information


### Alert System
- I created the system that would track potential issues with the current configuration of components
- Different levels of severity for warnings vs incompatible configurations

### Lib Bundler
- Set up the vite configuration to allow our independent calculations library able to be exported and npm installed into any project
- Created pipeline to publish updated libraries with automated versioning and changelogs to private github npm registry

### Nx Monorepo
- Configured the implementation of Nx monorepo
- Had around 6 sub-repos with complicated dependency graph that Nx was able to build in the correct order
