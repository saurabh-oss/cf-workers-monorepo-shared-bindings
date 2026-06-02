export function logRequest(kind: string, url: URL) {
  console.log(`[${kind}] ${url.pathname}`);
}
