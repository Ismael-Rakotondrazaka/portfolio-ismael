/** The project id doubles as the slug of its page. */
export const projectRoute = (id: string) => ({
  name: 'projects-slug' as const,
  params: { slug: id },
});
