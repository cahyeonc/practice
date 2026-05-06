export const getImageUrl = (path: string) =>
  path.startsWith('http') ? path : `http://localhost:8080${path}`
