# Signaling Server

A WebRTC signaling server for real-time peer-to-peer communication.

## Overview

This server facilitates the exchange of signaling data between WebRTC peers, enabling direct communication setup without routing media through the server.

## Features

- WebSocket-based signaling
- Peer connection management
- Room-based communication
- Lightweight and efficient

## Installation

```bash
npm install
```

## Usage

```bash
npm start
```

The server will start on the configured port (default: 3000).

## API

The server handles WebSocket connections for:
- Offer/Answer exchange
- ICE candidate sharing
- Room management
- Peer discovery

## Dependencies

- WebSocket library for real-time communication
- Node.js runtime environment