# Guía rápida de Git/GitHub para el equipo MemorIA 10X

> Lee esto ANTES de tocar cualquier cosa. 10 minutos ahora te ahorran horas después.

**Importante:** no vas a usar la terminal. Todo lo haces pidiéndole a Claude Code que lo haga por ti, en lenguaje natural. Esta guía te dice **qué pedirle a Claude** en cada situación.

---

## 1. Qué es qué (en cristiano)

- **Repositorio (repo):** la carpeta del proyecto en GitHub. El "cerebro" oficial.
- **Clon:** la copia del repo que está en tu computadora. Vos trabajás acá, no directo en GitHub.
- **Commit:** "guardar un punto en la historia". Cada commit es un paquetito de cambios con una descripción. **Queda solo en tu máquina hasta que hagas push.**
- **Push:** subir tus commits de tu máquina a GitHub. Solo después del push Daniel puede verlos.
- **Pull:** bajar lo que los demás hicieron. **SIEMPRE hacé pull antes de empezar a trabajar.**

Analogía: commit es guardar el Word. Push es mandar el archivo al Drive. Pull es bajar la versión más nueva del Drive.

---

## 2. La rutina diaria (aprendete estas 3 frases)

### ☀️ Al empezar el día / abrir el proyecto

Decile a Claude:

> **"Bajá las últimas novedades del repo"**
>
> o simplemente: **"Hacé pull"**

Claude baja todo lo que Daniel o el propio Claude cambiaron desde ayer. **Si saltás este paso, vas a tener conflictos.**

### 💾 Cuando terminás una tarea o antes de cerrar

Decile a Claude:

> **"Guardá los cambios y subilos al GitHub, el commit es sobre [lo que hiciste]"**
>
> Ejemplos:
> - "Guardá y subí, agregué las métricas de CPA de los ads de la semana"
> - "Hacé commit y push de la planilha de leads que actualicé"
> - "Subí todo al GitHub, ajusté el reporte de conversión del SSEMS"

Claude se encarga de: marcar los archivos cambiados → hacer el commit con buena descripción → mandar al GitHub.

### 📥 Cuando Daniel te avisa por WhatsApp "subí algo nuevo"

Decile a Claude:

> **"Hacé pull, Daniel subió cosas nuevas"**

---

## 3. Frecuencia ideal

| Situación | Qué pedirle a Claude |
|---|---|
| Abriste el proyecto hoy | "Hacé pull" (antes de cualquier otra cosa) |
| Terminaste una tarea chica (10-30 min de trabajo) | "Guardá y subí, hice [X]" |
| Vas a almorzar / pausa larga | "Guardá lo que tengo hasta acá y subilo" |
| Fin del día | "Commit y push de todo lo de hoy" (obligatorio) |
| Daniel avisó "ya subí algo" | "Hacé pull" |

**Regla de oro:** trabajo que no fue empujado (push) no existe. Si se te rompe el notebook, lo perdés.

---

## 4. Errores clásicos y cómo evitarlos

### ❌ Error 1: Olvidarte del pull antes de trabajar
**Qué pasa:** al subir los cambios, Git se queja y aparecen conflictos.
**Cómo evitarlo:** SIEMPRE pedile a Claude "hacé pull" apenas abrís el proyecto. Antes de editar **cualquier** archivo.
**Si ya pasó:** decile a Claude: *"Hay un conflicto, ayudame a resolverlo sin perder nada"*. NO toques los archivos vos mismo.

### ❌ Error 2: Subir archivos gigantes (videos, ZIPs pesados)
**Qué pasa:** el push falla o tarda horas. GitHub rechaza archivos de más de 100MB.
**Cómo evitarlo:** **nunca** pongas videos, audios o ZIPs grandes en las carpetas del repo. Para medios pesados usá Google Drive o Dropbox y pegá el link en un archivo de texto.
**Si tenés que compartir un video con Daniel:** subilo al Drive, copia el link, y en un archivo del proyecto ponés el link. El archivo de texto sí se commitea.

### ❌ Error 3: Editaste el mismo archivo que Daniel al mismo tiempo
**Qué pasa:** conflicto al hacer pull o push.
**Cómo evitarlo:** coordinen por WhatsApp. Antes de editar algo importante, avisá "voy a tocar el archivo X". Cuando subís, avisá "subí X, podés pullear".
**Si ya pasó:** decile a Claude: *"Hay conflicto en [archivo], ayudame"*. Él te guía.

### ❌ Error 4: Pedirle a Claude "forzar" algo
**NO lo hagas.** Si alguna vez te tienta decir "forzalo", "rompé lo que haya", "sobreescribí todo" — **parate**. Hablá con Daniel primero. Forzar push puede borrar trabajo de otros para siempre.

### ❌ Error 5: Guardar contraseñas o tokens en archivos
**Qué pasa:** pegás una API key, contraseña o token en un archivo y lo commiteás. Queda público en la historia de Git.
**Cómo evitarlo:** nunca pegues contraseñas dentro de archivos del proyecto. Si necesitás guardar credenciales, preguntale a Daniel dónde ponerlas.
**Si ya pasó:** avisá a Daniel EN EL MOMENTO. Hay que rotar la contraseña y limpiar el historial.

### ❌ Error 6: Cerrar todo en medio de un commit/push
**Cómo evitarlo:** esperá a que Claude te diga "listo" o "subido". Si ves un spinner girando, no cierres nada.

### ❌ Error 7: "No pasa nada si no hago commit hoy"
**Sí pasa.** Si no hacés push y tu máquina falla, perdés el día entero. Siempre terminá la jornada con un "commit y push de todo".

---

## 5. Frases útiles para decirle a Claude

| Lo que querés | Lo que le decís |
|---|---|
| Empezar el día | *"Hacé pull, quiero las últimas novedades"* |
| Ver qué cambió | *"Mostrame qué archivos cambiaron"* o *"qué está sin guardar"* |
| Guardar tu trabajo | *"Hacé commit y push, trabajé en [X]"* |
| Ver qué hizo el equipo | *"Mostrame los últimos 10 commits"* |
| Resolver algo raro | *"Pasó [esto], ayudame sin romper nada"* |
| Recuperar algo borrado sin querer | *"Borré [archivo] sin querer, se puede recuperar?"* |

Si aparece **cualquier cosa** que no entendés — mensaje raro en rojo, conflicto, error — **PARÁ y preguntá**. No intentes arreglarlo por tu cuenta. Es muy fácil borrar cosas sin querer.

---

## 6. Qué hay en esta carpeta

- `01-projetos/` — lanzamientos en curso (SSEMS, Canal YouTube)
- `02-areas/` — áreas permanentes (Marketing, Ventas, Financiero, Soporte)
- `03-recursos/` — cursos, documentación, transcripciones (los videos quedan fuera de Git)
- `04-arquivos/` — backups y versiones antiguas del método
- `.claude/` — cerebro del proyecto (contexto, agentes, specs de campaña). **No tocar sin avisar.**
- `Metricas Sergio/` — tu carpeta, libre para trabajar

---

## 7. Tu primer día — checklist

1. ✅ Leer esta guía completa
2. ✅ Abrir Claude Code en la carpeta del proyecto
3. ✅ Decirle: *"Hacé pull, es mi primera vez"* → confirmá que bajó todo
4. ✅ Decirle: *"Mostrame la estructura del proyecto"* → familiarizate
5. ✅ Hacer una prueba: crear un archivo de texto en `Metricas Sergio/` llamado `test.txt` con una línea, y pedirle a Claude *"hacé commit y push de este archivo de prueba"*
6. ✅ Avisar a Daniel por WhatsApp: "Ya subí el test, puedes pullear?"
7. ✅ Esperar confirmación de que Daniel lo ve

Si los 7 pasos funcionaron — estás listo para trabajar.

---

**¿Dudas? WhatsApp de Daniel. Mejor preguntar 10 veces que borrar un commit.**
