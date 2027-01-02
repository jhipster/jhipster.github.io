const NPM_SEARCH_URL = 'https://registry.npmjs.org/-/v1/search';

async function fetchPartModules(url: string) {
  const res = await fetch(url);
  const data = await res.json();

  return data;
}

export async function fetchModules() {
  const modulesList = await Promise.all([
    fetchPartModules(
      `${NPM_SEARCH_URL}?text=keywords:jhipster-blueprint&size=250`,
    ),
    fetchPartModules(
      `${NPM_SEARCH_URL}?text=keywords:jhipster-module&size=250`,
    ),
  ]);

  const allObjects = modulesList.flatMap((list) => list.objects ?? []);

  // A package can have both keywords, so keep only one entry per name
  const objects = [
    ...new Map(allObjects.map((item) => [item.package.name, item])).values(),
  ];

  objects.sort(
    (a: any, b: any) => Date.parse(b.package.date) - Date.parse(a.package.date),
  );

  return {
    objects,
    total: objects.length,
    time: modulesList[0].time,
  };
}
