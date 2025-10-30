# Árbol Genealógico de los Dioses Griegos

[![Prolog](https://img.shields.io/badge/Prolog-Logic%20Programming-red)](https://www.swi-prolog.org/)
[![SWI-Prolog](https://img.shields.io/badge/SWI--Prolog-8.4.0-blue)](https://www.swi-prolog.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Version](https://img.shields.io/badge/Version-1.0.0-green)]()

Proyecto en Prolog que implementa un árbol genealógico interactivo de la mitología griega. Incluye persistencia, consultas en lenguaje natural simple, recorridos de grafo (DFS/BFS), búsqueda de caminos (Dijkstra), construcción de árbol de expansión mínima (Kruskal) y exportación para visualización web.

---

## Características principales

- Representación de relaciones familiares: `padre/2`, `madre/2`, `pareja_de/2`.
- Almacenamiento de descripciones con `caracteristica/2`.
- Persistencia automática en `datos/arbol_guardado.pl`.
- Sistema básico de preguntas en lenguaje natural: `p("¿quien es la madre de zeus?").`.
- Recorridos de grafo: `dfs(Nodo).`, `bfs(Nodo).`.
- Camino más corto entre dos nodos (Dijkstra): `dijkstra(Inicio,Fin,Camino,Dist).`.
- Árbol de expansión mínima (Kruskal): `kruskal(Arbol).`.
- Exportación a JSON para la web (`web/grafos.json`) y JS (`web/arbol_guardado.js`).
- Comandos de ayuda impresos al iniciar con `lista/0`.

---

## Estructura del repositorio

- `arbol.pl`              — Código fuente principal en Prolog.
- `datos/arbol_guardado.pl` — Hechos persistidos (ejemplo con dioses y titaness).
- `web/grafos.json`       — Archivo generado por `exportar_json/0` (para visualización).
- `web/arbol_guardado.js` — Archivo generado por `exportar_js/0` (datos para frontend).
- `DOC.md`                — Documentación del código (generada).

---

## Requisitos

- SWI-Prolog (recomendado).  
- Sistema de archivos con permisos para crear carpetas: `datos/` y `web/`.

---

## Instalación y ejecución (Windows / PowerShell)

1. Instala SWI-Prolog desde https://www.swi-prolog.org/
2. Abre PowerShell en la carpeta del proyecto (por ejemplo, usando el Explorador de Windows o `cd`):

```powershell
cd 'C:\Users\manue\OneDrive\Desktop\arbolgenealogico_dioses_griegos'
```

3. Inicia SWI-Prolog y carga el archivo `arbol.pl` (opciones):

```powershell
# Ejecutar interactivo y cargar el script
swipl -s arbol.pl

# O abrir intérprete y luego consultar
swipl
?- [arbol].
```

Al cargar `arbol.pl` se ejecuta la inicialización que crea `datos/` (si hace falta) y consulta `datos/arbol_guardado.pl` si existe, mostrando la lista de comandos.

---

## Uso / Ejemplos de consultas

- Agregar datos:

```prolog
?- agregar_padre(cronos, zeus).
?- agregar_madre(rea, zeus).
?- agregar_pareja(zeus, hera).
?- agregar_caracteristica(zeus, 'Rey de los dioses').
```

- Consultas simples y vistas:

```prolog
?- consultar_padre(P, zeus).
?- info(zeus).
?- dfs(zeus).
?- bfs(zeus).
?- dijkstra(caos, zeus, Camino, Dist).
?- kruskal(Arbol).
?- mostrar_arbol.
?- exportar_json.
?- exportar_js.
```

- Preguntas en lenguaje natural:

```prolog
?- p("¿quien es la madre de zeus?").
?- p("hijos de cronos").
```

Todas las operaciones que modifican la base de hechos llaman automáticamente a `guardar_arbol/0` y actualizan `datos/arbol_guardado.pl`.

---
## Exportación de datos


---

---

## Licencia

Este proyecto se distribuye bajo la licencia MIT. Consulta el archivo `LICENSE` en la raíz del repositorio para ver el texto completo.

Copyright (c) 2025 Victor Manuel Rodriguez Uscategui

---



