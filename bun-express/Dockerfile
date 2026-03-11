FROM oven/bun:latest
RUN apt-get update && apt-get install -y curl && rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY package.json bun.lockb* ./
RUN bun install
COPY drizzle/ ./drizzle/
COPY src/ ./src/
EXPOSE 3000
CMD ["bun", "run", "src/index.ts"]
