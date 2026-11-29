# Índice de fotos de Drive por código

Este Apps Script genera un índice de las imágenes de la carpeta configurada en `Code.gs`. El nombre del archivo se usa como código; funciona con `COM-001` y también con `COM-001.jpg` (la extensión se ignora). No hace falta registrar enlaces individuales.

## Publicación

1. Abrí [script.google.com](https://script.google.com/) con la cuenta propietaria de la carpeta y creá un proyecto.
2. Copiá el contenido de `Code.gs` en el editor y guardalo.
3. En **Implementar → Nueva implementación**, elegí **Aplicación web**.
4. Configurá **Ejecutar como: Yo** y el acceso según las opciones que permita la cuenta para que el catálogo público pueda leer el índice. Autorizá el acceso a Drive.
5. Copiá la URL terminada en `/exec`.

El catálogo todavía debe configurarse para consumir esa URL como JSONP. No se debe compartir ni insertar una clave privada en el HTML público. La ejecución pública del endpoint deja visible el índice y las imágenes de la carpeta, que ya es pública por enlace.
