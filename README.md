# ShadowGroups

Group management platform with encrypted membership and activities. Groups operate confidentially.

## Overview

ShadowGroups enables group management where membership and activities remain encrypted.

## Features

- Encrypted group creation
- Private membership management
- Confidential group activities
- Encrypted group discussions
- Private event organization
- Public decryption for members

## Setup

```bash
npm install
npm run compile
npm run deploy
```

## Structure

```
ShadowGroups/
├── groups/
│   ├── GroupPlatform.sol
│   ├── MembershipManager.sol
│   └── ActivityTracker.sol
├── deploy/
├── test/
└── app/
```

## Contracts

- **GroupPlatform** - Main group platform
- **MembershipManager** - Encrypted membership
- **ActivityTracker** - Private activity tracking

## Tech

- Zama FHEVM v0.9
- Hardhat
- React

MIT


