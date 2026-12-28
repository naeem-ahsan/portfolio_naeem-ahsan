import type { APIRoute, GetStaticPaths } from 'astro';
import { getCollection } from 'astro:content';
import sharp from 'sharp';
import { profile } from '../../data/profile';
import { variantName } from '../../data/images';

export const getStaticPaths = (async () => {
  const projects = await getCollection('projects', ({ data }) => !data.draft && !data.placeholder);
  const covers = new Set(projects.map(project => project.data.coverImage));
  const paths = (src: string, widths: number[]) => widths.map(width => ({
    params: { name: variantName(src, width) },
    props: { src, width },
  }));
  return [
    ...paths(profile.portrait, [160, 320]),
    ...Array.from(covers).flatMap(src => src?.startsWith('/images/projects/') ? paths(src, [640, 1280]) : []),
  ];
}) satisfies GetStaticPaths;

export const GET: APIRoute = async ({ props }) => {
  const { src, width } = props;
  const bytes = await sharp('public' + src).resize({ width, withoutEnlargement: true })
    .webp({ quality: 84 }).toBuffer();
  return new Response(new Uint8Array(bytes), { headers: { 'Content-Type': 'image/webp' } });
};
