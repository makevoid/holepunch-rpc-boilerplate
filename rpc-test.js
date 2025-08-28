const RPC = require('@hyperswarm/rpc')

async function testRPC() {
  console.log('Starting RPC test...')
  
  // Create RPC instance
  const rpc = new RPC()
  
  // Create and start server
  console.log('1. Creating server...')
  const server = rpc.createServer()
  await server.listen()
  
  server.respond('ping', (req) => {
    const message = req.toString()
    console.log(`   Server received: ${message}`)
    return Buffer.from(`pong: ${message}`)
  })
  
  console.log(`   Server listening on: ${server.publicKey.toString('hex').slice(0, 16)}...`)
  
  // Wait a moment for server to be ready
  await new Promise(resolve => setTimeout(resolve, 100))
  
  // Create client and connect
  console.log('2. Creating client...')
  const client = rpc.connect(server.publicKey)
  
  // Wait for connection
  await new Promise(resolve => setTimeout(resolve, 500))
  
  // Send multiple ping requests
  console.log('3. Sending ping requests...')
  
  try {
    const messages = ['hello world', 'test message', 'final ping']
    
    for (let i = 0; i < messages.length; i++) {
      const message = messages[i]
      console.log(`   Sending ping ${i + 1}: ${message}`)
      
      const response = await client.request('ping', Buffer.from(message))
      console.log(`   Received: ${response.toString()}`)
      
      // Small delay between requests
      await new Promise(resolve => setTimeout(resolve, 100))
    }
    
    console.log('4. Test completed successfully!')
    
  } catch (error) {
    console.error('Error during test:', error.message)
  }
  
  // Cleanup
  console.log('5. Cleaning up...')
  await client.end()
  await server.close()
  await rpc.destroy()
  
  console.log('Test finished.')
}

// Run the test
testRPC().catch(console.error)