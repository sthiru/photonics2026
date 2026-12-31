This folder holds large static files (e.g. the Souvenir PDF) that are served
directly by the live web server but are NOT tracked by git — GitHub rejects
any single file over 100MB on push, so files here are excluded via
`.gitignore` (see `assets/files/*.pdf`).

Workflow for anything placed here:
1. Save the file directly into this folder (not through Claude's device
   bridge — large files are copied here manually).
2. Upload it to the live server separately via FileZilla, same as any other
   asset under assets/ (host 192.168.36.59, port 22, user photonics2026).
3. Reference it in templates via its normal URL path, e.g.
   /files/photonics-2026-souvenir.pdf — same as how /img/... and /css/...
   already work for everything else under assets/.

This README itself is small and fine to commit to git; only the large
binary files next to it are ignored.
