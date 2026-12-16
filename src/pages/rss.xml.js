import rss from "@astrojs/rss";
import { getPublishedPosts, postUrl } from "../lib/posts";

export async function GET(context) {
  const posts = await getPublishedPosts();
  return rss({
    title: "Le Journal de Brojira",
    description: "Le journal d'un aventurier ludique : actus du jeu de société, sorties attendues, petites présentations, prototypes et jeu de rôle.",
    site: context.site,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.pubDate,
      description: post.data.description,
      link: postUrl(post),
    })),
    customData: `<language>fr</language>`,
  });
}
