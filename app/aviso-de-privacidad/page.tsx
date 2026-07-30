import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/Logo";

export const metadata: Metadata = {
  title: "Aviso de privacidad — Cotizador Chekkos",
  description:
    "Aviso de Privacidad Integral de Chekkos México para el cotizador en línea (LFPDPPP).",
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
          Aviso de Privacidad Integral
        </h1>
        <p className="mt-2 text-sm text-[var(--color-text-muted)]">
          Última actualización: 30 de julio de 2026
        </p>

        <div className="mt-8 space-y-8 text-[15px] leading-relaxed text-[var(--color-text)]">
          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-[var(--color-primary)]">
              1. Identidad y domicilio del responsable
            </h2>
            <p>
              <strong>Chekkos México</strong> (en adelante &quot;Chekkos&quot;),
              con domicilio en Cristóbal Colón 515, Zona Centro, C.P. 22000,
              Tijuana, Baja California, México, es responsable del tratamiento
              de sus datos personales conforme a lo establecido en la Ley
              Federal de Protección de Datos Personales en Posesión de los
              Particulares (LFPDPPP), su Reglamento y los Lineamientos del
              Aviso de Privacidad.
            </p>
            <p>Para cualquier duda relacionada con la protección de sus datos personales, puede contactarnos en:</p>
            <ul className="list-disc space-y-1 pl-5">
              <li>
                <strong>Correo electrónico:</strong> ventas@chekkosmx.com
              </li>
              <li>
                <strong>Teléfono:</strong> 664 684 2222
              </li>
              <li>
                <strong>WhatsApp:</strong> +52 1 664 855 5275
              </li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-[var(--color-primary)]">
              2. Datos personales que recabamos
            </h2>
            <p>
              A través de nuestro formulario de cotización en
              cotiza.chekkosmx.com recabamos los siguientes datos personales de
              identificación y contacto:
            </p>
            <ul className="list-disc space-y-1 pl-5">
              <li>Nombre completo</li>
              <li>Nombre de la empresa a la que representa</li>
              <li>Número telefónico</li>
              <li>Correo electrónico</li>
            </ul>
            <p>
              Adicionalmente, recabamos información relacionada con su interés
              comercial: tipo de producto solicitado, cantidad estimada,
              presupuesto aproximado y tiempo requerido.
            </p>
            <p>
              <strong>No recabamos datos personales sensibles</strong> a través
              de este formulario.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-[var(--color-primary)]">
              3. Finalidades del tratamiento
            </h2>
            <h3 className="text-base font-semibold">
              Finalidades primarias (necesarias para la relación comercial)
            </h3>
            <p>Sus datos personales serán utilizados para:</p>
            <ul className="list-disc space-y-1 pl-5">
              <li>Atender su solicitud de cotización.</li>
              <li>
                Contactarle por WhatsApp, teléfono o correo electrónico para
                brindar información sobre los productos y servicios solicitados.
              </li>
              <li>
                Elaborar y enviar propuestas comerciales, presupuestos y
                cotizaciones formales.
              </li>
              <li>
                Dar seguimiento a la relación comercial derivada de su
                solicitud.
              </li>
              <li>
                Emitir la facturación correspondiente en caso de concretarse una
                operación.
              </li>
              <li>Cumplir con obligaciones legales y fiscales aplicables.</li>
            </ul>
            <h3 className="text-base font-semibold">
              Finalidades secundarias (no necesarias, requieren su
              consentimiento)
            </h3>
            <p>Con su autorización, también podremos utilizar sus datos para:</p>
            <ul className="list-disc space-y-1 pl-5">
              <li>
                Enviarle información sobre nuevos productos, promociones y
                contenido relevante del sector.
              </li>
              <li>
                Invitarle a eventos, webinars o capacitaciones organizadas por
                Chekkos.
              </li>
              <li>
                Realizar encuestas de satisfacción y estudios de mercado.
              </li>
            </ul>
            <p>
              Si no desea que sus datos sean tratados para estas finalidades
              secundarias, puede manifestarlo en cualquier momento enviando un
              correo a{" "}
              <a
                className="text-[var(--color-primary)] underline"
                href="mailto:privacidad@chekkosmx.com"
              >
                privacidad@chekkosmx.com
              </a>
              . Su negativa no será motivo para negarle los servicios
              solicitados.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-[var(--color-primary)]">
              4. Transferencias de datos
            </h2>
            <p>
              Chekkos podrá transferir sus datos personales, sin requerir su
              consentimiento, en los siguientes casos previstos por el artículo
              37 de la LFPDPPP:
            </p>
            <ul className="list-disc space-y-1 pl-5">
              <li>
                A autoridades competentes cuando sea legalmente requerido.
              </li>
              <li>
                A empresas del mismo grupo corporativo que operen bajo procesos
                y políticas internas equivalentes.
              </li>
              <li>
                A proveedores de servicios que actúen como encargados del
                tratamiento (por ejemplo: plataformas de mensajería, servicios
                de correo electrónico, sistemas de facturación electrónica y
                servicios de logística para envíos), únicamente en la medida
                necesaria para prestarnos su servicio y bajo obligaciones de
                confidencialidad.
              </li>
            </ul>
            <p>
              <strong>
                No comercializamos ni cedemos sus datos personales a terceros
                con fines de mercadotecnia ajena a Chekkos.
              </strong>
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-[var(--color-primary)]">
              5. Derechos ARCO
            </h2>
            <p>Usted tiene derecho a:</p>
            <ul className="list-disc space-y-1 pl-5">
              <li>
                <strong>Acceder</strong> a sus datos personales que poseemos.
              </li>
              <li>
                <strong>Rectificar</strong> su información cuando sea inexacta o
                incompleta.
              </li>
              <li>
                <strong>Cancelar</strong> sus datos cuando considere que no
                están siendo tratados conforme a la ley.
              </li>
              <li>
                <strong>Oponerse</strong> al tratamiento de sus datos para fines
                específicos.
              </li>
            </ul>
            <p>
              Para ejercer estos derechos, envíe una solicitud a{" "}
              <strong>privacidad@chekkosmx.com</strong> con la siguiente
              información:
            </p>
            <ul className="list-disc space-y-1 pl-5">
              <li>Nombre completo y medio para recibir notificaciones.</li>
              <li>
                Documento que acredite su identidad (INE, pasaporte o
                equivalente).
              </li>
              <li>
                Descripción clara y precisa del derecho que desea ejercer.
              </li>
              <li>
                Cualquier documento que facilite la localización de sus datos.
              </li>
            </ul>
            <p>
              Chekkos responderá su solicitud en un plazo máximo de 20 días
              hábiles conforme a lo establecido en la LFPDPPP.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-[var(--color-primary)]">
              6. Revocación del consentimiento
            </h2>
            <p>
              En cualquier momento puede revocar el consentimiento que nos ha
              otorgado para el tratamiento de sus datos personales, enviando una
              solicitud a privacidad@chekkosmx.com. Es importante señalar que
              la revocación puede implicar que no podamos continuar atendiendo
              su solicitud comercial.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-[var(--color-primary)]">
              7. Limitación del uso o divulgación
            </h2>
            <p>
              Puede solicitar la limitación del uso o divulgación de sus datos
              personales enviando un correo a privacidad@chekkosmx.com.
              Adicionalmente, puede inscribirse en el Registro Público para
              Evitar Publicidad (REPEP) de la Procuraduría Federal del Consumidor
              (PROFECO) para dejar de recibir publicidad.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-[var(--color-primary)]">
              8. Uso de cookies y tecnologías de rastreo
            </h2>
            <p>
              El sitio cotiza.chekkosmx.com puede utilizar cookies técnicas
              necesarias para el funcionamiento del formulario. No utilizamos
              cookies de terceros con fines publicitarios ni de perfilamiento en
              esta página. Los datos que usted proporcione en el formulario
              únicamente se envían al equipo comercial de Chekkos y no se
              almacenan en bases de datos externas.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-[var(--color-primary)]">
              9. Medidas de seguridad
            </h2>
            <p>
              Chekkos implementa medidas de seguridad administrativas, técnicas
              y físicas razonables para proteger sus datos personales contra
              daño, pérdida, alteración, destrucción o uso, acceso o
              tratamiento no autorizados.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-[var(--color-primary)]">
              10. Modificaciones al Aviso de Privacidad
            </h2>
            <p>
              Este Aviso de Privacidad puede sufrir modificaciones, cambios o
              actualizaciones derivadas de nuevos requerimientos legales o de
              las prácticas de negocio de Chekkos. Cualquier modificación será
              publicada en cotiza.chekkosmx.com/aviso-de-privacidad, señalando
              la fecha de última actualización al inicio del documento.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-semibold text-[var(--color-primary)]">
              11. Autoridad reguladora
            </h2>
            <p>
              Si considera que su derecho a la protección de datos personales ha
              sido vulnerado, puede acudir al{" "}
              <strong>
                Instituto Nacional de Transparencia, Acceso a la Información y
                Protección de Datos Personales (INAI)
              </strong>{" "}
              — o al organismo garante que en su momento lo sustituya — para
              presentar la denuncia correspondiente.
            </p>
            <p>
              Sitio web:{" "}
              <a
                className="text-[var(--color-primary)] underline"
                href="https://www.inai.org.mx"
                target="_blank"
                rel="noreferrer"
              >
                www.inai.org.mx
              </a>
            </p>
          </section>

          <p className="border-t border-[var(--color-border)] pt-6 text-sm italic text-[var(--color-text-muted)]">
            Al aceptar este Aviso de Privacidad y enviar el formulario, usted
            manifiesta haber leído, entendido y otorgado su consentimiento para
            el tratamiento de sus datos personales conforme a lo aquí descrito.
          </p>
        </div>
      </article>
    </main>
  );
}
