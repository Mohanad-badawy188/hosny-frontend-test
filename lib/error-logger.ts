/**
 * Error logging utility for production and development
 */

interface ErrorLogData {
  message: string;
  stack?: string;
  url?: string;
  status?: number;
  data?: any;
  timestamp: string;
  environment: string;
}

class ErrorLogger {
  private static instance: ErrorLogger;

  private constructor() {}

  static getInstance(): ErrorLogger {
    if (!ErrorLogger.instance) {
      ErrorLogger.instance = new ErrorLogger();
    }
    return ErrorLogger.instance;
  }

  /**
   * Log error with appropriate level based on environment
   */
  logError(error: Error | any, context?: Record<string, any>): void {
    const errorData: ErrorLogData = {
      message: error?.message || "Unknown error",
      stack: error?.stack,
      url: context?.url,
      status: context?.status,
      data: context?.data,
      timestamp: new Date().toISOString(),
      environment: process.env.NODE_ENV || "unknown",
    };

    if (process.env.NODE_ENV === "development") {
      // In development, log to console with full details
      console.error("🚨 Error Details:", {
        ...errorData,
        context,
        originalError: error,
      });
    } else {
      // In production, you can send to external logging service
      // For now, we'll use a more structured console log
      console.error("Production Error:", JSON.stringify(errorData, null, 2));

      // TODO: Implement external logging service integration
      // Examples: Sentry, LogRocket, DataDog, etc.
      // this.sendToExternalService(errorData);
    }
  }

  /**
   * Log API errors with request context
   */
  logApiError(
    error: any,
    requestContext: {
      url: string;
      method?: string;
      status?: number;
      responseData?: any;
    }
  ): void {
    this.logError(error, {
      type: "API_ERROR",
      ...requestContext,
    });
  }

  /**
   * Log server action errors
   */
  logServerActionError(error: any, actionName: string, input?: any): void {
    this.logError(error, {
      type: "SERVER_ACTION_ERROR",
      actionName,
      input: this.sanitizeInput(input),
    });
  }

  /**
   * Sanitize sensitive data from logs
   */
  private sanitizeInput(input: any): any {
    if (!input || typeof input !== "object") return input;

    const sanitized = { ...input };
    const sensitiveFields = ["password", "token", "otp", "pin", "secret"];

    for (const field of sensitiveFields) {
      if (sanitized[field]) {
        sanitized[field] = "[REDACTED]";
      }
    }

    return sanitized;
  }

  /**
   * Send error to external logging service (implement as needed)
   */
  private sendToExternalService(errorData: ErrorLogData): void {
    // Example implementations:
    // Sentry
    // if (typeof window !== 'undefined' && (window as any).Sentry) {
    //   (window as any).Sentry.captureException(new Error(errorData.message), {
    //     extra: errorData
    //   });
    // }
    // Custom API endpoint
    // fetch('/api/log-error', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json' },
    //   body: JSON.stringify(errorData)
    // }).catch(() => {
    //   // Silently fail if logging service is down
    // });
  }
}

// Export singleton instance
export const errorLogger = ErrorLogger.getInstance();

// Export convenience functions
export const logError = (error: Error | any, context?: Record<string, any>) => {
  errorLogger.logError(error, context);
};

export const logApiError = (
  error: any,
  requestContext: {
    url: string;
    method?: string;
    status?: number;
    responseData?: any;
  }
) => {
  errorLogger.logApiError(error, requestContext);
};

export const logServerActionError = (
  error: any,
  actionName: string,
  input?: any
) => {
  errorLogger.logServerActionError(error, actionName, input);
};
