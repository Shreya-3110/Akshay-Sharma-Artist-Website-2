import http.server
import socketserver
import sys

PORT = 8000
max_attempts = 10

class MyHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header('Access-Control-Allow-Origin', '*')
        super().end_headers()

MyHTTPRequestHandler.extensions_map.update({
    '.css': 'text/css',
    '.js': 'application/javascript',
    '.html': 'text/html',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.svg': 'image/svg+xml',
    '.webp': 'image/webp'
})

server_started = False
for attempt in range(max_attempts):
    current_port = PORT + attempt
    try:
        # Bind explicitly to 127.0.0.1 to avoid Windows IPv6 resolution issues with "localhost"
        httpd = socketserver.TCPServer(("127.0.0.1", current_port), MyHTTPRequestHandler)
        print(f"\n==============================================")
        print(f"Server successfully started!")
        print(f"Open your browser and go to:")
        print(f"--> http://127.0.0.1:{current_port}/index.html")
        print(f"==============================================\n")
        server_started = True
        httpd.serve_forever()
        break
    except OSError as e:
        # Check if address is in use
        print(f"Port {current_port} is busy, trying next port...")
    except KeyboardInterrupt:
        print("\nStopping server.")
        sys.exit(0)

if not server_started:
    print("Could not start server. All ports in range were busy.")
    sys.exit(1)
