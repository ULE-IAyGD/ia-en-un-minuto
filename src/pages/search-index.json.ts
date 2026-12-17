import type { APIRoute } from 'astro';
import { getListedVideos } from '../utils/content';
import { buildSearchIndex } from '../utils/search-index';

export const prerender = true;

export const GET: APIRoute = async () => {
  const videos = await getListedVideos();
  const index = await buildSearchIndex(videos);

  return new Response(JSON.stringify(index), {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
    },
  });
};
