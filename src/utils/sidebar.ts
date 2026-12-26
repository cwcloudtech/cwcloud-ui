function convertSlugToUrl(slug: string | undefined, parameters: {}) {
  let url = slug;
  Object.entries(parameters).forEach(([key, value]) => {
    url = url!.replace(`:${key}`, String(value));
  });
  return url;
}

export  { convertSlugToUrl };
