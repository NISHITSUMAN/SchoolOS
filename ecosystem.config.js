module.exports = {
  apps: [
    {
      name: "schoolos-backend",
      cwd: "./backend",
      script: "pnpm",
      args: "start:prod",
    },
    {
      name: "schoolos-frontend",
      cwd: "./frontend",
      script: "pnpm",
      args: "start",
      env: { PORT: 3001 },
    },
  ],
};
