# 4V GYM

Aplicación en Angular para gestionar las actividades y los monitores del gimnasio 4V GYM.
Está pensada para tablet/portátil y sigue el diseño de Figma que nos dieron.

## Entorno de desarrollo

- Node.js 22 o superior
- Angular CLI 22
- Visual Studio Code (con la extensión Angular Language Service)
- La mock-api de la carpeta `mock-api` (Express), que simula el backend del `openapi_4vGYM.yaml`

## Cómo arrancarlo

Primero la mock-api (se queda en http://localhost:3000):

```bash
cd mock-api
npm install
npm start
```

Y en otra terminal, la app (http://localhost:4200):

```bash
npm install
npm start
```

La mock-api guarda los datos en memoria, así que al reiniciarla vuelven a estar los de `mock-api/mock-data`.

## Qué hace

**Actividades**
- Se elige el día con el calendario (botón Apply) o con las flechas « » para ir al día anterior o siguiente.
- Cada día tiene 3 bloques fijos: 10:00-11:30, 13:30-15:00 y 17:30-19:00.
- Si un bloque está libre sale en verde (FREE) y con el + se puede añadir una actividad.
- Las actividades se pueden editar (lápiz) y borrar (papelera).
- En el formulario salen tantos selectores de monitor como pida el tipo de actividad (BodyPump 2, Spinning 1...).

**Monitores**
- Carrusel que enseña 3 monitores y se mueve con « ».
- Buscador por nombre.
- Crear (+), editar (lápiz) y borrar (papelera) monitores.
- Si un monitor tiene actividades asignadas no se puede borrar (la API devuelve el error 13 y se avisa con un mensaje).

## Diagrama de componentes

```mermaid
graph TD
    App --> Header
    App --> NavBar
    App --> ActivitiesPage
    App --> MonitorsPage

    ActivitiesPage --> Calendar
    ActivitiesPage --> ActivityCard
    ActivitiesPage --> ActivityForm

    MonitorsPage --> MonitorCard
    MonitorsPage --> MonitorForm
```

- `App` tiene la cabecera, la barra de abajo y el `router-outlet`, donde se cargan las dos páginas (`/actividades` y `/monitores`).
- `Icon` no sale en el diagrama porque lo usan casi todos: tiene todos los iconos SVG del diseño.
- Los componentes hijos reciben los datos con `input()` y avisan al padre con `output()`. Las páginas son las que llaman a los servicios.

Servicios (carpeta `services`), uno por cada recurso de la API:
- `ActivityService`: `/activities`
- `MonitorService`: `/monitors`
- `ActivityTypeService`: `/activity-types`

Modelos (carpeta `models`): `ActivityModel`, `ActivityNewModel`, `ActivityTypeModel` y `MonitorModel`, sacados de los schemas del yaml.

## Para seguir desarrollando

- Los componentes se crean con `npx ng generate component nombre --skip-tests`.
- La URL de la API está en `API_URL`, en `src/app/app.config.ts`.
- Los colores y las fuentes están como variables en `src/styles.scss`.
- Los iconos de cada tipo de actividad están en `public/icons` con el nombre del tipo en minúsculas (`spinning.svg`, `pilates.svg`...). Si se añade un tipo nuevo hay que poner su icono ahí.
- Cosas que faltan: subir la foto del monitor (el campo `photo` ya existe pero no se usa).
