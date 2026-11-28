# Allen Shop API (`allen-shop-api`)

API REST construida con **Node.js**, **Express** y **Mongoose**, conectada a **MongoDB Atlas**, para la gestión de inventario, clientes y ventas del proyecto **Allen_Shop**, acompañada de una interfaz web base (`index.html`) habilitada mediante CORS.

## Características principales

* **Arquitectura Modelo-Controlador-Ruta (MVC):** organización clara en `models/`, `controllers/` y `routes/`.
* **CRUD completo:** gestión de **Productos**, **Clientes** y **Ventas**.
* **Control automático de inventario:** al registrar una venta (`POST /api/ventas`), se valida la existencia del producto y el stock disponible, descontando unidades de forma segura y revirtiendo o restaurando inventario si ocurre un error al guardar o al eliminar/anular una venta.
* **Integración web y pruebas:** incluye `index.html` en la raíz con `cors` y `express.json()` configurados en `index.js` para listar productos y registrar compras, además de haber sido probada con Thunder Client.

## Estructura del proyecto

```text
allen-shop-api/
├── controllers/
│   ├── clienteController.js
│   ├── productoController.js
│   └── ventaController.js
├── models/
│   ├── Cliente.js
│   ├── Producto.js
│   └── Venta.js
├── routes/
│   ├── clienteRoutes.js
│   ├── productoRoutes.js
│   └── ventaRoutes.js
├── .env.example
├── .gitignore
├── index.html
├── index.js
└── package.json