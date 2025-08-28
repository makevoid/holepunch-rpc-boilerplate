const RPC = require('@hyperswarm/rpc')

async function main() {
  const rpc = new RPC()
  
  const server = rpc.createServer()
  await server.listen()
  
  server.respond('ping', (req) => {
    const message = req.toString()
    console.log(`Server received: ${message}`)
    return Buffer.from(`pong: ${message}`)
  })
  
  console.log('Server listening on:', server.publicKey.toString('hex'))
  
  process.on('SIGINT', async () => {
    console.log('\nShutting down server...')
    await server.close()
    await rpc.destroy()
    process.exit(0)
  })
}

main().catch(console.error)