import cfclient from "@/contentful_config";

export async function getConsultancesBasicInfo() {
  const { items } = await cfclient.getEntries({
    content_type: "consultancies",
    select:
      "fields.description,fields.title,fields.iconAlias,fields.order,fields.id",
    order: "fields.order",
    limit: 3,
  });

  return items;
}

export async function getConsultances() {
  const { items } = await cfclient.getEntries({
    content_type: "consultancies",
    select: "fields",
    order: "fields.order",
    limit: 3,
  });

  return items;
}

export async function getLatestArticles(limit) {
  const { items } = await cfclient.getEntries({
    content_type: "blog",
    select: "fields.title,fields.tags,fields.date,fields.thumbnail,fields.url",
    order: "fields.date",
    limit,
  });

  return items;
}

export async function getLatestTestimonials(limit) {
  const { items } = await cfclient.getEntries({
    content_type: "reviews",
    select: "fields.testimonial,fields.author,fields.country",
    limit,
  });

  return items;
}

export async function getMoreTestimonials(limit, offset) {
  const { items, total } = await cfclient.getEntries({
    content_type: "reviews",
    select: "fields.testimonial,fields.author,fields.country",
    limit,
    skip: offset,
  });

  return { items, total };
}

export async function getBlogArticle(url) {
  const {
    items: [blogArticle],
  } = await cfclient.getEntries({
    content_type: "blog",
    ["fields.url"]: url,
    select: "fields",
  });

  return blogArticle;
}
