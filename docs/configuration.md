# Configuration reference

[README](../README.md)

Server credentials are read from environment variables. `.env.example` lists the expected names with empty credential fields and local example addresses. The application does not automatically load `.env`; supply these variables through the process environment or your development environment's configuration mechanism. Keep local files outside version control.

| Variable | Consumer |
| --- | --- |
| `JWT_SECRET` | Token signing configuration; supply a fresh private value |
| `MONGODB_URI` | Database connection in both existing environment branches |
| `SMTP_HOST`, `SMTP_USER`, `SMTP_PASSWORD` | Mail transport configuration |
| `SMTP_FROM`, `SMTP_BCC` | Sender and optional copy-recipient configuration |
| `KICKBOX_API_KEY` | Email verification client |
| `TIMEZONEDB_API_KEY` | Timezone provider configuration |
| `URLWEB`, `URL`, `URLIMGEMAIL` | Application and message URLs where consumed by this component |
| `PATH_SITEMAP` | Sitemap destination directory where consumed by this component |

The shared example includes the variables used across both backends; consult this component's configuration and controllers for its consumers. Empty credentials are not working defaults. Use isolated example services and synthetic data when preparing a demonstration. This reference does not assert that a runtime demonstration has been validated.
