import { createMcpExpressApp } from '@modelcontextprotocol/sdk/server/express.js'
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js'
import { createServer, hooksData } from './server.js'

interface CliOptions {
  mode: 'stdio' | 'http'
  port: number
  host: string
}

function parseArgs(argv: string[]): CliOptions {
  const opts: CliOptions = {
    mode: 'stdio',
    port: Number(process.env.PORT ?? 3000),
    host: process.env.HOST ?? '127.0.0.1',
  }
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i]
    if (arg === '--http') {
      opts.mode = 'http'
      const next = argv[i + 1]
      if (next && /^\d+$/.test(next)) {
        opts.port = Number(next)
        i++
      }
    }
    else if (arg === '--port') {
      opts.port = Number(argv[++i])
    }
    else if (arg === '--host') {
      opts.host = argv[++i]
    }
    else if (arg === '--help' || arg === '-h') {
      printHelp()
      process.exit(0)
    }
    else if (arg === '--version' || arg === '-v') {
      process.stdout.write(`@reactuses/mcp v${__PKG_VERSION__}\n`)
      process.exit(0)
    }
  }
  return opts
}

function printHelp() {
  process.stdout.write(`@reactuses/mcp v${__PKG_VERSION__}

MCP server for the ReactUse React Hooks library.

USAGE
  reactuses-mcp                  # stdio (default)
  reactuses-mcp --http [port]    # Streamable HTTP, default port 3000
  reactuses-mcp --port 8080      # set HTTP port explicitly
  reactuses-mcp --host 0.0.0.0   # bind HTTP host (default 127.0.0.1)

ENV
  PORT, HOST    same as --port, --host

LINKS
  Docs: https://reactuse.com
  Repo: https://github.com/childrentime/reactuse
`)
}

async function startStdio() {
  const server = createServer()
  const transport = new StdioServerTransport()
  await server.connect(transport)
  process.stderr.write(`@reactuses/mcp v${__PKG_VERSION__} running on stdio\n`)
}

async function startHttp(opts: CliOptions) {
  const app = createMcpExpressApp({ host: opts.host })

  app.post('/mcp', async (req, res) => {
    const server = createServer()
    const transport = new StreamableHTTPServerTransport({
      sessionIdGenerator: undefined,
      enableJsonResponse: true,
    })

    let closed = false
    const cleanup = () => {
      if (closed)
        return
      closed = true
      void transport.close().catch(() => {})
      void server.close().catch(() => {})
    }

    res.once('close', cleanup)

    try {
      await server.connect(transport)
      await transport.handleRequest(req, res, req.body)
    }
    catch (err) {
      process.stderr.write(`HTTP error: ${err instanceof Error ? err.stack : String(err)}\n`)
      if (!res.headersSent) {
        res.status(500).json({
          jsonrpc: '2.0',
          error: { code: -32603, message: 'Internal server error' },
          id: null,
        })
      }
      cleanup()
    }
  })

  app.get('/mcp', (_req, res) => {
    res.status(405).set('Allow', 'POST').send('Method Not Allowed')
  })

  app.delete('/mcp', (_req, res) => {
    res.status(405).set('Allow', 'POST').send('Method Not Allowed')
  })

  app.get('/healthz', (_req, res) => {
    res.json({ ok: true, version: __PKG_VERSION__, hooks: hooksData.all.length })
  })

  app.listen(opts.port, opts.host, () => {
    process.stderr.write(`@reactuses/mcp v${__PKG_VERSION__} listening on http://${opts.host}:${opts.port}/mcp\n`)
  })
}

async function main() {
  const opts = parseArgs(process.argv.slice(2))
  if (opts.mode === 'http')
    await startHttp(opts)
  else
    await startStdio()
}

main().catch(err => {
  process.stderr.write(`Fatal: ${err instanceof Error ? err.stack : String(err)}\n`)
  process.exit(1)
})
