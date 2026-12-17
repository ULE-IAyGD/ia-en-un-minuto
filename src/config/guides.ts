export interface Guide {
  id: string;
  title: string;
  description: string;
  url: string | null;
}

export const guides: Guide[] = [];

export function getGuide(id: string): Guide | undefined {
  return guides.find((guide) => guide.id === id);
}
