// ═══════════════════════════════════════════════════════════════════════
//  Documentos Adorno · manual.js — Manual de uso (overlay 📖, autoinyectable)
//  🚨 REGLA: cada vez que se agrega o cambia una función del módulo,
//  actualizar la sección correspondiente acá (y bump del ?v= en index.html).
// ═══════════════════════════════════════════════════════════════════════

function _mEsc(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function _manualSecciones() {
  return [
    { icon: '🧭', titulo: 'La barra de arriba', desc: 'Es igual en todos los módulos: mismo lugar para cada cosa y el color de la moneda del módulo (el mismo del Hub).',
      pasos: ['A la izquierda, la moneda y el nombre del módulo. En la computadora, tocando el nombre (Documentos ▾) se abre la lista para pasar a otro módulo; al final de esa lista está «Volver al Hub».', 'Al lado van los apartados (Recibos de sueldo, Vacaciones, Recibos, Facturas, Depósitos): son íconos; al pasar el mouse aparece el nombre, y el apartado en el que estás queda marcado en blanco con su nombre.', 'En el celular: los apartados están adentro del botón ☰; a la vista queda 🏠 Hub (volver al Hub).', 'Para cerrar la sesión: volvé al Hub y tocá 👤 (arriba) → Salir; se cierra en todos los módulos. En los módulos no hay botón de Salir.', '¿Dudas? Preguntale a Clodi (el botón de abajo a la derecha): sabe todo lo que dice este manual. Si lo que preguntás se hace en otro módulo (por ejemplo, cargar tus vacaciones es en Colaboradores), te lo dice y aparece el botón «Ir a … →» para ir directo a esa pestaña; si le decís «llevame a…», te lleva sola cuando termina de hablar.', 'Para hablarle a Clodi: mantené apretado el micrófono (con el dedo, el mouse o la barra espaciadora) mientras hablás, y soltalo para mandar la pregunta. Si lo tocás y lo soltás enseguida, no manda nada. En el iPhone el micrófono abre el teclado: se dicta con el 🎤 del teclado y se manda con retorno.', 'Si algo sale mal, aparece arriba un cartel rojo que explica qué pasó en palabras simples (por ejemplo, sin conexión, sesión vencida o falta de permiso). No se cierra solo: cerralo con la ✕ cuando lo hayas leído. Si se repite, al lado muestra ×2, ×3… «Ver detalle técnico» es solo para pasárselo a soporte. Los avisos de que algo salió bien se siguen yendo solos.'] },
    {
      icon: '🔐', titulo: 'Entrar una sola vez',
      desc: 'La sesión se comparte entre todos los módulos del sistema.',
      pasos: [
        'En el Hub, con el ícono 👤 de arriba, ingresás con tu usuario y podés tildar "Confiar en esta computadora".',
        'Con eso tildado, entrás a todos los módulos de ese equipo sin volver a escribir la clave.',
        'Código del celular (doble factor): si sos admin o directora y lo activaste en el Hub (panel de sesión, "Código del celular al entrar"), en cada computadora te pide, después de la clave, el código de 6 números de la app de autenticación del celular (Google o Microsoft Authenticator), y después una vez cada 30 días. En el celular registrado con "Entrar con la cara en este equipo" no hace falta ni clave ni código: te pide la cara (o la huella) al abrir. Si cambiás o perdés el celular, avisale a JP para darlo de baja.',
        'En las computadoras de los locales, que usan varias personas, NO se tilda: cada módulo sigue pidiendo usuario y contraseña por separado.',
        'La sesión se cierra desde el Hub (👤 → Salir) y se cierra en todos los módulos. La computadora sigue marcada como de confianza hasta que lo apagues desde el Hub.',
      ],
    },
    {
      icon: '📋', titulo: 'Recibos de sueldo',
      desc: 'Control de las firmas de los recibos mensuales y SAC, local por local.',
      pasos: [
        '🔒 Esta pestaña tiene candado. En las computadoras de la oficina (administracion@ y claudiaadorno@) se ve el candado y el botón "Pedir permiso": se abre la cámara y alguien con permiso para ver los recibos de todos (Marisa o un administrador) mira de frente; cuando lo reconoce, la lista se abre sola. Tiene que tener la cara grabada en el Hub. Si no lo reconoce o la computadora no tiene cámara, se sigue con "Con usuario y clave": su usuario y clave personal, más el código del celular si esa cuenta lo tiene. Las cuentas de la oficina no sirven para autorizar, y Analía con su usuario tampoco.',
        'Sin el permiso no se ve nada de la pestaña: ni la lista, ni los filtros, ni el número de pendientes. Solo el candado.',
        'Con el permiso, los recibos se ven y se pueden controlar o rechazar por 8 horas. Arriba de la lista dice quién habilitó y hasta qué hora; "Cerrar" lo vuelve a trabar en el momento (si se abrió con la cara, también cierra Banco en Colaboradores para esa cuenta de la oficina). Los controles y rechazos quedan a nombre de quien autorizó. Al recargar la página también se traba. No queda nada guardado en la computadora.',
        'Si entrás con tu propio usuario y ya tenés el permiso (Marisa o un administrador), no aparece el candado.',
        'Filtrás por año y período; cada fila muestra si el recibo ya volvió firmado (✓) o sigue pendiente.',
        'Los SAC aparecen como fila propia con la etiqueta violeta "SAC", con su firma y su control independientes del recibo mensual.',
        'Imprimir el recibo para firmar: en los que están sin firma, la hojita de la columna Estado abre el mismo recibo de Colaboradores (con su QR) y el cuadro de impresión. Sirve también para el SAC. Lo imprimís, se firma y lo escaneás desde la impresora de la misma fila.',
        'Subir el recibo firmado desde acá: en la columna Estado de los que están sin firma están la impresora (escanear) y ⬆ (adjuntar un PDF que ya tenés). Ver «Escanear un documento».',
        'El sistema procesa los escaneos solo, leyendo el código QR del recibo — si figura sin firma, el escaneo no llegó o el QR no se pudo leer.',
        '"Ver PDF" abre el recibo firmado archivado en OneDrive.',
        '↩ Rechazar firma (si un escaneo quedó mal): vuelve el recibo a "sin firma", le avisa a las encargadas del local y el PDF equivocado se BORRA del OneDrive y del archivero en unos minutos.',
        'No hay que hacer nada más: cuando el local mande el escaneo corregido entra solo, aunque el archivo se llame igual que el rechazado. Antes el documento se volvía a marcar como guardado con el PDF viejo — eso quedó arreglado el 16-sep.',
      ],
    },
    {
      icon: '🌴', titulo: 'Vacaciones',
      desc: 'Las notificaciones de vacaciones firmadas por cada colaboradora.',
      pasos: [
        'Misma lógica que los recibos: cada notificación debe volver firmada y escaneada.',
        'El QR del PDF identifica el documento automáticamente al procesarlo.',
        'Imprimir la notificación para firmar: en las que están sin firma, la hojita de la columna Estado abre la misma notificación de Colaboradores (con su QR) y el cuadro de impresión. Sale con la fecha del día en que la imprimís.',
        'Subir la notificación firmada desde acá: en la columna Estado de las que están sin firma, la impresora la escanea y ⬆ adjunta un PDF que ya tenés. Ver «Escanear un documento».',
        'Si rechazás una firma queda "↩ Rechazada" hasta que llegue el escaneo corregido, que se toma solo aunque se llame igual que el rechazado.',
      ],
    },
    {
      icon: '💵', titulo: 'Recibos de tesorería',
      desc: 'Recibos firmados de retiros de efectivo y egresos de caja de los locales.',
      pasos: [
        'Cada egreso de caja con respaldo "recibo" aparece acá con su estado de firma.',
        'Los escaneos entran por el mismo circuito de mail + QR que los recibos de sueldo.',
        'También se puede subir el firmado desde acá: en la columna Estado, la impresora lo escanea y ⬆ adjunta el PDF. Es lo mismo que «Escanear firmado» de Tesorería. Ver «Escanear un documento».',
        'La columna Concepto es la categoría del movimiento en Tesorería (Retiro Juan Pablo, Retiro Claudia, Sueldos…).',
        'Una firma rechazada se ve como "↩ Rechazada" y sigue así hasta que llegue el escaneo corregido — el PDF viejo ya no la puede volver a marcar como firmada.',
      ],
    },
    {
      icon: '🧺', titulo: 'Facturas',
      desc: 'Facturas y tickets de los egresos de caja cargados con foto (sin firma).',
      pasos: [
        '"Ver factura" abre la foto que sacó el local al cargar el egreso.',
        'Controlá que el importe de la factura coincida con el egreso cargado.',
        'La columna Etapa muestra con un ícono dónde está el archivo (pasá el mouse para ver la carpeta y el nombre): reloj = por archivar (el sistema lo sube solo al OneDrive cada hora) · reloj azul = PDF nuevo esperando (se usó «Cambiar PDF») · carpeta amarilla = en 1 - SIN CONTABILIZAR · carpeta azul = en proceso (otra carpeta de CONTABILIZAR, por ejemplo 2 - CONTABILIZADO SIN CONTROLAR) · archivo verde = archivada en FACTURAS (etapa final) · flecha roja = archivo rechazado, esperando que el local suba uno nuevo · ⚠ rojo = el archivo ya no está donde se guardó (ver más abajo). Lo mismo vale para la pestaña Depósitos.',
        '⚠ Observar: si algo está mal, marcalo con el triángulo y escribí el motivo — le llega el aviso al local para corregir; la fila queda en amarillo y se puede filtrar por Estado = Observadas. Si el problema es el archivo adjunto (PDF en blanco, foto equivocada, ilegible), al observar el sistema pregunta y, si aceptás, borra el archivo del OneDrive (papelera) y le pide al local que vuelva a adjuntarlo desde Tesorería. Si el archivo ya salió de SIN CONTABILIZAR pide confirmación extra porque puede haber un asiento que revisar. La observación se levanta con el tilde de al lado.',
        'Clodi te lo puede dejar preparado: decile «observá la factura de Alcorta del 18/11 por 65.101: el importe no coincide». Busca la factura, la muestra con el ⚠ resaltado y deja escrito el motivo; se manda recién cuando tocás Enviar en su tarjeta (con la cara, como siempre). Si hay varias que coinciden, te las nombra para que elijas. Por Clodi no se ofrece borrar el archivo: si el problema es el PDF, observalo a mano con el triángulo.',
        'La factura ya NO viaja por mail: el sistema la sube sola al OneDrive, a CONTABILIZAR / 1 - SIN CONTABILIZAR, con el código MOV en el nombre. Administración la contabiliza, la renombra (G PROVEEDOR FC 0001-00001234) y la archiva como siempre: el link del movimiento la sigue por su ID aunque cambie de nombre o carpeta. La columna Etapa muestra en qué carpeta está.',
        '⚠ rojo en la columna Etapa (no confundir con el ⚠ de Observar, que está en la columna de control): el archivo ya no está donde el sistema lo guardó, y por eso la fila no se puede abrir. Casi siempre pasa porque en administración, al contabilizar, guardaron la factura como un archivo NUEVO (la volvieron a escanear, o la copiaron con otro nombre) y borraron el original. El sistema sigue el archivo si lo renombran o lo mueven de carpeta, pero no si hacen uno nuevo. Si es una copia idéntica la encuentra sola en menos de una hora y el ⚠ se va; si el archivo cambió, no puede saber cuál es. El tilde de control, si ya estaba, sigue valiendo: solo falta el link.',
        'Qué hacer con el ⚠ rojo: NO hace falta pedirle el archivo al local. La factura casi seguro está en el OneDrive con otro nombre (por ejemplo "G PROVEEDOR FC 1234 - VARIOS <LOCAL>" en CONTABILIZAR / 2 - CONTABILIZADO SIN CONTROLAR). Avisale a JP qué movimiento es (fecha, local e importe, o el código MOV que se ve al pasar el mouse) y, si administración sabe con qué nombre la guardó, mejor: JP la vuelve a vincular. Solo si de verdad se borró y no aparece en ningún lado: si alguien de la oficina tiene el PDF, se sube con «Cambiar PDF» (entra como nuevo a 1 - SIN CONTABILIZAR); si no, se observa para que el local la vuelva a adjuntar.',
        '⬆ Cambiar PDF (la flechita gris al lado del clip; la ve quien tiene el permiso «Observar o rechazar»): sirve cuando hay que poner otro archivo, por ejemplo porque ahora está firmado o porque se escaneó mejor. Tocás la flechita, elegís el archivo nuevo (PDF o foto, hasta 15 MB) y escribís el motivo. Si el archivo está en el OneDrive, en unos minutos (como mucho 10) el nuevo reemplaza al viejo en el MISMO lugar: mismo nombre y misma carpeta donde lo tiene administración, y el anterior queda guardado como versión vieja del OneDrive. Si no había archivo (rechazado o ⚠ rojo), entra como nuevo a 1 - SIN CONTABILIZAR en menos de una hora. Mientras tanto la Etapa muestra un reloj azul. Si el movimiento ya está controlado aparece un candado y no se puede cambiar: primero la oficina tiene que sacar el control. Después hay que abrir el PDF nuevo y controlarlo. Queda registrado quién lo cambió y por qué.',
        'Escanear (la impresora al lado de la flechita ⬆): escanea la hoja y la pone como PDF de ese movimiento, igual que «Cambiar PDF» pero sin buscar el archivo. Elegís 1 cara o 2 caras y, cuando termina, escribís el motivo. Ver «Escanear un documento».',
        '⇄ Es un recibo (las dos flechas, al lado de la impresora; la ve quien tiene el permiso «Observar o rechazar»): sirve cuando cargaron como factura algo que en realidad es un recibo firmado, por ejemplo un retiro. Tocalas, mirá el PDF con «Ver el PDF» y elegí: «Está firmado» lo pasa a Recibos de Tesorería con ESE MISMO PDF y en unos minutos figura firmado (después hay que controlarlo), sin que el local mande nada de nuevo; «Falta la firma» lo pasa a Recibos sin firma y le avisa al local.',
        'Si el local había hecho el recibo y lo anuló, el sistema recupera ese número de MOV y su código QR: la hoja que ya imprimieron y firmaron sigue sirviendo para escanear. Si el recibo original sigue cargado, no deja pasarlo, porque el egreso estaría dos veces: hay que anular uno en Tesorería.',
        'Cuando el sistema detecta solo que el PDF de una factura es un recibo que ya no existe, no lo borra: la fila queda observada, con un ⚠ amarillo en Etapa y las dos flechas en amarillo, y les avisa a Marisa y a Rivera. Si el PDF es de otro egreso, lo rechaza y se lo pide de nuevo al local.',
        'Para que no pase (administración, en el OneDrive): renombrá con "Cambiar nombre" y pasá de carpeta con "Mover a" (o cortar y pegar, o arrastrar). Si la volvés a escanear, entrá al OneDrive por la web, subí el escaneo nuevo con "Cargar" a la misma carpeta, con el MISMO nombre exacto que el viejo, y elegí "Reemplazar"; después renombrala y movela. Nunca copiarla y borrar la original, ni bajarla y volverla a subir.',
      ],
    },
    {
      icon: '🏦', titulo: 'Depósitos',
      desc: 'Depósitos bancarios cargados desde Tesorería con el comprobante adjunto.',
      pasos: [
        'Mismo funcionamiento que Facturas: "Ver comprobante" abre la foto, se controla con ☑, se puede ⚠ observar y se puede cambiar el archivo con la flechita ⬆ «Cambiar PDF».',
        'También se puede escanear el comprobante con la impresora que está al lado de la flechita ⬆.',
        'Clodi te lo puede dejar preparado: decile «observá el depósito de Unicenter del 3/11: el comprobante es de otro día». Igual que en Facturas, se manda recién cuando tocás Enviar.',
        'Es el tercer tipo de respaldo que se elige al cargar en Tesorería: recibo firmado / factura / depósito bancario.',
        'El comprobante se guarda solo en el OneDrive: entra por CONTABILIZAR / 1 - SIN CONTABILIZAR y administración, después de conciliarlo, lo archiva en <año>/RECIBOS Y RETIROS LOCALES/<MES> (junto a los recibos de caja). El link lo sigue aunque lo muevan o lo renombren.',
      ],
    },
    {
      icon: '☑', titulo: 'Columna Control (todas las pestañas)',
      desc: 'El tilde de "esto ya lo revisé" que comparte todo el equipo.',
      pasos: [
        'El tilde ☑ se pone desde la cuenta de la oficina (administracion@ o claudiaadorno@) o un administrador — queda registrado quién y cuándo. Vale para vacaciones, recibos de tesorería, facturas y depósitos.',
        'Los recibos de sueldo y los SAC se controlan solo con el permiso de Marisa: con su usuario personal, o abriendo el candado de la pestaña Recibos (con la cara o con la clave).',
        'Si entrás con tu usuario personal (o con la cuenta de un local), la columna Control muestra el estado pero no se puede tocar: ✔ ya controlado, punto gris = falta controlar. Para controlar, usá la cuenta de la oficina.',
        'Candado = documento controlado y cerrado: no se puede volver a escanear, ni adjuntar otro PDF, ni rechazar la firma. Si hay que corregirlo, pedile a la oficina que saque el control: recién ahí vuelven a aparecer los íconos. Vale para los cinco apartados y también para el archivo que se cambia desde Tesorería.',
        'Sacar un control lo puede hacer solo quien tiene ese permiso (hoy, los administradores): se toca el tilde verde de la columna Control y se confirma.',
        'Todas las tablas tienen buscador y se ordenan tocando el encabezado de la columna.',
        'El número al lado de cada pestaña cuenta TODO lo que falta controlar, de cualquier año. La lista, en cambio, muestra solo lo que pasa los filtros (año, empleada o caja, estado, buscador).',
        'Si hay algo sin controlar que el filtro deja afuera (por ejemplo vacaciones del año que viene, que se firman antes), en la línea de totales aparece la pastilla amarilla "⚠ N sin controlar fuera del filtro · año". Tocándola se limpian los filtros y se va directo a ese año.',
      ],
    },
    {
      icon: '📊', titulo: 'Tablas tipo Excel',
      desc: 'Todas las tablas de Documentos (Recibos de sueldo, Vacaciones, Recibos, Facturas y Depósitos) funcionan igual que en Excel, y igual que en los demás módulos.',
      pasos: [
        'Títulos fijos: al bajar por una tabla larga, la fila de títulos queda siempre arriba, así se sabe qué es cada columna.',
        'Renglones alternados: las filas se pintan una sí y una no (en azul clarito) para leerlas más fácil, y la fila que está bajo el mouse se resalta. Las filas observadas siguen en amarillo.',
        'Ordenar: tocar el título de una columna ordena por esa columna; tocarlo de nuevo, al revés (▲ / ▼). Las fechas se ordenan como fechas y los importes como números.',
        'Filtrar: el embudito al lado de cada título abre un menú para buscar dentro de esa columna, elegir qué valores mostrar (como los filtros de Excel) o poner un «desde/hasta» en fechas e importes. Arriba de la tabla aparece «Mostrando X de Y» con el botón «Quitar filtros». Si la columna tiene más de 300 valores distintos, la lista muestra los primeros 300, pero el buscador del menú busca en todos: escribiendo parte del valor aparece aunque no estuviera entre los primeros. Esto se suma a los filtros de siempre (año, persona o caja, estado y buscador).',
        'Ocultar columnas: en el mismo menú, «Ocultar columna». Para volver a verlas: «Mostrar» en la barrita de arriba de la tabla, o «Columnas» en el menú de cualquier título. Las columnas ocultas se recuerdan en esa computadora.',
        'Agrandar o achicar columnas: arrastrar el borde derecho del título. Doble clic en ese borde (o «Anchos automáticos» en el menú) vuelve al ancho normal. Los anchos también se recuerdan en esa computadora.',
        'Los filtros del embudito duran mientras la página esté abierta; al recargarla, la tabla vuelve a mostrarse completa.',
      ],
    },
    {
      icon: '🖨️', titulo: 'Escanear un documento',
      desc: 'El mismo botón de escanear de Clientes y Tesorería, en todos los apartados de Documentos.',
      pasos: [
        'Impresora marrón: esta computadora tiene el escáner conectado, se puede escanear. Impresora gris: falta conectarlo. Tocala, elegí «Elegir la carpeta» y buscá la carpeta «escaneos mail» (la misma de Clientes › Correo); se hace una sola vez y queda para Clientes, Tesorería y Documentos. Si la computadora no tiene esa carpeta, usá ⬆ para adjuntar el PDF. En el celular la impresora no aparece.',
        'Prendé el escáner, poné la hoja boca abajo y tocá la impresora de la fila del documento. Si el navegador pregunta por la carpeta, tocá «Permitir».',
        'Recibos de sueldo, SAC, vacaciones y recibos de Tesorería: elegís 1 cara o 2 caras y después «Un solo PDF» (todo lo que está en el escáner es el documento de esa fila) o «Múltiple» (una pila de documentos distintos). Se manda solo. Con «Un solo PDF», la fila queda con un reloj azul mientras el sistema lee el código QR, y en unos 10 minutos figura firmada: la lista se actualiza sola y avisa. El PDF queda en el OneDrive en el mismo lugar que los que llegan por mail.',
        'El ojo que aparece al lado del reloj abre lo que acabás de escanear, para ver enseguida si salió derecho y completo. Está solo en esa computadora y hasta que recargues la página; después el PDF se abre desde la fila, cuando ya figura firmado.',
        'Múltiple (solo en Oficina): poné todas las hojas firmadas juntas, aunque sean de personas o apartados distintos. El sistema lee el QR de cada una y la guarda en su documento. Cada documento tiene que ser una hoja con su QR. Arriba de la lista aparece un aviso mientras se reparte; si alguna hoja no se pudo leer, queda en rojo con el número de hoja: escaneala de nuevo desde su fila y tocá «Listo». Los recibos de sueldo de la pila entran solo si quien escanea puede verlos.',
        'Con «Un solo PDF» el QR tiene que ser el de ESA fila: si la hoja es de otro documento o el QR no se lee, no se marca nada y aparece un ⚠ rojo; al pasar el mouse dice el motivo. Se vuelve a escanear y listo.',
        'Si rechazaste una firma recién, el escaneo nuevo puede tardar hasta una hora: el sistema espera a que se borre el PDF viejo.',
        'Facturas y depósitos: elegís 1 cara o 2 caras, escribís el motivo y el PDF reemplaza al anterior y después hay que controlarlo. Hace falta el permiso «Observar o rechazar».',
        'Si dice que el escáner no contesta o que no encuentra ninguno, casi siempre es que se apagó solo: prendelo y probá de nuevo.',
      ],
    },
    {
      icon: '💬', titulo: 'Clodi te ayuda en Documentos',
      desc: 'Clodi busca lo pendiente y te deja preparadas las observaciones. Nunca guarda nada sola: lo que cambia algo se manda recién cuando tocás Enviar en su tarjeta.',
      pasos: [
        'Buscar lo que falta: decile «¿qué facturas de Alcorta faltan controlar de noviembre?», «¿qué recibos de sueldo de octubre están sin firma?» o «mostrame los depósitos observados». Abre la pestaña, deja puestos los filtros (año, caja o empleada, estado y buscador) y te dice cuántos hay. Es solo una consulta: no cambia nada.',
        'Si le pediste un mes, al lado del buscador aparece la pastilla «📅 noviembre 2026 ✕»: la lista muestra solo ese mes. Tocándola se vuelve a ver todo el año (también se va sola si cambiás el año).',
        'Observar: decile qué factura o depósito es (fecha, local, importe o proveedor) y qué está mal. Ver los pasos de Facturas y Depósitos.',
        'Lo que Clodi NO hace: tildar el control, sacar un control, rechazar firmas o archivos, levantar observaciones ni cambiar el PDF. Eso se hace a mano en la pantalla.',
      ],
    },
    {
      icon: '🔑', titulo: 'Quién ve y quién hace cada cosa (permisos del Hub)',
      desc: 'Lo maneja JP desde el Hub → ícono de persona → Permisos: cada perfil tiene, para cada función, Habilitada, Pide permiso u Oculta.',
      pasos: [
        'Funciones de Documentos: ver facturas y tickets, ver depósitos, ver recibos de Tesorería, ver lo observado por la oficina, tildar como controlado, observar o rechazar, sacar un control, recibos de sueldo, vacaciones y ver los otros locales.',
        'Oculta: la pestaña o el botón no aparece. Si tu perfil no tiene ninguna función de Documentos, no podés entrar al módulo.',
        'Pide permiso: la pestaña se ve con un candado, o el botón aparece pero al tocarlo se abre la ventana de usuario superior. Ahí pone su usuario y clave PERSONAL alguien que tenga esa función habilitada (y, si es de un local, que tenga ese local); las cuentas de los locales y de la oficina nunca autorizan. Queda habilitado 8 horas en esa computadora y no se guarda nada.',
        'Recibos de sueldo es la excepción: el candado se abre con la cara o con el usuario personal de Marisa (o de un administrador).',
        'Tildar como controlado, además del permiso, se hace desde la cuenta de la oficina o un administrador: con usuario personal el tilde no aparece.',
        'Locales: cada persona tiene uno o varios. Sin "ver los otros locales", ves solo lo de tu local; si tenés varios, elegís arriba, al lado del título, en cuál estás trabajando.',
        '📷 Registra quién: si JP marcó una función con "📷 Registra quién" en el Hub, al usarla se pide quién la está haciendo (por la cara, o tocando tu nombre en la lista); con usuario personal se anota solo. Si cerrás esa ventana, la acción no se hace. En Documentos se registra al tildar o sacar un control, al observar o levantar una observación, al rechazar un archivo y al rechazar una firma. Los tildes y rechazos de recibos de sueldo cuentan como "Ver y controlar recibos de sueldo". No se guarda ninguna foto: JP lo ve en Hub → Permisos → Registro.',
        '📷 Cámara y fichador: en las compus donde corre el fichador por cámara (terminales y servers de los locales, Administración, Depósito), el fichador tiene la cámara tomada todo el día. Cuando Documentos necesita la cara, le pide solo al fichador que la suelte un momento y, al terminar, le avisa que siga: no hay que hacer nada. Si igual aparece "La cámara está ocupada por otro programa", pausá el fichador desde su ícono al lado del reloj, probá de nuevo y después tocá Seguir (si te olvidás, el fichador vuelve solo a los 3 minutos). Si en cambio sale el cartel «Chrome no deja que el sistema le pida la cámara al fichador» (o la pastilla «Chrome te va a preguntar…»), lo que falta es un permiso de Chrome en esa compu: tocá «Permitir» en el cartelito de Chrome, o el candado al lado de la dirección → «Aplicaciones en el dispositivo» → «Permitir». Se hace una sola vez por compu (19-nov). Siempre queda la opción de tocar tu nombre en la lista.',
        '👁 Ver como: desde el Hub, JP puede entrar a Documentos viendo exactamente lo que ve otra cuenta (arriba aparece el cartel "Viendo como … · solo lectura"). Es solo para mirar: las listas, los tildes y los archivos se ven y se abren igual, pero tildar, sacar un control, observar, rechazar y hablar con Clodi no funcionan. La ventana de usuario superior (candado de Recibos o "pide permiso") se abre igual, para ver que aparece, pero no valida ninguna clave. "Salir" (en el cartel o en el banner) vuelve al Hub con la cuenta de JP.',
      ],
    },
    {
      icon: '🏪', titulo: 'Desde el local (encargadas y cuentas del local)',
      desc: 'Las encargadas y las cuentas de los locales ven SOLO los documentos de su local, sin poder modificarlos (según los permisos de su perfil en el Hub).',
      pasos: [
        'Al lado del título aparece el local (Alcorta, Unicenter, Oficina); si tenés más de uno, ahí mismo elegís en cuál estás trabajando. Solo se ven las pestañas Recibos de tesorería, Facturas y Depósitos.',
        'Las filas en AMARILLO son las observadas por Oficina: debajo de la descripción está el motivo y quién lo observó. Van siempre arriba de la lista.',
        'El número al lado de cada pestaña es la cantidad de documentos observados que hay que corregir. Si alguno no se ve por el filtro de año, aparece la pastilla amarilla "⚠ N observado(s) fuera del filtro": tocándola te lleva a ese año.',
        'En la columna Control: ✔ Oficina ya lo controló · punto gris = todavía no lo revisó · ⚠ observado (el motivo aparece al pasar el mouse).',
        'Para corregir un documento observado se vuelve a Tesorería (subir el archivo correcto o pedir a Oficina que lo anule). Desde acá no se cambia nada.',
      ],
    },
  ];
}

function abrirManual() {
  if (document.getElementById('manual-overlay')) return;
  const items = _manualSecciones();
  const ov = document.createElement('div');
  ov.id = 'manual-overlay';
  ov.innerHTML = `
    <div class="m-box">
      <div class="m-head">
        <span style="font-size:22px;">📖</span>
        <div style="flex:1;">
          <div style="font-weight:700;font-size:16px;">Manual · Documentos</div>
          <div style="font-size:12px;opacity:.85;">Guía rápida de cada herramienta del módulo</div>
        </div>
        <button class="m-close" onclick="cerrarManual()">✕</button>
      </div>
      ${items.map((s, i) => `
        <div class="m-sec">
          <div class="m-tit">${s.icon} ${i + 1}. ${_mEsc(s.titulo)}</div>
          <div class="m-desc">${_mEsc(s.desc)}</div>
          <ul class="m-pasos">${s.pasos.map(p => `<li>${_mEsc(p)}</li>`).join('')}</ul>
        </div>`).join('')}
      <div class="m-foot">💡 Este manual se actualiza junto con el sistema. ¿Falta algo o no funciona? Avisale a JP.</div>
    </div>`;
  document.body.appendChild(ov);
  _manualLupa(ov);
  document.body.style.overflow = 'hidden';
}

function cerrarManual() {
  const ov = document.getElementById('manual-overlay');
  if (ov) ov.remove();
  document.body.style.overflow = '';
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') cerrarManual(); });

(function _manualInit() {
  const css = document.createElement('style');
  css.textContent = `
    #manual-overlay{position:fixed;inset:0;background:rgba(15,23,42,.55);z-index:9999;display:flex;align-items:flex-start;justify-content:center;padding:20px 12px;overflow-y:auto;-webkit-overflow-scrolling:touch;}
    #manual-overlay .m-box{background:#f8fafc;border-radius:14px;max-width:760px;width:100%;padding-bottom:6px;box-shadow:0 20px 60px rgba(0,0,0,.3);}
    #manual-overlay .m-head{position:sticky;top:0;background:#6b21a8;color:#fff;padding:14px 18px;border-radius:14px 14px 0 0;display:flex;align-items:center;gap:10px;z-index:1;}
    #manual-overlay .m-close{background:rgba(255,255,255,.18);border:none;color:#fff;font-size:16px;border-radius:8px;padding:6px 11px;cursor:pointer;}
    #manual-overlay .m-sec{background:#fff;border:1px solid #e2e8f0;border-left:4px solid #6b21a8;border-radius:10px;margin:14px 14px 0;padding:14px 18px;}
    #manual-overlay .m-tit{font-weight:700;font-size:15px;margin-bottom:4px;color:#581c87;}
    #manual-overlay .m-desc{font-size:13px;color:#475569;margin-bottom:8px;}
    #manual-overlay .m-pasos{margin:0 0 2px 18px;padding:0;font-size:13px;line-height:1.65;color:#334155;}
    #manual-overlay .m-pasos li{margin-bottom:4px;}
    #manual-overlay .m-foot{margin:16px 14px 12px;background:#fef3c7;border-left:4px solid #d97706;border-radius:8px;padding:11px 14px;font-size:12.5px;color:#92400e;}`;
  document.head.appendChild(css);

  const nav = document.querySelector('nav.tabs');
  if (nav) {
    const b = document.createElement('button');
    b.title = 'Manual';
    b.innerHTML = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg><span class="lb">Manual</span>';
    b.onclick = () => abrirManual();
    nav.appendChild(b);
  }
})();

// ── 🔍 Lupa del manual (29-sep, pedido Contreras): busca por palabra, sin tildes ni mayúsculas.
//    Deja solo las secciones que la contienen, dentro de ellas los pasos que la contienen,
//    y resalta la palabra. Mismo bloque en todos los módulos (el de RRHH usa _mLupaFiltrar).
function _mLupaNorm(s){ return String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase(); }
function _mLupaMarcar(el, q){
  const nodos = [], w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  while (w.nextNode()) nodos.push(w.currentNode);
  nodos.forEach(n => {
    const t = n.nodeValue; let norm = '', mapa = [];
    for (let i = 0; i < t.length; i++){ const c = _mLupaNorm(t[i]); for (let k = 0; k < c.length; k++){ norm += c[k]; mapa.push(i); } }
    let desde = 0, pos, frag = null, ult = 0;
    while (q && (pos = norm.indexOf(q, desde)) >= 0){
      frag = frag || document.createDocumentFragment();
      const a = mapa[pos], b = mapa[pos + q.length - 1] + 1;
      if (a > ult) frag.appendChild(document.createTextNode(t.slice(ult, a)));
      const m = document.createElement('mark'); m.textContent = t.slice(a, b);
      m.style.cssText = 'background:#fde047;color:inherit;padding:0 1px;border-radius:3px'; frag.appendChild(m);
      ult = b; desde = pos + q.length;
    }
    if (frag){ if (ult < t.length) frag.appendChild(document.createTextNode(t.slice(ult))); n.parentNode.replaceChild(frag, n); }
  });
}
function _mLupaFiltrar(cont, selSec, texto, info){
  if (!cont) return;
  const q = _mLupaNorm(String(texto || '').trim());
  let vistas = 0;
  cont.querySelectorAll(selSec).forEach(sec => {
    if (sec.dataset.mOrig == null) sec.dataset.mOrig = sec.innerHTML; else sec.innerHTML = sec.dataset.mOrig;
    if (!q){ sec.style.display = ''; return; }
    const lis = [...sec.querySelectorAll('li')];
    const enLis = lis.filter(li => _mLupaNorm(li.textContent).includes(q));
    const hay = _mLupaNorm(sec.textContent).includes(q);
    sec.style.display = hay ? '' : 'none';
    if (!hay) return;
    vistas++;
    if (enLis.length) lis.forEach(li => { if (!enLis.includes(li)) li.style.display = 'none'; });
    _mLupaMarcar(sec, q);
  });
  if (info) info.textContent = !q ? '' : vistas ? `${vistas} ${vistas === 1 ? 'sección' : 'secciones'} con «${String(texto).trim()}»` : `No encontré «${String(texto).trim()}» en el manual.`;
  const primera = q && cont.querySelector('mark');
  if (primera) primera.scrollIntoView({block: 'center', behavior: 'smooth'});
}
function _manualLupa(ov){
  const head = ov && ov.querySelector('.m-head'); if (!head) return;
  head.style.flexWrap = 'wrap';
  const box = document.createElement('div');
  box.style.cssText = 'flex-basis:100%;display:flex;gap:8px;align-items:center;margin-top:8px';
  box.innerHTML = '<input type="search" placeholder="🔍 Buscar en el manual (por ej.: equivalencias, remito, echeq)…" '
    + 'style="flex:1;min-width:0;padding:8px 11px;border-radius:9px;border:none;font-size:14px;color:#0f172a;font-family:inherit">'
    + '<span class="m-lupa-info" style="font-size:12px;opacity:.9;white-space:nowrap"></span>';
  head.appendChild(box);
  const inp = box.querySelector('input'), info = box.querySelector('.m-lupa-info');
  let t = null;
  inp.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => _mLupaFiltrar(ov, '.m-sec', inp.value, info), 250); });
  inp.addEventListener('keydown', e => { if (e.key === 'Escape' && inp.value){ e.stopPropagation(); inp.value = ''; _mLupaFiltrar(ov, '.m-sec', '', info); } });
  setTimeout(() => inp.focus(), 50);
}
