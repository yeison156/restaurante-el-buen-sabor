# Restaurante El Buen Sabor - Sistema de Reservas

Sistema de reservas online desarrollado con React para el restaurante "El Buen Sabor".

## Características

- ✨ **Interfaz moderna y responsiva** con diseño inspirado en las imágenes proporcionadas
- 📱 **Completamente responsive** para dispositivos móviles y desktop
- 📊 **Dashboard con estadísticas** en tiempo real
- 🔍 **Filtros avanzados** por fecha y estado
- ✅ **Validación de formularios** con mensajes de error
- 🎨 **Animaciones suaves** y transiciones
- 📋 **Gestión completa de reservas** (crear, ver, cancelar)

## Capturas de Pantalla

<p align="center">
  <img src="./assets/a-1.png" alt="Nueva Reserva" width="48%" />
  <img src="./assets/a-0.png" alt="Dashboard" width="48%" />
</p>

## Estructura del Proyecto
```
restaurante-el-buen-sabor/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Header/
│   │   │   ├── Header.js
│   │   │   └── Header.css
│   │   ├── NuevaReserva/
│   │   │   ├── NuevaReserva.js
│   │   │   └── NuevaReserva.css
│   │   └── Dashboard/
│   │       ├── Dashboard.js
│   │       └── Dashboard.css
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## Instalación

1. Clona o descarga el proyecto
2. Instala las dependencias:
```bash
npm install
```

3. Inicia el servidor de desarrollo:
```bash
npm start
```

4. Abre [http://localhost:3000](http://localhost:3000) en tu navegador

## Scripts Disponibles

- `npm start` - Ejecuta la aplicación en modo desarrollo
- `npm run build` - Construye la aplicación para producción
- `npm test` - Ejecuta las pruebas
- `npm run eject` - Eyecta la configuración (irreversible)

## Funcionalidades

### Nueva Reserva
- Formulario completo con validación
- Campos requeridos: nombre, email, teléfono, fecha y hora
- Selección de número de comensales (1-12 personas)
- Campo opcional para solicitudes especiales
- Validación de email y campos requeridos
- Asignación automática de mesa

### Dashboard
- Estadísticas en tiempo real:
  - Total de reservas
  - Reservas de hoy
  - Comensales de hoy
  - Reservas confirmadas
- Lista completa de reservas con información detallada
- Filtros por fecha y estado
- Acciones para editar y cancelar reservas
- Estado vacío cuando no hay reservas

## Tecnologías Utilizadas

- **React 18** - Biblioteca principal
- **CSS3** - Estilos y animaciones
- **Create React App** - Configuración del proyecto
- **JavaScript ES6+** - Lógica de la aplicación

## Características Técnicas

- **Responsive Design**: Adaptable a móviles, tablets y desktop
- **Gestión de Estado**: useState para manejo del estado local
- **Componentización**: Componentes reutilizables y modulares
- **Validación**: Validación de formularios en tiempo real
- **Animaciones**: Transiciones suaves y efectos visuales
- **Iconos**: Emojis para una interfaz amigable

## Personalización

El sistema está diseñado para ser fácilmente personalizable:
- Colores principales en las variables CSS
- Horarios disponibles configurables
- Número máximo de comensales ajustable
- Mensajes y textos modificables

## Próximas Mejoras

- [ ] Persistencia de datos con localStorage/API
- [ ] Edición de reservas existentes
- [ ] Notificaciones por email
- [ ] Selección visual de mesas
- [ ] Reportes y exportación de datos
- [ ] Autenticación de usuarios
- [ ] Calendario visual de reservas

## Autor

Sistema desarrollado para el Restaurante El Buen Sabor con React y Create React App.

## Licencia

Este proyecto es libre para tu negocio. 