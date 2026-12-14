import { NextResponse, type NextRequest } from "next/server";

const BLOCKED_PATH_PATTERNS = [
  /\.env/i,
  /\.git/i,
  /wp-admin/i,
  /wp-login/i,
  /xmlrpc\.php/i,
  /phpmyadmin/i,
  /phpinfo/i,
  /\.sql$/i,
  /\.\.\//,
];

const BLOCKED_QUERY_PATTERNS = [
  /<script/i,
  /javascript:/i,
  /union\s+select/i,
  /drop\s+table/i,
];

export function middleware(request: NextRequest) {
  const { pathname, search } = request.nextUrl;

  if (BLOCKED_PATH_PATTERNS.some((pattern) => pattern.test(pathname))) {
    return new NextResponse("Forbidden", { status: 403 });
  }

  if (search && BLOCKED_QUERY_PATTERNS.some((pattern) => pattern.test(decodeURIComponent(search)))) {
    return new NextResponse("Forbidden", { status: 403 });
  }

  // CSRF Origin validation for mutating API requests in production
  if (
    process.env.NODE_ENV === "production" &&
    pathname.startsWith("/api/") &&
    request.method !== "GET"
  ) {
    const origin = request.headers.get("origin");
    const host = request.headers.get("host");
    if (origin && host) {
      try {
        const originHost = new URL(origin).host;
        if (originHost !== host) {
          return NextResponse.json(
            { error: "Cross-origin request blocked." },
            { status: 403 }
          );
        }
      } catch {
        return NextResponse.json({ error: "Invalid origin." }, { status: 403 });
      }
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|images/).*)"],
};
