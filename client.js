const RPC = require('@hyperswarm/rpc')

async function main() {
  const serverPublicKey = process.argv[2]
  
  if (!serverPublicKey) {
    console.log('Usage: node client.js <server-public-key>')
    console.log('Example: node client.js abc123...')
    process.exit(1)
  }
  
  const rpc = new RPC()
  
  try {
    const publicKeyBuffer = Buffer.from(serverPublicKey, 'hex')
    const client = rpc.connect(publicKeyBuffer)
    
    console.log('Connecting to server...')
    
    const message = 'hello from client'
    console.log(`Sending ping: ${message}`)
    
    const response = await client.request('ping', Buffer.from(message))
    console.log(`Received: ${response.toString()}`)
    
    await client.end()
    await rpc.destroy()
    
  } catch (error) {
    console.error('Error:', error.message)
    await rpc.destroy()
    process.exit(1)
  }
}

main().catch(console.error)