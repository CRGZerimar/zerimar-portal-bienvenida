
const secciones = {
  kit: {
    titulo: "Kit de inducción",
    contenido: `
      <div class="section-heading">
        <span class="eyebrow">APARTADO 01</span>
        <h2>Kit de inducción</h2>
        <p>Elementos y materiales entregados al trabajador al ingresar a la empresa.</p>
      </div>

      <div class="info-grid">
        <div class="info-card"><span>📘</span><h3>Reglamento Interno de Trabajo</h3></div>
        <div class="info-card"><span>🦺</span><h3>Reglamento de Seguridad y Salud Ocupacional</h3></div>
        <div class="info-card"><span>👕</span><h3>Uniforme</h3></div>
        <div class="info-card"><span>📄</span><h3>Flayer Impreso de Bienvenida</h3></div>
        <div class="info-card"><span>🪪</span><h3>Credenciales</h3></div>
      </div>
    `
  },

  cultura: {
    titulo: "Cultura organizacional",
    contenido: `
      <div class="section-heading">
        <span class="eyebrow">APARTADO 02</span>
        <h2>Cultura organizacional</h2>
        <p>Conoce nuestra historia y la identidad de nuestra empresa.</p>
      </div>

      <article class="info-article">
        <h3>INTRODUCCION:</h3>
        <p>Somos una empresa dedicada a la comercialización de productos de consumo masivo, bazar, electrodomésticos, artículos para el hogar, juguetería, ferretería en general y maquinarias; al igual que la transformación, procesamiento de carnes blancas y rojas así como la elaboración de productos de panadería y repostería en general, creada desde <strong>1995</strong>.</p>
      </article>

      <article class="info-article">
        <h3>NUESTRA HISTORÍA</h3>
        <p>Zerimar, es una empresa lojana que se inició en el año de 1995, como un pequeño local de abarrotes ubicado en las calles Azuay y Av. Iberoamérica (junto a transportes Suroriente) de la ciudad de Loja; años más tarde con la finalidad de seguir creciendo en el mercado local, se reubico al negocio en la calles Rocafuerte y Lauro Guerrero como una bodega de ventas al por mayor y menor de productos de consumo masivo obteniendo gran acogida por clientes a nivel local y provincial; años más tarde con trabajo y perseverancia se inauguró en el año 2001, un local propio, ubicado en las calles Ancón y Av. Gran Colombia con las mismas líneas de productos, cuya finalidad era seguir ofreciendo a la sociedad lojana a amplio surtido de productos y stock a precios cómodos y asequibles; para el año 2003, Zerimar empieza una nueva etapa de modernización puesto que se inicia como un pequeño autoservicio de una sola planta en la cual se ofrecía productos frescos y de consumo masivo; para el año 2005 se inauguró una nueva segunda planta para el local en sección bazar, ropa, lencería, artículos para el hogar, entre otros; los cuales obtuvieron una excelente acogida del público en general, lo cual contribuyo a que la empresa de apertura a una tercera y cuarta planta en las que se ubico juguetería, artículos de regalo, muebles y artículos para decoración del hogar.</p>

        <p>Actualmente Zerimar, aperturo una nueva sucursal de ferrisariato bajo el nombre de FERRIMAR, ubicado en las calles José María Peña y Mercadillo con la venta de artículos de ferretería en general y maquinarias.</p>

        <p>Finalmente en el 2015 realiza la apertura de dos nuevas sucursales la primera en la ciudad de Cuenca y la segunda en la ciudad de Loja en las calles 18 de noviembre entre Azuay y Miguel Riofrío.</p>
      </article>

      <article class="info-article">
        <h3>Mision</h3>
        <p>Ofrecer un amplio surtido de productos en diferentes líneas como: alimentación, panadería, repostería, bazar, electrodomésticos, artículos para el hogar, juguetería, ferretería y maquinarias con una atención de calidad a precios cómodos y asequibles ajustados siempre a los requerimientos de la sociedad Lojana y del país.</p>
      </article>

      <article class="info-article">
        <h3>Vision</h3>
        <p>Consolidarnos como una comercializadora líder en la ciudad y el país, en donde nuestros clientes estén siempre bien atendidos, y puedan realizar sus compras de manera agradable y satisfactoria. Generando un cambio continúo mediante la apertura de sucursales y por ende la creación de fuentes de trabajo.</p>
      </article>

      <section class="valores-section">
        <div class="valores-heading">
          <span class="eyebrow">NUESTRA IDENTIDAD</span>
          <h3>VALORES CORPORATIVOS</h3>
          <p>Nuestros valores corporativos constituyen los pilares fundamentales de nuestra cultura organizacional, orientando el comportamiento de nuestros colaboradores y fortaleciendo las relaciones con nuestros clientes, proveedores y la sociedad.</p>
        </div>

        <div class="valores-grid">

          <article class="valor-card">
            <div class="valor-top">
              <span class="valor-icon">🤝</span>
              <span class="valor-numero">01</span>
            </div>
            <h4>HONESTIDAD</h4>
            <p>Actuamos con ética, transparencia e integridad en todas nuestras actividades, generando confianza y credibilidad.</p>
          </article>

          <article class="valor-card">
            <div class="valor-top">
              <span class="valor-icon">🎯</span>
              <span class="valor-numero">02</span>
            </div>
            <h4>RESPONSABILIDAD</h4>
            <p>Cumplimos nuestras obligaciones y compromisos con eficiencia, puntualidad y profesionalismo.</p>
          </article>

          <article class="valor-card">
            <div class="valor-top">
              <span class="valor-icon">💚</span>
              <span class="valor-numero">03</span>
            </div>
            <h4>RESPETO</h4>
            <p>Promovemos un ambiente laboral basado en el trato digno, la cordialidad, la empatía y la igualdad de oportunidades.</p>
          </article>

          <article class="valor-card">
            <div class="valor-top">
              <span class="valor-icon">⭐</span>
              <span class="valor-numero">04</span>
            </div>
            <h4>COMPROMISO</h4>
            <p>Trabajamos con dedicación, entusiasmo y sentido de pertenencia, contribuyendo al crecimiento y desarrollo de nuestra organización.</p>
          </article>

          <article class="valor-card">
            <div class="valor-top">
              <span class="valor-icon">👥</span>
              <span class="valor-numero">05</span>
            </div>
            <h4>TRABAJO EN EQUIPO</h4>
            <p>Fomentamos la colaboración, la comunicación efectiva y el apoyo mutuo para alcanzar objetivos comunes.</p>
          </article>

          <article class="valor-card">
            <div class="valor-top">
              <span class="valor-icon">🏆</span>
              <span class="valor-numero">06</span>
            </div>
            <h4>CALIDAD</h4>
            <p>Buscamos la excelencia y la mejora continua en nuestros productos, servicios y procesos, garantizando la satisfacción de nuestros clientes.</p>
          </article>

          <article class="valor-card">
            <div class="valor-top">
              <span class="valor-icon">💬</span>
              <span class="valor-numero">07</span>
            </div>
            <h4>VOCACIÓN DE SERVICIO</h4>
            <p>Brindamos una atención amable, eficiente y oportuna, procurando satisfacer las necesidades y expectativas de nuestros clientes.</p>
          </article>

        </div>

        <div class="valores-frase">
          <span class="valores-comillas">“</span>
          <p>Nuestros valores reflejan quiénes somos, orientan nuestras acciones y fortalecen nuestro compromiso con la excelencia empresarial.</p>
          <span class="valores-empresa">COMERCIALIZADORA RAMÍREZ GALVÁN CÍA. LTDA.</span>
        </div>
      </section>

    `
  },

  
reglamento: {
  titulo: "Reglamento Interno de Trabajo",
  contenido: `
    <div class="section-heading">
      <span class="eyebrow">APARTADO 03</span>
      <h2>Reglamento Interno de Trabajo</h2>
      <p>Normas básicas de cumplimiento obligatorio</p>
    </div>

    <section class="reglamento-intro">
      <div class="reglamento-intro-icon">📋</div>
      <p>
        Con la finalidad de mantener un ambiente laboral ordenado,
        seguro, respetuoso y productivo, todos los colaboradores
        deberán cumplir las siguientes normas:
      </p>
    </section>

    <section class="reglamento-grid">

      <article class="regla-card">
        <span class="regla-numero">01</span>
        <div class="regla-icono">⏰</div>
        <h3>Puntualidad y asistencia</h3>
        <p>Cumplir los horarios de trabajo establecidos y registrar correctamente el ingreso y salida de la jornada laboral.</p>
      </article>

      <article class="regla-card">
        <span class="regla-numero">02</span>
        <div class="regla-icono">👔</div>
        <h3>Presentación personal</h3>
        <p>Utilizar correctamente el uniforme, mantener una adecuada higiene personal y portar los implementos asignados.</p>
      </article>

      <article class="regla-card">
        <span class="regla-numero">03</span>
        <div class="regla-icono">📝</div>
        <h3>Permisos y ausencias</h3>
        <p>Comunicar oportunamente al jefe inmediato o a Recursos Humanos cualquier ausencia, atraso o solicitud de permiso, presentando los justificativos correspondientes.</p>
      </article>

      <article class="regla-card">
        <span class="regla-numero">04</span>
        <div class="regla-icono">🤝</div>
        <h3>Respeto y comportamiento</h3>
        <p>Mantener un trato cordial y respetuoso hacia compañeros, superiores, clientes y proveedores.</p>
      </article>

      <article class="regla-card">
        <span class="regla-numero">05</span>
        <div class="regla-icono">📱</div>
        <h3>Uso del teléfono celular</h3>
        <p>Evitar el uso de teléfonos celulares para asuntos personales durante la jornada laboral, salvo autorización o situaciones de emergencia.</p>
      </article>

      <article class="regla-card">
        <span class="regla-numero">06</span>
        <div class="regla-icono">🦺</div>
        <h3>Seguridad y salud ocupacional</h3>
        <p>Cumplir las normas de seguridad, utilizar los equipos de protección personal cuando corresponda y reportar cualquier incidente o condición insegura.</p>
      </article>

      <article class="regla-card">
        <span class="regla-numero">07</span>
        <div class="regla-icono">🏢</div>
        <h3>Cuidado de los bienes de la empresa</h3>
        <p>Utilizar responsablemente las herramientas, equipos, instalaciones, mercadería y demás recursos asignados.</p>
      </article>

      <article class="regla-card">
        <span class="regla-numero">08</span>
        <div class="regla-icono">🔒</div>
        <h3>Confidencialidad</h3>
        <p>Proteger la información interna, comercial y administrativa de la empresa.</p>
      </article>

      <article class="regla-card">
        <span class="regla-numero">09</span>
        <div class="regla-icono">🚫</div>
        <h3>Prohibiciones</h3>
        <p>Se prohíbe presentarse a trabajar bajo los efectos del alcohol o sustancias estupefacientes, sustraer bienes, realizar actos de violencia, discriminación, acoso o cualquier conducta contraria a las normas institucionales.</p>
      </article>

      <article class="regla-card">
        <span class="regla-numero">10</span>
        <div class="regla-icono">⚖️</div>
        <h3>Medidas disciplinarias</h3>
        <p>El incumplimiento de las obligaciones laborales estará sujeto a las medidas disciplinarias contempladas en el Reglamento Interno de Trabajo y la normativa legal vigente.</p>
      </article>

      <div class="regla-card">
  <span class="regla-numero">11</span>
  <span class="regla-icono">💰</span>
  <h3>Firma del rol de pagos</h3>
  <p>Todo colaborador deberá revisar y firmar mensualmente su rol de pagos dentro del plazo establecido por el departamento de Recursos Humanos, como constancia de su recepción y conocimiento de los valores detallados. En caso de existir alguna inconsistencia, deberá comunicarla oportunamente a Recursos Humanos para su revisión y aclaración. La firma no implica renuncia a sus derechos laborales.</p>
</div>

    </section>

    <section class="reglamento-importante">
      <div class="reglamento-importante-icon">!</div>
      <div>
        <h3>IMPORTANTE</h3>
        <p>El presente documento constituye un resumen informativo para el proceso de inducción y no sustituye al Reglamento Interno de Trabajo vigente, cuyo conocimiento y cumplimiento es obligatorio.</p>
      </div>
    </section>
  `
},

  funciones: {
    titulo: "Funciones del cargo que va a desempeñar",
    contenido: `
      <div class="section-heading">
        <span class="eyebrow">APARTADO 04</span>
        <h2>Organigrama institucional</h2>
        <p>Conoce los niveles y departamentos que conforman ZERIMAR.</p>
      </div>

      <div class="organigrama-leyenda">
        <div><span style="background:#29964b"></span>Nivel Legislativo</div>
        <div><span style="background:#ed873b"></span>Nivel Ejecutivo</div>
        <div><span style="background:#929292"></span>Asesor</div>
        <div><span style="background:#7540a8"></span>Nivel Apoyo</div>
        <div><span style="background:#073b62"></span>Nivel Operativo</div>
      </div>

      <div class="org-nivel org-ejecutivo">
        GERENTE GENERAL
      </div>

      <div class="org-asesores">
        <div class="org-nivel org-asesor">ASESOR JURÍDICO</div>
        <div class="org-nivel org-asesor">MÉDICO OCUPACIONAL</div>
        <div class="org-nivel org-asesor">TÉCNICO DE SEGURIDAD</div>
      </div>

      <div class="org-nivel org-legislativo">
        JUNTA GENERAL DE ACCIONISTAS
      </div>

      <p class="org-indicacion">Selecciona un departamento para consultar sus cargos.</p>

      <div class="org-departamentos">

        <details class="org-departamento">
          <summary class="org-apoyo">TALENTO HUMANO</summary>
          <div class="org-cargos">
            <div>Jefe de Talento Humano</div>
            <div>Ayudante de Talento Humano</div>
            <div>Trabajadora Social</div>
          </div>
        </details>

        <details class="org-departamento">
          <summary class="org-apoyo">FINANCIERO</summary>
          <div class="org-cargos">
            <div>Jefe Financiero</div>
            <div>Contadora</div>
            <div>Auxiliar Administrativo</div>
            <div>Auxiliar de Contabilidad</div>
          </div>
        </details>

        <details class="org-departamento">
          <summary class="org-apoyo">MARKETING</summary>
          <div class="org-cargos">
            <div>Marketing</div>
          </div>
        </details>

        <details class="org-departamento">
          <summary class="org-operativo">SERVICIOS GENERALES</summary>
          <div class="org-cargos">
            <div>Trabajador General</div>
            <div>Auxiliar de Limpieza</div>
            <div>Guardia</div>
          </div>
        </details>

        <details class="org-departamento">
          <summary class="org-operativo">COMPRAS</summary>
          <div class="org-cargos">
            <div>Jefe de Compras</div>
            <div>Ayudante de Compras</div>
          </div>
        </details>

        <details class="org-departamento">
          <summary class="org-operativo">PRODUCCIÓN</summary>
          <div class="org-cargos">
            <div>Supervisor de Producción Panadería</div>
            <div>Supervisor de Producción Frutas-Verduras</div>
            <div>Supervisor de Producción Carnes Embutidos</div>
            <div>Cocinero</div>
            <div>Ayudante de Producción Panadería</div>
            <div>Auxiliar de Producción Frutas-Verduras</div>
            <div>Clasificador de Carnes/Embutidos</div>
            <div>Auxiliar de Cocina</div>
          </div>
        </details>

        <details class="org-departamento">
          <summary class="org-operativo">BODEGA</summary>
          <div class="org-cargos">
            <div>Jefe de Bodega</div>
            <div>Bodegueros</div>
            <div>Auxiliar de Bodega</div>
            <div>Auxiliar de Inventarios</div>
          </div>
        </details>

        <details class="org-departamento">
          <summary class="org-operativo">LOGÍSTICA</summary>
          <div class="org-cargos">
            <div>Jefe de Logística</div>
            <div>Choferes</div>
            <div>Perchadores</div>
          </div>
        </details>

        <details class="org-departamento">
          <summary class="org-operativo">VENTAS</summary>
          <div class="org-cargos">
            <div>Jefe de Ventas</div>
            <div>Supervisor de Cajas</div>
            <div>Cajeras</div>
            <div>Empacadores</div>
          </div>
        </details>

      </div>

      <div class="org-aviso">
        Para conocer las funciones y responsabilidades específicas del cargo que va a desempeñar, deberá acercarse a la oficina de Talento Humano.
      </div>
    `
  },
  
  uniforme: {
    titulo: "Uso adecuado del uniforme y elementos de protección personal",
    contenido: `
      <div class="section-heading">
        <span class="eyebrow">APARTADO 05</span>
        <h2>Uso adecuado del uniforme y elementos de protección personal</h2>
        <p class="pending">Contenido pendiente de incorporar.</p>
      </div>
    `
  },

  otros: {
    titulo: "Otros",
    contenido: `
      <div class="section-heading">
        <span class="eyebrow">APARTADO 06</span>
        <h2>Otros</h2>
        <p class="pending">Contenido pendiente de incorporar.</p>
      </div>
    `
  }
};

function mostrarSecciones() {
  document.getElementById("inicio").classList.add("hidden");
  document.getElementById("menu").classList.remove("hidden");
  document.getElementById("contenido").classList.add("hidden");

  document.getElementById("menu").scrollIntoView({ behavior: "smooth" });
}

function mostrarSeccion(nombre) {
  const seccion = secciones[nombre];

  if (!seccion) return;

  document.getElementById("inicio").classList.add("hidden");
  document.getElementById("menu").classList.add("hidden");

  const contenido = document.getElementById("contenido");
  contenido.classList.remove("hidden");

  document.getElementById("contenido-dinamico").innerHTML = seccion.contenido;

  contenido.scrollIntoView({ behavior: "smooth" });
}

function volverMenu() {
  document.getElementById("contenido").classList.add("hidden");
  document.getElementById("inicio").classList.remove("hidden");
  document.getElementById("menu").classList.remove("hidden");

  document.getElementById("menu").scrollIntoView({ behavior: "smooth" });
}
