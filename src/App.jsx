
import './App.css'

function App() {

  return (
    <>
  <nav className="fixed top-0 w-full z-50 bg-white/90 dark:bg-slate-950/90 backdrop-blur-md border-b border-[#E9ECEF] dark:border-slate-800 transition-all duration-200">
    <div className="flex justify-between items-center px-8 h-20 max-w-7xl mx-auto w-full">
      <div className="text-xl font-bold text-[#0E4B5A] dark:text-teal-100 font-['Manrope'] tracking-tight">
        PsychologyTech
      </div>
      <div className="hidden md:flex gap-6 font-['Manrope'] text-sm tracking-tight font-medium">
        <a
          className="text-slate-600 dark:text-slate-400 hover:text-[#0E4B5A] dark:hover:text-teal-200 hover:bg-slate-50 dark:hover:bg-slate-900 transition-all duration-200 py-2 px-3 rounded-DEFAULT"
          href="#"
        >
          Home
        </a>
        <a
          className="text-[#0E4B5A] dark:text-teal-400 border-b-2 border-[#0E4B5A] pb-1 py-2 px-3 hover:bg-slate-50 dark:hover:bg-slate-900 transition-all duration-200 rounded-DEFAULT"
          href="#"
        >
          Services
        </a>
        <a
          className="text-slate-600 dark:text-slate-400 hover:text-[#0E4B5A] dark:hover:text-teal-200 hover:bg-slate-50 dark:hover:bg-slate-900 transition-all duration-200 py-2 px-3 rounded-DEFAULT"
          href="#"
        >
          About
        </a>
        <a
          className="text-slate-600 dark:text-slate-400 hover:text-[#0E4B5A] dark:hover:text-teal-200 hover:bg-slate-50 dark:hover:bg-slate-900 transition-all duration-200 py-2 px-3 rounded-DEFAULT"
          href="#"
        >
          Resources
        </a>
        <a
          className="text-slate-600 dark:text-slate-400 hover:text-[#0E4B5A] dark:hover:text-teal-200 hover:bg-slate-50 dark:hover:bg-slate-900 transition-all duration-200 py-2 px-3 rounded-DEFAULT"
          href="#"
        >
          Contact
        </a>
      </div>
      <button className="bg-[#0E4B5A] text-white px-6 py-2 rounded-DEFAULT font-['Manrope'] text-sm tracking-tight font-medium hover:bg-[#00333f] transition-all duration-200 ease-out hidden md:block">
        Book Now
      </button>
      <button className="md:hidden text-[#0E4B5A]">
        <span className="material-symbols-outlined" data-icon="menu">
          menu
        </span>
      </button>
    </div>
  </nav>
  <main>
    <section className="py-section-padding px-gutter max-w-container-max mx-auto text-center">
      <h1 className="font-h1 text-h1 text-primary mb-6">
        Soluciones a medida para profesionales y empresas del sector IT
      </h1>
      <p className="font-body-lg text-body-lg text-on-surface-variant max-w-3xl mx-auto">
        Estrategias basadas en evidencia para optimizar el rendimiento,
        gestionar el estrés tecnológico y construir equipos resilientes en
        entornos de alta exigencia.
      </p>
    </section>
    <section className="py-section-padding px-gutter bg-surface-container-low">
      <div className="max-w-container-max mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-surface border border-outline-variant p-8 rounded-xl hover:shadow-[0_4px_20px_rgba(0,0,0,0.05)] transition-all duration-200 ease-out flex flex-col h-full">
            <div className="w-12 h-12 bg-primary-container text-on-primary-container rounded-lg flex items-center justify-center mb-6">
              <span className="material-symbols-outlined" data-icon="person">
                person
              </span>
            </div>
            <h3 className="font-h3 text-h3 text-primary mb-4">
              Psicoterapia para Profesionales
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant mb-6 flex-grow">
              Atención individual enfocada en el manejo del burnout, la ansiedad
              por rendimiento, el síndrome del impostor y la conciliación en
              roles técnicos y de liderazgo.
            </p>
            <ul className="space-y-3 mb-8">
              <li className="flex items-start gap-3">
                <span
                  className="material-symbols-outlined text-primary text-sm mt-1"
                  data-icon="check"
                >
                  check
                </span>
                <span className="font-body-md text-body-md text-on-surface">
                  Manejo de Burnout
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span
                  className="material-symbols-outlined text-primary text-sm mt-1"
                  data-icon="check"
                >
                  check
                </span>
                <span className="font-body-md text-body-md text-on-surface">
                  Ansiedad de Desempeño
                </span>
              </li>
            </ul>
            <button className="w-full py-3 border border-primary text-primary font-body-md font-semibold rounded-DEFAULT hover:bg-primary hover:text-white transition-colors duration-200">
              Más información
            </button>
          </div>
          {/* Card 2 */}
          <div className="bg-surface border border-outline-variant p-8 rounded-xl hover:shadow-[0_4px_20px_rgba(0,0,0,0.05)] transition-all duration-200 ease-out flex flex-col h-full">
            <div className="w-12 h-12 bg-secondary-container text-on-secondary-container rounded-lg flex items-center justify-center mb-6">
              <span className="material-symbols-outlined" data-icon="groups">
                groups
              </span>
            </div>
            <h3 className="font-h3 text-h3 text-primary mb-4">
              Bienestar para Equipos
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant mb-6 flex-grow">
              Talleres y sesiones grupales diseñadas para mejorar la
              comunicación, la seguridad psicológica y la resolución de
              conflictos en equipos ágiles y distribuidos.
            </p>
            <ul className="space-y-3 mb-8">
              <li className="flex items-start gap-3">
                <span
                  className="material-symbols-outlined text-primary text-sm mt-1"
                  data-icon="check"
                >
                  check
                </span>
                <span className="font-body-md text-body-md text-on-surface">
                  Talleres de Resiliencia
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span
                  className="material-symbols-outlined text-primary text-sm mt-1"
                  data-icon="check"
                >
                  check
                </span>
                <span className="font-body-md text-body-md text-on-surface">
                  Comunicación Asertiva
                </span>
              </li>
            </ul>
            <button className="w-full py-3 border border-primary text-primary font-body-md font-semibold rounded-DEFAULT hover:bg-primary hover:text-white transition-colors duration-200">
              Solicitar propuesta
            </button>
          </div>
          <div className="bg-surface border border-outline-variant p-8 rounded-xl hover:shadow-[0_4px_20px_rgba(0,0,0,0.05)] transition-all duration-200 ease-out flex flex-col h-full">
            <div className="w-12 h-12 bg-tertiary-container text-on-tertiary-container rounded-lg flex items-center justify-center mb-6">
              <span
                className="material-symbols-outlined"
                data-icon="fact_check"
              >
                fact_check
              </span>
            </div>
            <h3 className="font-h3 text-h3 text-primary mb-4">
              Evaluación y Selección
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant mb-6 flex-grow">
              Asesoramiento en procesos de selección para roles clave (CTOs,
              Tech Leads) evaluando el encaje cultural, la resiliencia mental y
              las habilidades blandas.
            </p>
            <ul className="space-y-3 mb-8">
              <li className="flex items-start gap-3">
                <span
                  className="material-symbols-outlined text-primary text-sm mt-1"
                  data-icon="check"
                >
                  check
                </span>
                <span className="font-body-md text-body-md text-on-surface">
                  Evaluación de Liderazgo
                </span>
              </li>
              <li className="flex items-start gap-3">
                <span
                  className="material-symbols-outlined text-primary text-sm mt-1"
                  data-icon="check"
                >
                  check
                </span>
                <span className="font-body-md text-body-md text-on-surface">
                  Encaje Cultural (Cultural Fit)
                </span>
              </li>
            </ul>
            <button className="w-full py-3 border border-primary text-primary font-body-md font-semibold rounded-DEFAULT hover:bg-primary hover:text-white transition-colors duration-200">
              Consultar metodología
            </button>
          </div>
        </div>
      </div>
    </section>
    <section className="py-section-padding px-gutter max-w-container-max mx-auto">
      <h2 className="font-h2 text-h2 text-primary text-center mb-12">
        Tarifas Orientativas
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        <div className="border border-outline-variant rounded-xl p-8 bg-surface">
          <h3 className="font-h3 text-h3 text-primary mb-2">
            Sesión Individual
          </h3>
          <p className="font-body-md text-body-md text-on-surface-variant mb-6">
            Terapia focalizada para profesionales IT.
          </p>
          <div className="text-4xl font-bold text-primary mb-6">
            €75{" "}
            <span className="text-base font-normal text-on-surface-variant">
              / 50 min
            </span>
          </div>
          <ul className="space-y-4 mb-8">
            <li className="flex items-center gap-3">
              <span
                className="material-symbols-outlined text-outline"
                data-icon="video_camera_front"
              >
                video_camera_front
              </span>
              <span className="font-body-md text-body-md">
                Formato 100% Online
              </span>
            </li>
            <li className="flex items-center gap-3">
              <span
                className="material-symbols-outlined text-outline"
                data-icon="schedule"
              >
                schedule
              </span>
              <span className="font-body-md text-body-md">
                Horarios adaptados a jornadas tech
              </span>
            </li>
            <li className="flex items-center gap-3">
              <span
                className="material-symbols-outlined text-outline"
                data-icon="receipt_long"
              >
                receipt_long
              </span>
              <span className="font-body-md text-body-md">
                Facturación mensual disponible
              </span>
            </li>
          </ul>
          <button className="w-full py-3 bg-primary text-on-primary font-body-md font-semibold rounded-DEFAULT hover:bg-surface-tint transition-colors duration-200">
            Agendar primera sesión
          </button>
        </div>
        <div className="border-2 border-primary rounded-xl p-8 bg-primary-fixed/5 relative">
          <div className="absolute top-0 right-8 transform -translate-y-1/2 bg-primary text-on-primary px-4 py-1 rounded-full font-label-caps text-label-caps">
            Para Empresas
          </div>
          <h3 className="font-h3 text-h3 text-primary mb-2">
            Planes Corporativos
          </h3>
          <p className="font-body-md text-body-md text-on-surface-variant mb-6">
            Soluciones integrales para equipos y startups.
          </p>
          <div className="text-4xl font-bold text-primary mb-6">A medida</div>
          <ul className="space-y-4 mb-8">
            <li className="flex items-center gap-3">
              <span
                className="material-symbols-outlined text-primary"
                data-icon="integration_instructions"
              >
                integration_instructions
              </span>
              <span className="font-body-md text-body-md">
                Bolsa de horas para empleados
              </span>
            </li>
            <li className="flex items-center gap-3">
              <span
                className="material-symbols-outlined text-primary"
                data-icon="model_training"
              >
                model_training
              </span>
              <span className="font-body-md text-body-md">
                Talleres trimestrales incluidos
              </span>
            </li>
            <li className="flex items-center gap-3">
              <span
                className="material-symbols-outlined text-primary"
                data-icon="analytics"
              >
                analytics
              </span>
              <span className="font-body-md text-body-md">
                Reportes agregados y anónimos
              </span>
            </li>
          </ul>
          <button className="w-full py-3 bg-primary text-on-primary font-body-md font-semibold rounded-DEFAULT hover:bg-surface-tint transition-colors duration-200">
            Contactar ventas
          </button>
        </div>
      </div>
    </section>
    <section className="py-section-padding px-gutter bg-surface-container-low">
      <div className="max-w-3xl mx-auto">
        <h2 className="font-h2 text-h2 text-primary text-center mb-12">
          Preguntas Frecuentes
        </h2>
        <div className="space-y-4">
          <div className="bg-surface border border-outline-variant rounded-lg p-6">
            <h4 className="font-h3 text-[20px] leading-[1.3] font-semibold text-primary mb-3">
              ¿Cómo funcionan las sesiones online?
            </h4>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Utilizamos plataformas seguras con cifrado de extremo a extremo.
              Recibirás un enlace único antes de cada sesión. Solo necesitas una
              conexión estable y un lugar privado.
            </p>
          </div>
          {/* FAQ Item 2 */}
          <div className="bg-surface border border-outline-variant rounded-lg p-6">
            <h4 className="font-h3 text-[20px] leading-[1.3] font-semibold text-primary mb-3">
              ¿Está garantizada la confidencialidad si mi empresa paga las
              sesiones?
            </h4>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Absolutamente. El código deontológico y las leyes de protección de
              datos prohíben compartir información clínica con tu empleador. La
              empresa solo recibe facturación agregada sin detalles personales.
            </p>
          </div>
          <div className="bg-surface border border-outline-variant rounded-lg p-6">
            <h4 className="font-h3 text-[20px] leading-[1.3] font-semibold text-primary mb-3">
              ¿Qué experiencia tienes con el sector tecnológico?
            </h4>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Cuento con amplia experiencia trabajando con perfiles técnicos,
              desde desarrolladores junior hasta CTOs. Conozco las dinámicas de
              metodologías ágiles, on-call, migraciones críticas y la cultura de
              startups.
            </p>
          </div>
        </div>
      </div>
    </section>
  </main>
  <footer className="w-full border-t border-[#E9ECEF] dark:border-slate-800 bg-slate-50 dark:bg-slate-950 transition-all duration-200">
    <div className="flex flex-col md:flex-row justify-between items-center py-12 px-8 max-w-7xl mx-auto w-full gap-8">
      <div className="font-bold text-[#0E4B5A] dark:text-teal-100 font-['Manrope'] text-xs uppercase tracking-widest">
        © 2024 PsychologyTech. Precision mental health for the technology
        sector.
      </div>
      <div className="flex gap-6 font-['Manrope'] text-xs uppercase tracking-widest">
        <a
          className="text-slate-500 dark:text-slate-400 hover:text-[#0E4B5A] dark:hover:text-teal-400 underline decoration-1 transition-all duration-200 ease-out"
          href="#"
        >
          Privacy Policy
        </a>
        <a
          className="text-slate-500 dark:text-slate-400 hover:text-[#0E4B5A] dark:hover:text-teal-400 underline decoration-1 transition-all duration-200 ease-out"
          href="#"
        >
          Terms of Service
        </a>
        <a
          className="text-slate-500 dark:text-slate-400 hover:text-[#0E4B5A] dark:hover:text-teal-400 underline decoration-1 transition-all duration-200 ease-out"
          href="#"
        >
          LinkedIn
        </a>
        <a
          className="text-slate-500 dark:text-slate-400 hover:text-[#0E4B5A] dark:hover:text-teal-400 underline decoration-1 transition-all duration-200 ease-out"
          href="#"
        >
          Contact
        </a>
      </div>
    </div>
  </footer>
      </>


      )
}

      export default App
