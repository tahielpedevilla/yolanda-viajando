import * as contentful from 'contentful'

const cfclient = contentful.createClient({
    // This is the space ID. A space is like a project folder in Contentful terms
    space: '82qbo690ut9d',
    // This is the access token for this space. Normally you get both ID and the token in the Contentful web app
    accessToken: 'l0U6aktmpr3jGqovczHrZHh3q07SLfchGGSSuoL04gs',
  })

export default cfclient