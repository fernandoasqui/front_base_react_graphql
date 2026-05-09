export async function protectedLoader() {
  const token = localStorage.getItem('token');

  if (!token) {
    throw new Response('Unauthorized', { status: 401 });
  }

  return null;
}
