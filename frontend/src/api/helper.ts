export const buildUrl = (slug: string, version: string = 'v1') => {
  let apiUrl: string;
  switch (version) {
    case 'v1':
      apiUrl = import.meta.env.VITE_API_URL_V1;
      break;
    default:
      throw Error('invalid API version!');
  }

  return `${apiUrl}${slug}`;
};
