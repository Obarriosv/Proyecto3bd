
// Caso inválido RF1/RF2: calificación fuera del rango permitido.
try {
  db.resenas.insertOne({
    reseniaId: NumberInt(999001),
    hotelId: NumberInt(1),
    hotelNombre: "Hotel Central",
    ciudadId: NumberInt(1),
    ciudadNombre: "Bogota",
    clienteId: NumberInt(1),
    reservaId: NumberInt(999001),
    calificacion: NumberInt(6),
    texto: "Esta reseña debe fallar porque la calificación no puede ser 6.",
    fechaCreacion: ISODate("2026-05-25T00:00:00Z"),
    fechaActualizacion: ISODate("2026-05-25T00:00:00Z"),
    estado: "Publicada",
    destacada: false,
    utiles: NumberInt(0),
    usuariosVotaron: []
  });
} catch (e) {
  print("Prueba inválida 1 correcta: MongoDB rechazó calificación fuera de rango.");
  print(e.message);
}

// Caso inválido RF1/RF2: texto vacío.
try {
  db.resenas.insertOne({
    reseniaId: NumberInt(999002),
    hotelId: NumberInt(1),
    hotelNombre: "Hotel Central",
    ciudadId: NumberInt(1),
    ciudadNombre: "Bogota",
    clienteId: NumberInt(1),
    reservaId: NumberInt(999002),
    calificacion: NumberInt(4),
    texto: "",
    fechaCreacion: ISODate("2026-05-25T00:00:00Z"),
    fechaActualizacion: ISODate("2026-05-25T00:00:00Z"),
    estado: "Publicada",
    destacada: false,
    utiles: NumberInt(0),
    usuariosVotaron: []
  });
} catch (e) {
  print("Prueba inválida 2 correcta: MongoDB rechazó texto vacío.");
  print(e.message);
}

// Caso inválido RF1: una reserva no puede tener dos reseñas.
// Se intenta repetir reservaId = 0, que ya viene en la población si fue aprobada.
try {
  db.resenas.insertOne({
    reseniaId: NumberInt(999003),
    hotelId: NumberInt(1),
    hotelNombre: "Hotel Central",
    ciudadId: NumberInt(1),
    ciudadNombre: "Bogota",
    clienteId: NumberInt(1),
    reservaId: NumberInt(0),
    calificacion: NumberInt(4),
    texto: "Esta reseña debe fallar porque repite una reserva ya reseñada.",
    fechaCreacion: ISODate("2026-05-25T00:00:00Z"),
    fechaActualizacion: ISODate("2026-05-25T00:00:00Z"),
    estado: "Publicada",
    destacada: false,
    utiles: NumberInt(0),
    usuariosVotaron: []
  });
} catch (e) {
  print("Prueba inválida 3 correcta: MongoDB rechazó reserva duplicada.");
  print(e.message);
}
