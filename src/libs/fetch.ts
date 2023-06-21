export const getJwtToken = (): string | false =>
  window.localStorage.getItem('o_a') || false;

export default async function fetchData(
  url: string,
  params: RequestInit = {},
  isNewApi = false,
): Promise<any> {
  const jwt = getJwtToken();

  const headers: HeadersInit = {
        ...params?.headers,
        'Content-Type': 'application/json',
        Authorization: `Bearer ${jwt}`,
        'Accept-Language': 'en',
        credentials: 'include',
      };

  const paramsExtended: RequestInit = {
    ...params,
    headers,
  };
  const res = await fetch(url, paramsExtended);

  if (!res.ok) throw await res.json();

  try {
    return await res.json();
  } catch {
    return {};
  }
}
