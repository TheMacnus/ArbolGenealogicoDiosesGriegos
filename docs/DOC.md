# Documentación de `arbol.pl`

## 1. Propósito

`arbol.pl` implementa un "Árbol Genealógico Inteligente" en Prolog para representar relaciones familiares (padre, madre, pareja), consultas en lenguaje natural simple, recorridos de grafo (DFS/BFS), búsqueda de caminos (Dijkstra), y construcción de un árbol de expansión mínima (Kruskal). También incluye persistencia (archivo `datos/arbol_guardado.pl`) y exportación para uso en la web (`web/grafos.json`, `web/arbol_guardado.js`).


## 2. Dependencias y requisitos

- SWI-Prolog (o un intérprete compatible con `library(http/json)`).
- El archivo asume que se puede crear/usar las carpetas `datos/` y `web/` en el directorio del proyecto (las crea automáticamente si no existen).
- `datos/arbol_guardado.pl` contiene hechos serializados (hechos `padre/2`, `madre/2`, `pareja_de/2` y `caracteristica/2`) y se carga al iniciar si existe.


## 3. Inicialización

- Directivas principales:
  - `:- use_module(library(http/json)).`
  - Declaración de hechos dinámicos: `padre/2`, `madre/2`, `pareja_de/2`, `caracteristica/2`.
  - Ajuste del `working_directory` al directorio desde el que se carga el archivo.
  - `:- initialization(inicializar).` llama a `inicializar/0` al cargar el archivo.

- `inicializar/0`:
  - Crea `datos/` si no existe.
  - Si existe `datos/arbol_guardado.pl` lo `consult/1` (carga los hechos guardados).
  - Muestra la lista de comandos con `lista/0`.


## 4. Comandos y ayuda (usar `lista/0`)

`lista/0` imprime en consola los comandos disponibles (ejemplos):
- `agregar_padre(Padre, Hijo).`
- `agregar_madre(Madre, Hijo).`
- `agregar_pareja(Persona1, Persona2).`
- `agregar_caracteristica(Nombre, Texto).`
- `consultar_padre/2`, `consultar_madre/2`, `consultar_pareja/2`, `consultar_progenitor/2`.
- `info(Nombre).`, `guardar_arbol.`, `dfs(Nombre).`, `bfs(Nombre).`, `dijkstra(Inicio,Fin,Camino,Dist).`, `kruskal(Arbol).`, `mostrar_arbol.`, `exportar_json.`, `exportar_js.`


## 5. Representación de datos

- Hechos dinámicos principales:
  - `padre(Padre, Hijo).`
  - `madre(Madre, Hijo).`
  - `pareja_de(Persona, Pareja).` (relación registrada en ambas direcciones al agregar pareja)
  - `caracteristica(Nombre, Texto).`

Estos hechos se guardan automáticamente en `datos/arbol_guardado.pl` cuando se usa cualquiera de los predicados `agregar_*`.


## 6. Predicados para manipulación

- `agregar_padre(Padre, Hijo).` — Añade `padre/2`, imprime mensaje y llama a `guardar_arbol/0`.
- `agregar_madre(Madre, Hijo).` — Añade `madre/2` y guarda.
- `agregar_pareja(Persona1, Persona2).` — Añade `pareja_de/2` en ambas direcciones y guarda.
- `agregar_caracteristica(Nombre, Texto).` — Reemplaza (si existe) y guarda.


## 7. Consultas y vistas

- `consultar_padre/2`, `consultar_madre/2`, `consultar_pareja/2` — imprimen respuestas en consola.
- `consultar_progenitor/2` — consulta general para padre/madre.
- `info(Nombre).` — imprime información completa de una persona: característica, padre, madre, hijos y pareja.


## 8. Persistencia

- `guardar_arbol/0` genera `datos/arbol_guardado.pl` con `listing/1` de los hechos:
  - `padre/2`, `madre/2`, `pareja_de/2`, `caracteristica/2`.
- El archivo resultante es Prolog válido y puede `consult/1` para cargar los hechos.


## 9. Exportación a la web

- `exportar_json/0` genera `web/grafos.json`, una lista de diccionarios con campos `tipo`, `origen`, `destino`, construida a partir de `padre/2`, `madre/2`, `pareja_de/2` y escrita con `json_write_dict/3`.
- `exportar_js/0` genera `web/arbol_guardado.js` que crea un objeto `personajes` con propiedades de cada persona (características, padre, madre, hijos, pareja). Nota: la serialización de `hijos` está construida manualmente y conviene revisar/ajustar si hay nombres con comillas o hijos múltiples (ver sugerencias).


## 10. Recorridos de grafo

- DFS: `dfs(Nodo).` y auxiliares `dfs_rec/2`, `dfs_lista/2`.
  - Evita ciclos usando la lista `Visitados`.
  - Visita hijos y parejas.

- BFS: `bfs(Nodo).` y auxiliar `bfs_rec/2`.
  - Implementa cola de recorrido y evita visitar nodos repetidos.

Ambos imprimen el orden de visita por consola.


## 11. Camino más corto (Dijkstra)

- `conexion/3` modela enlaces con peso 1 (padre/madre/pareja en ambas direcciones).
- `dijkstra(Inicio, Fin, Camino, Distancia).` usa una cola priorizada (lista ordenada por distancia) y unifica `Camino` y `Distancia` al terminar.
- Imprime el camino encontrado y distancia total.

Limitaciones:
- No valida explícitamente que `Inicio` y `Fin` existen antes de correr.
- Implementación basada en listas; adecuada para grafos pequeños.


## 12. Árbol de expansión mínima (Kruskal)

- `arista/3` define aristas (peso 1) para las relaciones.
- Implementación sencilla de Union-Find con listas: `find/3`, `union/4`, `remover_conjunto/3`, `miembros/3`.
- `kruskal(Arbol).` devuelve e imprime la lista de aristas seleccionadas.

Notas: funciona correctamente para el propósito conceptual, pero no está optimizado para grandes conjuntos de nodos.


## 13. Mostrar árbol completo

- `mostrar_arbol/0` busca raíces (personas que aparecen como padre/madre pero no como hijo) y para cada una llama `mostrar_subarbol/2` que imprime recursivamente con indentación.
- `mostrar_subarbol/2` no incluye protección explícita contra ciclos; si la base de hechos contiene ciclos se podrían repetir nodos.


## 14. Sistema de preguntas naturales (básico)

- `p(Pregunta).` -> `pregunta(Pregunta).`
- Flujo:
  - Normalización a minúsculas.
  - Eliminación de signos con `quitar_signos/2`.
  - Eliminación de stopwords con `quitar_stopwords/2`.
  - `procesar_tokens/1` identifica keywords (padre, madre, pareja, hijos, abuelo, generación, etc.) y llama a los predicados de respuesta específicos (`responder_padre/1`, `responder_madre/1`, `responder_hijos/1`, etc.).

Limitaciones:
- Basado en coincidencia de palabras clave y en tomar el último token como nombre; nombres compuestos pueden no detectarse correctamente.
- Respuestas imprimen por consola; algunas comparaciones usan `downcase_atom` para comparación case-insensitive.


## 15. Utilidades y normalización

- `normalize_name/2`, `atom_to_lower_atom/2`, `drop_non_alnum_edges/2` ayudan a normalizar tokens/nombres.
- `quitar_signos/2` y `caracter_eliminar/1` eliminan signos de puntuación específicos.


## 16. Ejemplos de uso

En la consola de SWI-Prolog (carga `arbol.pl`):

```prolog
% Agregar hechos
?- agregar_padre(cronos, zeus).
?- agregar_madre(rea, zeus).
?- agregar_pareja(zeus, hera).
?- agregar_caracteristica(zeus, 'Rey de los dioses').

% Consultas
?- consultar_padre(P, zeus).
?- info(zeus).
?- dfs(zeus).
?- bfs(zeus).
?- dijkstra(caos, zeus, Camino, Dist).
?- kruskal(Arbol).
?- mostrar_arbol.
?- exportar_json.
?- exportar_js.

% Preguntas naturales
?- p("¿quien es la madre de zeus?").
?- p("hijos de cronos").
```


## 17. Observaciones y recomendaciones (sugerencias de mejora)

1. Normalización uniforme: almacenar y consultar nombres siempre en minúsculas para evitar inconsistencias en comparaciones.
2. Proteger `mostrar_subarbol/2` contra ciclos usando una lista de visitados (como hace `dfs`).
3. Mejorar `exportar_js/0` para producir JSON válido y luego escribir `const personajes = <JSON>;` (usar `json_write_dict/3` para serializar correctamente los campos `hijos`).
4. Añadir validaciones en `dijkstra/4` y `kruskal/1` para valores inexistentes.
5. Añadir pruebas unitarias pequeñas (archivo `tests.pl`) con casos de ejemplo y expectativas en Prolog.
6. Para bases más grandes, optimizar Union-Find (con path compression y rank) y usar estructuras de prioridad más eficientes para Dijkstra.


## 18. Archivos relevantes en el proyecto

- `arbol.pl` — código principal (este archivo).
- `datos/arbol_guardado.pl` — hechos de ejemplo/persistidos (se carga automáticamente).  
- `web/grafos.json` — archivo generado por `exportar_json/0`.  
- `web/arbol_guardado.js` — archivo generado por `exportar_js/0`.


## 19. Siguientes pasos que puedo hacer por ti

- Generar automáticamente este `DOC.md` (hecho).
- Implementar las mejoras propuestas (normalización global, proteger `mostrar_subarbol/2`, arreglar `exportar_js` para JSON válido).
- Añadir conjunto básico de tests en Prolog.

Si quieres que implemente alguna de estas mejoras ahora, dime cuál y la aplicaré.
