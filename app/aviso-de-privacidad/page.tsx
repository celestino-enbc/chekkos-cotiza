import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/Logo";

export const metadata: Metadata = {
  title: "Aviso de privacidad — Cotizador Chekkos",
  description:
    "Aviso de privacidad del cotizador Chekkos México conforme a la LFPDPPP.",
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <div className="mb-8 flex items-center justify-between gap-4">
        <Logo />
        <Link
          href="/"
          className="text-sm font-medium text-[var(--color-primary)] hover:underline"
        >
          Volver al cotizador
        </Link>
      </div>

      <article className="rounded-3xl border border-[var(--color-border)] bg-white p-6 shadow-[var(--shadow-sm)] sm:p-10">
        <h1 className="font-[family-name:var(--font-display)] text-3xl font-bold text-[var(--color-text)]">
          Aviso de privacidad
        </h1>
        <p className="mt-2 text-sm text-[var(--color-text-muted)]">
          Placeholder — sustituir por el texto legal oficial (LFPDPPP).
        </p>

        <div className="prose prose-slate mt-8 max-w-none space-y-4 text-[var(--color-text)]">
          <section>
            <h2 className="text-xl font-semibold text-[var(--color-primary)]">
              1. Identidad del responsable
            </h2>
            <p>
              [Razón social], con domicilio en [domicilio], es responsable del
              tratamiento de los datos personales que usted proporcione a través
              de cotiza.chekkosmx.com.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-[var(--color-primary)]">
              2. Datos que recabamos
            </h2>
            <p>
              Nombre, empresa, teléfono, correo electrónico y datos de la
              solicitud de cotización (categoría, cantidad, presupuesto y plazo).
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-[var(--color-primary)]">
              3. Finalidades
            </h2>
            <p>
              Atender su solicitud de cotización, contactarle por WhatsApp,
              correo o teléfono, y dar seguimiento comercial a su requerimiento
              B2B.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-[var(--color-primary)]">
              4. Derechos ARCO
            </h2>
            <p>
              Puede ejercer sus derechos de Acceso, Rectificación, Cancelación u
              Oposición escribiendo a [correo de privacidad].
            </p>
          </section>

          <section>
            <h2 className="text-xl font-semibold text-[var(--color-primary)]">
              5. Cambios al aviso
            </h2>
            <p>
              Cualquier modificación a este aviso se publicará en esta misma
              página.
            </p>
          </section>
        </div>
      </article>
    </main>
  );
}
