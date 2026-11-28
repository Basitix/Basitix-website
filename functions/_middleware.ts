interface PagesContext {
  request: Request;
  next: () => Promise<Response>;
}

function chooseLocale(acceptLanguage: string | null): 'ar' | 'en' {
  if (!acceptLanguage) return 'ar';

  const ranked = acceptLanguage
    .split(',')
    .map((part) => {
      const [rawTag, ...params] = part.trim().split(';');
      const tag = rawTag.toLowerCase();
      const qParam = params.find((p) => p.trim().startsWith('q='));
      const q = qParam ? Number.parseFloat(qParam.trim().slice(2)) : 1;
      return { tag, q: Number.isFinite(q) ? q : 0 };
    })
    .sort((a, b) => b.q - a.q);

  for (const item of ranked) {
    if (item.tag.startsWith('ar')) return 'ar';
    if (item.tag.startsWith('en')) return 'en';
  }

  return 'ar';
}

export async function onRequest(context: PagesContext): Promise<Response> {
  const url = new URL(context.request.url);

  if (url.pathname === '/') {
    const locale = chooseLocale(context.request.headers.get('Accept-Language'));
    return new Response(null, {
      status: 302,
      headers: {
        Location: `/${locale}/`,
        Vary: 'Accept-Language',
        'Cache-Control': 'no-store',
      },
    });
  }

  return context.next();
}
