import sharp from 'sharp';
import { posts, projects } from '../../lib/posts';
import type { APIRoute } from 'astro';
export async function getStaticPaths() {
  return [...(await posts()), ...(await projects())].map(({ id, data, collection }) => ({
    params: { id },
    props: { title: data.title, collection },
  }));
}
export const GET: APIRoute = async ({ props }) => {
  const lines: string[] = [];
  for (const word of props.title.split(' ')) {
    if (!lines.length || lines.at(-1)!.length + word.length > 24) lines.push(word);
    else lines[lines.length - 1] += ' ' + word;
  }
  const svg = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
<rect width="1200" height="630" fill="#e6efe7"/>
<g font-family="Helvetica Neue,Arial,sans-serif" fill="#284c3c">
<text x="82" y="112" font-size="36">Sayman Rifat  /  ${props.collection === 'work' ? 'Work' : 'Writing'}</text>
${lines.map((line, i) => '<text x="80" y="' + (256 + i * 90) + '" font-size="72" font-weight="bold">' + line.replaceAll('&', '&amp;').replaceAll('<', '&lt;') + '</text>').join('')}
<text x="82" y="556" font-size="32">saymanrifat.com</text></g></svg>`;
  return new Response(new Uint8Array(await sharp(Buffer.from(svg)).png().toBuffer()), {
    headers: { 'Content-Type': 'image/png' },
  });
};
