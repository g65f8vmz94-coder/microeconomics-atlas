"""Serve the published static pages and open cloud-backed reading on its public origin."""
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from functools import partial
from pathlib import Path
from urllib.parse import urlsplit, urlunsplit

PUBLIC_SITE = 'course-library-mingze.synb636.chatgpt.site'


class Preview(SimpleHTTPRequestHandler):
    def send_head(self):
        url = urlsplit(self.path)
        if url.path in {'/materials.html', '/reader.html', '/api/materials'} or url.path.startswith('/files/'):
            self.send_response(302)
            self.send_header('Location', urlunsplit(('https', PUBLIC_SITE, url.path, url.query, '')))
            self.end_headers()
            return None
        return super().send_head()


if __name__ == '__main__':
    directory = Path(__file__).resolve().parents[1] / 'dist'
    handler = partial(Preview, directory=str(directory))
    with ThreadingHTTPServer(('127.0.0.1', 4395), handler) as server:
        print('课程书房 http://127.0.0.1:4395/', flush=True)
        server.serve_forever()
