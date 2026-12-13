import http.server
import socketserver
import os
import sys

PORT = 3000

class CleanURLHandler(http.server.SimpleHTTPRequestHandler):
    def address_string(self):
        # Disable reverse DNS lookup which takes 5+ seconds per request on local Wi-Fi
        return self.client_address[0]

    def log_message(self, format, *args):
        # Fast, clean logging
        sys.stderr.write(f"[{self.log_date_time_string()}] {self.client_address[0]} {format % args}\n")

    def do_GET(self):
        # Strip query parameters for checking file existence
        path_without_query = self.path.split('?')[0]
        full_path = self.translate_path(path_without_query)
        
        # If requested path does not exist as file/dir, check if adding .html exists
        if not os.path.exists(full_path):
            if os.path.exists(full_path + '.html'):
                query_string = ('?' + self.path.split('?', 1)[1]) if '?' in self.path else ''
                self.path = path_without_query + '.html' + query_string
                
        return super().do_GET()

class ThreadedHTTPServer(socketserver.ThreadingMixIn, http.server.HTTPServer):
    daemon_threads = True
    allow_reuse_address = True

if __name__ == '__main__':
    port = int(sys.argv[1]) if len(sys.argv) > 1 else PORT
    with ThreadedHTTPServer(("", port), CleanURLHandler) as httpd:
        print(f"Perfect Laundry server running at http://0.0.0.0:{port}")
        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\nServer stopped.")
