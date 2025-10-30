:- use_module(library(http/json)).
% ==========================================
%      Árbol Genealógico Inteligente
%      (versión portable y auto-guardado)
% ==========================================

:- dynamic padre/2.
:- dynamic madre/2.
:- dynamic pareja_de/2.
:- dynamic caracteristica/2.

% --- Ajustar carpeta de trabajo automáticamente ---
:- prolog_load_context(directory, Dir),
   working_directory(_, Dir).

% --- Inicialización automática ---
:- initialization(inicializar).

inicializar :-
    writeln('=== Sistema de Árbol Genealógico ==='),
    
    % Verificar y crear estructura de directorios NUEVA
    ( exists_directory('../..') ->
        writeln(' Estructura backend/ detectada.')
    ;
        writeln(' Estructura de proyecto detectada.')
    ),
    
    % Cargar datos desde el archivo en la MISMA carpeta
    ( exists_file('arbol_guardado.pl') ->
        consult('arbol_guardado.pl'),
        writeln(' ✓ Datos cargados desde arbol_guardado.pl')
    ;
        writeln(' ℹ No se encontró arbol_guardado.pl, iniciando vacío.'),
        writeln('   Usa agregar_padre/2, agregar_madre/2, etc. para agregar datos.')
    ),
    
    % Mostrar comandos disponibles
    lista,
    nl,
    writeln('Sistema listo. Los datos se guardarán en: arbol_guardado.pl').


% ------------------------------------------
% --- Lista de Comandos 
% ------------------------------------------

lista :-
    nl,
    writeln('============================================'),
    writeln('         COMANDOS - ARBOL GENEALOGICO        '),
    writeln('        Victor Rodriguez y Andres Ribera        '),
    writeln('============================================'),
    writeln('SISTEMA DE PREGUNTAS NATURALES:'),
    writeln('   p("¿quien es la madre de zeus?").'),
    writeln('   p("padre de apolo").'),
    writeln('   p("pareja de zeus").'),
    writeln('   p("hijos de cronos").'),
    writeln('   p("abuelo de apolo").'),
    writeln('   p("generacion de zeus").'),
    writeln('--------------------------------------------'),
    writeln('1. Agregar padre          -> agregar_padre(Padre, Hijo).'),
    writeln('2. Agregar madre          -> agregar_madre(Madre, Hijo).'),
    writeln('3. Agregar pareja         -> agregar_pareja(Persona1, Persona2).'),
    writeln('4. Agregar caracteristicas-> agregar_caracteristica(Nombre, Texto).'),
    writeln('5. Consultar padre        -> consultar_padre(Padre, Hijo).'),
    writeln('6. Consultar madre        -> consultar_madre(Madre, Hijo).'),
    writeln('7. Consultar pareja       -> consultar_pareja(Persona1, Persona2).'),
    writeln('8. Consultar progenitor   -> consultar_progenitor(Progenitor, Hijo).'),
    writeln('9. Ver informacion persona-> info(Nombre).'),
    writeln('10. Guardar arbol manual  -> guardar_arbol.'),
    writeln('11. Recorrido DFS         -> dfs(Nombre).'),
    writeln('12. Recorrido BFS         -> bfs(Nombre).'),
    writeln('13. Camino mas corto      -> dijkstra(Inicio, Fin, C, D).'),
    writeln('14. Arbol expansión mínima-> kruskal(Arbol).'),
    writeln('15. Mostrar arbol completo-> mostrar_arbol.'),
    writeln('16. Exportar JSON         -> exportar_json.'),
    writeln('17. Exportar JavaScript   -> exportar_js.'),
    writeln('--------------------------------------------'),
    writeln(' Para volver a ver esta lista: lista.'),
    writeln('============================================').


% ------------------------------------------
% --- Reglas ---
% ------------------------------------------

% progenitor(X, Y): X es padre o madre de Y
progenitor(X, Y) :- padre(X, Y).
progenitor(X, Y) :- madre(X, Y).

% pareja(X, Y): simétrica
pareja(X, Y) :- pareja_de(X, Y); pareja_de(Y, X).

% ------------------------------------------
% --- Predicados para agregar ---
% ------------------------------------------

agregar_padre(Padre, Hijo) :-
    assertz(padre(Padre, Hijo)),
    format(' Se agrego el padre ~w de ~w.~n', [Padre, Hijo]),
    guardar_arbol.

agregar_madre(Madre, Hijo) :-
    assertz(madre(Madre, Hijo)),
    format(' Se agrego la madre ~w de ~w.~n', [Madre, Hijo]),
    guardar_arbol.

agregar_pareja(Persona1, Persona2) :-
    assertz(pareja_de(Persona1, Persona2)),
    assertz(pareja_de(Persona2, Persona1)),
    format(' Se agrego la pareja: ~w y ~w.~n', [Persona1, Persona2]),
    guardar_arbol.

agregar_caracteristica(Nombre, Texto) :-
    ( retract(caracteristica(Nombre, _)) ; true ), % reemplaza si ya existe
    assertz(caracteristica(Nombre, Texto)),
    format(' Se agrego/actualizo la caracteristica de ~w.~n', [Nombre]),
    guardar_arbol.

% ------------------------------------------
% --- Consultas ---
% ------------------------------------------

consultar_padre(Padre, Hijo) :-
    padre(Padre, Hijo),
    format(' ~w es el padre de ~w.~n', [Padre, Hijo]).

consultar_madre(Madre, Hijo) :-
    madre(Madre, Hijo),
    format(' ~w es la madre de ~w.~n', [Madre, Hijo]).

consultar_pareja(X, Y) :-
    pareja(X, Y),
    format(' ~w es pareja de ~w.~n', [X, Y]).

consultar_progenitor(Progenitor, Hijo) :-
    progenitor(Progenitor, Hijo),
    format(' ~w es progenitor de ~w.~n', [Progenitor, Hijo]).

% ------------------------------------------
% --- Información completa de una persona ---
% ------------------------------------------

info(Nombre) :-
    format('~n--- Informacion de ~w ---~n', [Nombre]),

    % Características
    (caracteristica(Nombre, Texto) ->
        format(' Caracteristicas: ~w~n', [Texto]);
        writeln(' Caracteristicas: No registradas')),

    % Padre
    (padre(P, Nombre) ->
        format(' Padre: ~w~n', [P]);
        writeln(' Padre: Desconocido')),

    % Madre
    (madre(M, Nombre) ->
        format(' Madre: ~w~n', [M]);
        writeln(' Madre: Desconocida')),

    % Hijos
    findall(H, progenitor(Nombre, H), Hijos),
    (Hijos \= [] ->
        format(' Hijos: ~w~n', [Hijos]);
        writeln(' Hijos: Ninguno')),

    % Pareja
    (pareja(Nombre, Pareja) ->
        format(' Pareja: ~w~n', [Pareja]);
        writeln(' Pareja: Ninguna')),

    writeln('-----------------------------------').

% ==========================================
%   Recorrido en Profundidad (DFS)
% ==========================================

% dfs(+Inicio)
% Muestra en consola el recorrido DFS del árbol familiar
dfs(Inicio) :-
    (   caracteristica(Inicio, _) ; padre(Inicio, _) ; madre(Inicio, _) ; pareja_de(Inicio, _) ; padre(_, Inicio) ; madre(_, Inicio) ),
    !,
    writeln('\n  RECORRIDO EN PROFUNDIDAD (DFS)'),
    writeln('-------------------------------------------'),
    dfs_rec(Inicio, []),
    writeln('-------------------------------------------'),
    format('Fin del recorrido desde "~w".~n', [Inicio]).
dfs(Inicio) :-
    format(' El personaje "~w" no existe en el árbol genealógico.~n', [Inicio]).

% --- Caso base y recursión ---
dfs_rec(Nombre, Visitados) :-
    member(Nombre, Visitados), !.  % evita ciclos
dfs_rec(Nombre, Visitados) :-
    format(' Visitando: ~w~n', [Nombre]),

    % Encontrar hijos (por padre o madre)
    findall(H, (padre(Nombre, H) ; madre(Nombre, H)), Hijos),

    % Encontrar pareja (si existe)
    findall(Pa, pareja_de(Nombre, Pa), Parejas),

    append(Hijos, Parejas, Conexiones),
    dfs_lista(Conexiones, [Nombre|Visitados]).

dfs_lista([], _).
dfs_lista([X|Resto], Visitados) :-
    dfs_rec(X, Visitados),
    dfs_lista(Resto, Visitados).


% ==========================================
%   Recorrido en Anchura (BFS)
% ==========================================

% bfs(+Inicio)
% Realiza un recorrido en anchura (Breadth-First Search)
bfs(Inicio) :-
    (   caracteristica(Inicio, _) ; padre(Inicio, _) ; madre(Inicio, _) ; pareja_de(Inicio, _) ; padre(_, Inicio) ; madre(_, Inicio) ),
    !,
    writeln('\n RECORRIDO EN ANCHURA (BFS)'),
    writeln('-------------------------------------------'),
    bfs_rec([Inicio], []),
    writeln('-------------------------------------------'),
    format('Fin del recorrido BFS desde "~w".~n', [Inicio]).
bfs(Inicio) :-
    format('El personaje "~w" no existe en el árbol genealógico.~n', [Inicio]).

% --- Caso base ---
bfs_rec([], _) :- !.

% --- Caso recursivo ---
bfs_rec([Actual|Resto], Visitados) :-
    (   member(Actual, Visitados)
    ->  bfs_rec(Resto, Visitados)
    ;   format('Visitando: ~w~n', [Actual]),
        % Hijos
        findall(H, (padre(Actual, H) ; madre(Actual, H)), Hijos),
        % Parejas
        findall(Pa, pareja_de(Actual, Pa), Parejas),
        append(Hijos, Parejas, Conexiones),
        append(Resto, Conexiones, NuevaCola),
        bfs_rec(NuevaCola, [Actual|Visitados])
    ).


% ==========================================
%   ALGORITMO DE DIJKSTRA (Camino mas corto)
% ==========================================

% Conexión entre dos nodos (peso = 1)
conexion(X, Y, 1) :- padre(X, Y).
conexion(X, Y, 1) :- madre(X, Y).
conexion(X, Y, 1) :- pareja_de(X, Y).
conexion(X, Y, 1) :- pareja_de(Y, X).
conexion(X, Y, 1) :- padre(Y, X).
conexion(X, Y, 1) :- madre(Y, X).

% --- Dijkstra principal ---
dijkstra(Inicio, Fin, Camino, Distancia) :-
    dijkstra_aux([0-[Inicio]], [], Fin, RevCamino, Distancia),
    reverse(RevCamino, Camino),
    format('\n generaciones desde "~w" a "~w": ~w~n', [Inicio, Fin, Camino]),
    format('Distancia total: ~w~n', [Distancia]).

% --- Caso base: se llega al destino ---
dijkstra_aux([Dist-[Fin|Camino]|_], _, Fin, [Fin|Camino], Dist).

% --- Caso recursivo ---
dijkstra_aux([Dist-[Actual|Camino]|Resto], Visitados, Fin, ResultadoCamino, ResultadoDist) :-
    member(Actual, Visitados), !,
    dijkstra_aux(Resto, Visitados, Fin, ResultadoCamino, ResultadoDist).

dijkstra_aux([Dist-[Actual|Camino]|Resto], Visitados, Fin, ResultadoCamino, ResultadoDist) :-
    findall(DistNueva-[Vecino,Actual|Camino],
        (conexion(Actual, Vecino, Costo), \+ member(Vecino, Visitados), DistNueva is Dist + Costo),
        Nuevos),
    append(Resto, Nuevos, Pendientes),
    sort(Pendientes, ColaOrdenada), % ordena por distancia
    dijkstra_aux(ColaOrdenada, [Actual|Visitados], Fin, ResultadoCamino, ResultadoDist).


% ==========================================
%       ALGORITMO DE KRUSKAL EN PROLOG
% ==========================================

% Cada relacion (arista) tiene peso 1
arista(X, Y, 1) :- padre(X, Y).
arista(X, Y, 1) :- madre(X, Y).
arista(X, Y, 1) :- pareja_de(X, Y).
arista(X, Y, 1) :- pareja_de(Y, X).
arista(X, Y, 1) :- padre(Y, X).
arista(X, Y, 1) :- madre(Y, X).

% --- UNION-FIND simple (representacion de conjuntos disjuntos) ---
find(X, [conjunto(Raiz, Miembros)|_], Raiz) :- member(X, Miembros), !.
find(X, [_|Resto], Raiz) :- find(X, Resto, Raiz).

union(X, Y, Conjuntos, NuevosConjuntos) :-
    find(X, Conjuntos, RaizX),
    find(Y, Conjuntos, RaizY),
    ( RaizX == RaizY ->
        NuevosConjuntos = Conjuntos  % ya estan conectados
    ;
        remover_conjunto(RaizX, Conjuntos, Temp1),
        remover_conjunto(RaizY, Temp1, Temp2),
        miembros(RaizX, Conjuntos, MiembrosX),
        miembros(RaizY, Conjuntos, MiembrosY),
        append(MiembrosX, MiembrosY, NuevosMiembros),
        append([conjunto(RaizX, NuevosMiembros)], Temp2, NuevosConjuntos)
    ).

remover_conjunto(_, [], []).
remover_conjunto(Raiz, [conjunto(Raiz,_)|Resto], Resto) :- !.
remover_conjunto(Raiz, [X|Resto], [X|Resultado]) :-
    remover_conjunto(Raiz, Resto, Resultado).

miembros(Raiz, [conjunto(Raiz, Miembros)|_], Miembros) :- !.
miembros(Raiz, [_|Resto], Miembros) :- miembros(Raiz, Resto, Miembros).

% --- Inicializa los conjuntos disjuntos ---
crear_conjuntos(Conjuntos) :-
    findall(N, (padre(N,_); madre(N,_); pareja_de(N,_); padre(_,N); madre(_,N)), NombresRep),
    sort(NombresRep, Nombres),
    findall(conjunto(N, [N]), member(N, Nombres), Conjuntos).

% --- Kruskal principal ---
kruskal(Arbol) :-
    findall(peso(Peso, A, B), arista(A, B, Peso), Aristas),
    sort(Aristas, AristasOrdenadas),
    crear_conjuntos(ConjInicial),
    kruskal_aux(AristasOrdenadas, ConjInicial, [], Arbol),
    writeln('\n Arbol de expansion minima (Kruskal):'),
    imprimir_arbol(Arbol).

kruskal_aux([], _, Arbol, Arbol).
kruskal_aux([peso(P, A, B)|Resto], Conjuntos, ArbolActual, ArbolFinal) :-
    find(A, Conjuntos, RaizA),
    find(B, Conjuntos, RaizB),
    ( RaizA == RaizB ->
        kruskal_aux(Resto, Conjuntos, ArbolActual, ArbolFinal)  % evitar ciclo
    ;
        union(A, B, Conjuntos, NuevosConjuntos),
        append(ArbolActual, [arista(A,B,P)], NuevoArbol),
        kruskal_aux(Resto, NuevosConjuntos, NuevoArbol, ArbolFinal)
    ).

% --- Imprimir resultado ---
imprimir_arbol([]).
imprimir_arbol([arista(A,B,P)|Resto]) :-
    format('~w <--> ~w (peso ~w)~n', [A,B,P]),
    imprimir_arbol(Resto).

% ==========================================
%   SISTEMA DE PREGUNTAS NATURALES (INTEGRADO)
% ==========================================

p(Pregunta) :- pregunta(Pregunta).


pregunta(Q) :-
    % convertir a string y normalizar
    ( atom(Q) -> atom_string(Q, Qs) ; Qs = Q ),
    string_lower(Qs, Qlow),
    quitar_signos(Qlow, Qclean),
    split_string(Qclean, " ", " \t\n", Tokens0),
    quitar_stopwords(Tokens0, Tokens),
    procesar_tokens(Tokens).

quitar_signos(S, Out) :-
    string_chars(S, Chs),
    exclude(caracter_eliminar, Chs, Chs2),
    string_chars(Out, Chs2).

caracter_eliminar(C) :-
    member(C, ['¿','?','¡','!','.','"',',',';',':','(',')','[',']','/','\\','-','–','—']).

quitar_stopwords([], []).
quitar_stopwords([H|T], R) :-
    member(H, ["es","la","el","de","del","a","que","quien","quién","cual","cuál","cuales","cuáles",
              "son","los","las","su","sus","tiene","tienen","por","en","cuál","qué","quienes","quiénes"]),
    !,
    quitar_stopwords(T, R).
quitar_stopwords([H|T], [H|R]) :-
    quitar_stopwords(T, R).

procesar_tokens(Tokens) :-
    ( (member("padres", Tokens) ; member("padre", Tokens), member("madre", Tokens)) ->
        obtener_nombre(Tokens, Nombre), responder_padres(Nombre)
    ; member("padre", Tokens) ->
        obtener_nombre(Tokens, Nombre), responder_padre(Nombre)
    ; member("madre", Tokens) ->
        obtener_nombre(Tokens, Nombre), responder_madre(Nombre)
    ; member("pareja", Tokens) ->
        obtener_nombre(Tokens, Nombre), responder_pareja(Nombre)
    ; (member("hijos", Tokens) ; member("hijo", Tokens)) ->
        obtener_nombre(Tokens, Nombre), responder_hijos(Nombre)
    ; (member("abuelo", Tokens) ; member("abuelos", Tokens)) ->
        obtener_nombre(Tokens, Nombre), responder_abuelo(Nombre)
    ; (member("abuela", Tokens) ; member("abuelas", Tokens)) ->
        obtener_nombre(Tokens, Nombre), responder_abuela(Nombre)
    ; (member("generacion", Tokens) ; member("generación", Tokens)) ->
        obtener_nombre(Tokens, Nombre), responder_generacion(Nombre)
    ; Tokens = [Unico],   % <-- si solo hay un token (nombre directo)
        normalize_name(Unico, NombreAtom),
        responder_nombre(NombreAtom)
    ; format('No entendi la pregunta: ~w~n', [Tokens])
    ).

% obtener_nombre/2: toma tokens y devuelve último token como átomo en minúsculas
obtener_nombre(Tokens, NombreAtom) :-
    reverse(Tokens, [Last|_]),
    normalize_name(Last, NombreAtom).

% normalize_name(StringIn, AtomLower)
% Devuelve el nombre en minúsculas como átomo (quita signos al inicio/fin)
normalize_name(Str, AtomLower) :-
    string_lower(Str, Low),
    string_chars(Low, Chs),
    drop_non_alnum_edges(Chs, CleanChars),
    string_chars(CleanStr, CleanChars),
    % convertir a átomo
    atom_string(AtomLower, CleanStr).

drop_non_alnum_edges(Chars, Result) :-
    drop_front_non_alnum(Chars, Temp),
    reverse(Temp, Rev),
    drop_front_non_alnum(Rev, Rev2),
    reverse(Rev2, Result).

drop_front_non_alnum([C|R], R2) :-
    \+ char_type(C, alnum), !, drop_front_non_alnum(R, R2).
drop_front_non_alnum(List, List).

% ---------------------------
% Respuestas (case-insensitive)
% ---------------------------

responder_nombre(Nombre) :-
    atom_to_lower_atom(Nombre, NombreLower),
    (   info(NombreLower)
    ->  true
    ;   info(Nombre)
    ->  true
    ;   format('No se encontro informacion registrada para "~w".~n', [Nombre])
    ).

responder_padres(NombreIn) :-
    atom_to_lower_atom(NombreIn, NameLow),
    (   padre(P, H), downcase_atom(H, HL), HL = NameLow -> Padre = P ; Padre = 'Desconocido' ),
    (   madre(M, H2), downcase_atom(H2, HL2), HL2 = NameLow -> Madre = M ; Madre = 'Desconocida' ),

    format('~nLos padres de ~w son:~n', [NombreIn]),
    format('  Padre: ~w~n', [Padre]),
    format('  Madre: ~w~n', [Madre]),

    (Padre \= 'Desconocido', caracteristica(Padre, DescP) ->
        format('   ~w: ~w~n', [Padre, DescP]) ; true),
    (Madre \= 'Desconocida', caracteristica(Madre, DescM) ->
        format('   ~w: ~w~n', [Madre, DescM]) ; true).

% responder_padre/1
responder_padre(NombreIn) :-
    atom_to_lower_atom(NombreIn, NameLow),
    ( padre(Padre, Child),
      downcase_atom(Child, ChildLow),
      ChildLow = NameLow ->
        format(' El padre de ~w es ~w.~n', [Child, Padre]),
        (caracteristica(Padre, Desc) -> format('   ~w~n', [Desc]);   writeln(': (sin descripcion)')
         ; true)
    ; format('No se encontro el padre de ~w.~n', [NombreIn])
    ).

% responder_madre/1
responder_madre(NombreIn) :-
    atom_to_lower_atom(NombreIn, NameLow),
    ( madre(Madre, Child),
      downcase_atom(Child, ChildLow),
      ChildLow = NameLow ->
        format('La madre de ~w es ~w.~n', [Child, Madre]),
        (caracteristica(Madre, Desc) -> format('   ~w~n', [Desc]);   writeln(': (sin descripcion)')
         ; true)
    ; format('No se encontro la madre de ~w.~n', [NombreIn])
    ).

% responder_pareja/1
responder_pareja(NombreIn) :-
    atom_to_lower_atom(NombreIn, NameLow),
    ( pareja_de(Persona, Pareja), downcase_atom(Persona, PL), PL = NameLow ->
        format('La pareja de ~w es ~w.~n', [Persona, Pareja]),
        (caracteristica(Pareja, D) -> format('   ~w~n', [D]) ; true)
    ; pareja_de(Pareja, Persona2), downcase_atom(Persona2, PL2), PL2 = NameLow ->
        format(' La pareja de ~w es ~w.~n', [Persona2, Pareja]),
        (caracteristica(Pareja, D2) -> format('  ~w~n', [D2])
        ;   writeln(': (sin descripcion)') ; true)
    ; format('No se encontro pareja para ~w.~n', [NombreIn])
    ).

% responder_hijos/1
responder_hijos(NombreIn) :-
    atom_to_lower_atom(NombreIn, NameLow),
    findall(H, (
        ( padre(Parent, H), downcase_atom(Parent, PL), PL = NameLow )
        ;
        ( madre(Parent2, H), downcase_atom(Parent2, PL2), PL2 = NameLow )
    ), HijosRaw),
    sort(HijosRaw, Hijos),
    ( Hijos \= [] ->
        format('Los hijos de ~w son:~n', [NombreIn]),
        forall(member(Hh, Hijos),
            ( format('  - ~w', [Hh]),
              ( caracteristica(Hh, Desc) ->
                    format(': ~w~n', [Desc])
              ;   writeln(': (sin descripcion)')
              )
            )
        )
    ; format('~w no tiene hijos registrados (en la base actual).~n', [NombreIn])
    ).

% responder_abuelo/1 (evita duplicados)
responder_abuelo(NombreIn) :-
    atom_to_lower_atom(NombreIn, NameLow),
    findall(Ab, (
        ( padre(P, Child), downcase_atom(Child, CL), CL = NameLow, padre(Ab, P) )
        ;
        ( madre(P2, Child2), downcase_atom(Child2, CL2), CL2 = NameLow, padre(Ab, P2) )
    ), AbuelosRaw),
    sort(AbuelosRaw, Abuelos),
    ( Abuelos \= [] ->
        format('Los abuelos de ~w son:~n', [NombreIn]),
        forall(member(Ab, Abuelos),
            ( format('  - ~w', [Ab]),
              ( caracteristica(Ab, Desc) ->
                    format(': ~w~n', [Desc])
              ;   writeln(': (sin descripcion)')
              )
            )
        )
    ; format('No se encontraron abuelos para ~w.~n', [NombreIn])
    ).

% responder_abuela/1 (evita duplicados)
responder_abuela(NombreIn) :-
    atom_to_lower_atom(NombreIn, NameLow),
    findall(Ab, (
        ( padre(P, Child), downcase_atom(Child, CL), CL = NameLow, madre(Ab, P) )
        ;
        ( madre(P2, Child2), downcase_atom(Child2, CL2), CL2 = NameLow, madre(Ab, P2) )
    ), AbuelasRaw),
    sort(AbuelasRaw, Abuelas),
    ( Abuelas \= [] ->
        format('Las abuelas de ~w son:~n', [NombreIn]),
        forall(member(Ab, Abuelas),
            ( format('  - ~w', [Ab]),
              ( caracteristica(Ab, Desc) ->
                    format(': ~w~n', [Desc])
              ;   writeln(': (sin descripcio)')
              )
            )
        )
    ; format('No se encontraron abuelas para ~w.~n', [NombreIn])
    ).

% responder_generacion/1: usa dijkstra/4 desde 'caos'
responder_generacion(NombreIn) :-
    atom_to_lower_atom(NombreIn, NameLow),
    % Buscar un átomo destino en la base cuyos downcase_atom coincida con NameLow
    findall(A, (
        ( padre(_,A) ; madre(_,A) ; pareja_de(_,A) ; padre(A,_) ; madre(A,_) ; caracteristica(A,_) )
    ), Atoms0),
    sort(Atoms0, Atoms),
    ( member(Dest, Atoms), downcase_atom(Dest, DestLow), DestLow = NameLow ->
        ( dijkstra(caos, Dest, Camino, Dist) ->
            format('~w pertenece a la generacion numero ~w desde Caos.~n', [Dest, Dist]),
            format(' Camino: ~w~n', [Camino])
        ; format(' ~w existe en la base pero no hay camino desde Caos.~n', [Dest])
        )
    ; format('No se encontro ~w en la base de hechos.~n', [NombreIn])
    ).


% ------------------------------------------
% --- Guardar árbol actual ---
% ------------------------------------------

guardar_arbol :-
    tell('arbol_guardado.pl'),
    listing(padre/2),
    listing(madre/2),
    listing(pareja_de/2),
    listing(caracteristica/2),
    told,
    writeln('✓ Árbol guardado en arbol_guardado.pl').

% ==========================================
%       VISUALIZACIÓN COMPLETA DEL ÁRBOL
% ==========================================

% Mostrar el árbol genealógico completo
mostrar_arbol :-
    writeln('Arbol Genealogico Completo'),
    writeln('--------------------------------------'),
    findall(Raiz, (padre(Raiz,_); madre(Raiz,_)), PosiblesRaices),
    findall(H, (padre(_,H); madre(_,H)), Hijos),
    sort(PosiblesRaices, RaicesUnicas),
    subtract(RaicesUnicas, Hijos, Raices), % Raíces = quienes no tienen progenitor
    ( Raices == [] ->
        writeln('No se encontraron raices del arbol (todos tienen padres/madres)')
    ; 
        forall(member(R, Raices), mostrar_subarbol(R, 0))
    ),
    writeln('--------------------------------------').

% Mostrar un subárbol desde un nodo con indentación
mostrar_subarbol(Persona, Nivel) :-
    tab(Nivel), format(' * ~w~n', [Persona]),
    findall(Hijo, progenitor(Persona, Hijo), Hijos),
    NuevoNivel is Nivel + 4,
    forall(member(H, Hijos), mostrar_subarbol(H, NuevoNivel)).

% ------------------------------------------
% --- Generar grafo ---
% ------------------------------------------

exportar_json :-
    open('../data/grafos.json', write, Stream),
    findall(_{
        tipo: padre,
        origen: P, destino: H
    }, padre(P,H), Padres),
    findall(_{
        tipo: madre,
        origen: M, destino: H
    }, madre(M,H), Madres),
    findall(_{
        tipo: pareja,
        origen: X, destino: Y
    }, pareja_de(X,Y), Parejas),
    append([Padres, Madres, Parejas], Relaciones),
    json_write_dict(Stream, Relaciones, [width(0),]),
    close(Stream),
    writeln('✓ Archivo JSON de grafo generado en ../data/grafos.json').

% ------------------------------------------
% --- Exportar a JavaScript para el navegador ---
% ------------------------------------------

exportar_js :-
    open('../../frontend/web/arbol_guardado.js', write, Stream),
    writeln(Stream, "const personajes = {"),
    % Encontrar todos los nombres únicos que aparecen en cualquier relación
    findall(N, (padre(N,_); madre(N,_); pareja_de(N,_); padre(_,N); madre(_,N); caracteristica(N,_)), NombresRepetidos),
    sort(NombresRepetidos, Nombres),  % eliminar duplicados
    exportar_personajes(Nombres, Stream),
    writeln(Stream, "};"),
    close(Stream),
    writeln('Archivo ../../frontend/web/arbol_guardado.js generado correctamente.').

exportar_personajes([], _).
exportar_personajes([N|Resto], Stream) :-
    ( caracteristica(N, C) -> true ; C = "Sin descripcion" ),
    ( padre(P, N) -> true ; P = "Desconocido" ),
    ( madre(M, N) -> true ; M = "Desconocida" ),
    findall(H, (padre(N, H); madre(N, H)), Hijos),
    ( pareja_de(N, Pa) -> true ; Pa = "Ninguna" ),

    % 🔹 Convertir hijos a formato ["hijo1", "hijo2"]
    ( Hijos = [] ->
        HijosStr = ""
    ;
        atomics_to_string(Hijos, '", "', HijosStr)
    ),

    format(Stream, '  "~w": {~n', [N]),
    format(Stream, '    caracteristicas: "~w",~n', [C]),
    format(Stream, '    padre: "~w",~n', [P]),
    format(Stream, '    madre: "~w",~n', [M]),
    format(Stream, '    hijos: ["~w"],~n', [HijosStr]),
    format(Stream, '    pareja: "~w"~n', [Pa]),
    (Resto == [] -> writeln(Stream, "  }") ; writeln(Stream, "  },") ),
    exportar_personajes(Resto, Stream).

% ---------------------------
% Utilidades
% ---------------------------

% Convierte string/átomo a átomo ya en minúsculas
atom_to_lower_atom(X, LowerAtom) :-
    ( atom(X) -> atom_string(X, S) ; S = X ),
    string_lower(S, Sl),
    atom_string(LowerAtom, Sl).
