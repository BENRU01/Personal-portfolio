# Personal portfolio

The public portfolio is a static React site. It reads its content from
frontend/src/portfolioData.js and does not need a database or API server.

## Edit portfolio content

Change the profile, skills, tools, interests, education, experience, projects,
certificates, and goal in frontend/src/portfolioData.js. Add local images under
frontend/public/images and refer to them with paths such as /images/profile.jpg.

The contact form opens the visitor's email app with a prefilled message, so it
does not submit data to a server.

## Run and publish

- Install dependencies with **npm install**.
- Start the local site with **npm run dev**.
- Create the production site with **npm run build**.

The production site is generated in static-dist/. Upload the contents of that
folder to a static host such as GitHub Pages, Netlify, or Cloudflare Pages.

The legacy backend folders remain in the repository, but the public portfolio
does not use them.
