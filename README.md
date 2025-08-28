# Hyperswarm RPC Ping Example

A simple ping/pong example using Hyperswarm RPC.

## Usage

1. Start the server:
```bash
node server.js
```

The server will output its public key. Copy this key.

2. In another terminal, run the client with the server's public key:
```bash
node client.js <server-public-key>
```

## Example

Terminal 1 (Server):
```bash
$ node server.js
Server listening on: a1b2c3d4e5f6...
Server received: hello from client
```

Terminal 2 (Client):
```bash
$ node client.js a1b2c3d4e5f6...
Connecting to server...
Sending ping: hello from client
Received: pong: hello from client
```

## How it works

- The server listens for RPC connections and responds to 'ping' methods
- The client connects to the server using its public key and sends a ping request
- The server responds with a pong message containing the original ping data