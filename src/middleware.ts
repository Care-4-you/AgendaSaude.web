import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const blockIfAuthenticated = [
  "/signin",
  "/register-paciente",
  "/register-clinic"
];

const validRoutes = [
  "/",
  "/signin",
  "/register-paciente",
  "/register-clinic",
  "/register-doctor",
  "/password",
  "/mapa",
  "/agendamento",
  "/dashboard",
  "/sobre-nos",
  "/my-account",
  "/my-account/email-and-password",
  "/artigo",
  "/nossos-servicos"
];

export function middleware(req: NextRequest) {
  // Em middleware o next/headers (getServerAuth) não é suportado,
  // então os cookies são lidos diretamente de req.cookies.
  const token = req.cookies.get("@Saude:token")?.value;
  const userCookie = req.cookies.get("@Saude:user")?.value;
  const { pathname } = req.nextUrl;

  const isPasswordPath = pathname.startsWith("/password");
  const isProtected = blockIfAuthenticated.includes(pathname) || isPasswordPath;

  if (token && isProtected) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  const isKnownRoute = validRoutes.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`)
  );

  if (!isKnownRoute) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  // === Agendar consulta é um fluxo do paciente autenticado === //
  if (pathname.startsWith("/agendamento")) {
    if (!token) {
      return NextResponse.redirect(new URL("/signin", req.url));
    }

    try {
      const user = userCookie ? JSON.parse(userCookie) : null;

      if (!user) {
        return NextResponse.redirect(new URL("/signin", req.url));
      }

      if (user.role !== "paciente") {
        return NextResponse.redirect(new URL("/dashboard", req.url));
      }
    } catch (err) {
      console.error("Erro ao verificar token:", err);
      return NextResponse.redirect(new URL("/signin", req.url));
    }
  }

  // === Proteção para rotas do dashboard === //
  if (pathname.startsWith("/dashboard")) {
    if (!token) {
      return NextResponse.redirect(new URL("/signin", req.url));
    }

    try {
      const user = userCookie ? JSON.parse(userCookie) : null;

      if (!user) {
        return NextResponse.redirect(new URL("/signin", req.url));
      }

      if (
        (pathname.startsWith("/dashboard/medico") && user.role !== "medico") ||
        (pathname.startsWith("/dashboard/paciente") &&
          user.role !== "paciente") ||
        (pathname.startsWith("/dashboard/clinica") && user.role !== "USER")
      ) {
        return NextResponse.redirect(new URL("/unauthorized", req.url));
      }
    } catch (err) {
      console.error("Erro ao verificar token:", err);
      return NextResponse.redirect(new URL("/signin", req.url));
    }
  }

  return NextResponse.next();
}

// Definir as rotas que o middleware deve verificar
export const config = {
  // static/ são arquivos de public/ (ex.: exames de exemplo) e não passam pela checagem de rotas
  matcher: ["/((?!_next/static|_next/image|favicon.ico|static/).*)"]
};
