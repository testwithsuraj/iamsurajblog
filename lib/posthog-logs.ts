import { SeverityNumber, type Logger } from "@opentelemetry/api-logs"
import { OTLPLogExporter } from "@opentelemetry/exporter-logs-otlp-http"
import { resourceFromAttributes } from "@opentelemetry/resources"
import {
  BatchLogRecordProcessor,
  LoggerProvider,
} from "@opentelemetry/sdk-logs"

// Dedicated PostHog logger. Only lines emitted through `logEvent` below are
// exported; the app's existing console/other logging is intentionally untouched.

const SERVICE_NAME = "iamsurajblog"

let loggerProvider: LoggerProvider | null = null
let logger: Logger | null = null
let warnedMissingConfig = false

function getLogger(): Logger | null {
  if (logger) return logger

  const token =
    process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN ||
    process.env.NEXT_PUBLIC_POSTHOG_KEY
  const url = process.env.POSTHOG_LOGS_URL

  if (!token || !url) {
    if (!warnedMissingConfig && process.env.NODE_ENV !== "production") {
      warnedMissingConfig = true
      const missing = !token
        ? "NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN"
        : "POSTHOG_LOGS_URL"
      console.warn(
        `${missing} variable required by PostHog is missing or un-configured, this causes events to be silently missed. This error stops appearing once ${missing} is configured`
      )
    }
    return null
  }

  loggerProvider = new LoggerProvider({
    resource: resourceFromAttributes({ "service.name": SERVICE_NAME }),
    processors: [
      new BatchLogRecordProcessor({
        exporter: new OTLPLogExporter({
          url,
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }),
      }),
    ],
  })
  // Taken from the provider we construct, not the global logs API.
  logger = loggerProvider.getLogger(SERVICE_NAME)
  return logger
}

export type LogLevel = "info" | "warn" | "error"

const SEVERITY: Record<LogLevel, { number: SeverityNumber; text: string }> = {
  info: { number: SeverityNumber.INFO, text: "INFO" },
  warn: { number: SeverityNumber.WARN, text: "WARN" },
  error: { number: SeverityNumber.ERROR, text: "ERROR" },
}

/** Emit a log line to PostHog. Never throws and never waits on delivery. */
export function logEvent(
  level: LogLevel,
  body: string,
  attributes: Record<string, string | number | boolean> = {}
): void {
  try {
    getLogger()?.emit({
      body,
      severityNumber: SEVERITY[level].number,
      severityText: SEVERITY[level].text,
      attributes,
    })
  } catch {
    // Logging must never affect the app's own work.
  }
}

/** Flush batched logs. Call from `after()` in route handlers; errors are swallowed. */
export async function flushLogs(): Promise<void> {
  try {
    await loggerProvider?.forceFlush()
  } catch {
    // Ignore delivery failures.
  }
}
