        # mono-crud-polyglot-all

        Polyglot CRUD monorepo — 11 services sharing a single Postgres instance.

        ## Services

        | Service           | Port | Health endpoint |
|-------------------|------|-----------------|
| fastapi            | 9210 | `http://localhost:9210/health` |
| ts-express         | 9211 | `http://localhost:9211/health` |
| js-express         | 9212 | `http://localhost:9212/health` |
| bun-express        | 9213 | `http://localhost:9213/health` |
| kotlin-ktor        | 9214 | `http://localhost:9214/health` |
| java-spring        | 9215 | `http://localhost:9215/health` |
| ruby-rails         | 9216 | `http://localhost:9216/health` |
| go-gin             | 9217 | `http://localhost:9217/health` |
| rust-axum          | 9218 | `http://localhost:9218/health` |
| csharp-aspnet      | 9219 | `http://localhost:9219/health` |
| cpp-crow           | 9220 | `http://localhost:9220/health` |

        ## Run

        ```bash
        docker compose up --build
        ```

        ## Verify

        ```bash
        curl http://localhost:9210/health &&   curl http://localhost:9211/health &&   curl http://localhost:9212/health &&   curl http://localhost:9213/health &&   curl http://localhost:9214/health &&   curl http://localhost:9215/health &&   curl http://localhost:9216/health &&   curl http://localhost:9217/health &&   curl http://localhost:9218/health &&   curl http://localhost:9219/health &&   curl http://localhost:9220/health
        ```
