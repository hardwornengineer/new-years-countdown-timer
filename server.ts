import index from "./index.html";

Bun.serve({
  port: 3030,
  routes: {
    "/": index,
  },
  development: {
    hmr: true,
    console: true,
  },
});

console.log("New Year's Countdown running at http://localhost:3030");
