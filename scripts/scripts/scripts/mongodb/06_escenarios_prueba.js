
// ======================================================
// ESCENARIO 1 - Documento inválido para probar validación
// RF1 / RF2
// Debe FALLAR porque calificacion = 8 no cumple rango 1..5
// ======================================================

try {
  db.resenas.insertOne({
    reseniaId: NumberInt(999999),
    hotelId: NumberInt(1),
    hotelNombre: "Hotel Central",
    ciudadId: NumberInt(1),
    ciudadNombre: "Bogota",
    clienteId: NumberInt(1),
    reservaId: NumberInt(999999),
    calificacion: NumberInt(8),
    texto: "Documento inválido para probar validación.",
    fechaCreacion: new Date(),
    fechaActualizacion: new Date(),
    estado: "Publicada",
    destacada: false,
    utiles: NumberInt(0),
    usuariosVotaron: []
  });
  print("ERROR: El documento inválido fue insertado y no debió pasar.");
} catch (e) {
  print("OK: Documento inválido rechazado por MongoDB.");
  print(e.message);
}


// ======================================================
// ESCENARIO 2 - Reservas completadas para probar RF1
// Marca 50 reservas sin reseña como Completada
// ======================================================

const reservasConResena = db.resenas.distinct("reservaId");

const reservasParaCompletar = db.reservas
  .find({
    id_reserva: { $nin: reservasConResena }
  })
  .limit(50)
  .toArray();

reservasParaCompletar.forEach(function(reserva) {
  db.reservas.updateOne(
    { id_reserva: reserva.id_reserva },
    {
      $set: {
        estado_reserva: "Completada"
      }
    }
  );
});

print("Reservas completadas para prueba RF1: " + reservasParaCompletar.length);


// ======================================================
// ESCENARIO 3 - Verificar reservas disponibles para RF1
// ======================================================

print("Reservas completadas sin reseña previa:");
db.reservas.find(
  {
    estado_reserva: "Completada",
    id_reserva: { $nin: db.resenas.distinct("reservaId") }
  },
  {
    _id: 0,
    id_reserva: 1,
    id_usuario: 1,
    id_hotel: 1,
    estado_reserva: 1
  }
).limit(10).forEach(printjson);


// ======================================================
// ESCENARIO 4 - RF1 Crear reseña válida por MongoDB
// Úselo solo si quiere probar directamente en MongoDB.
// Cambie reservaId si ya existe una reseña con ese ID.
// ======================================================

const reservaPrueba = db.reservas.findOne({
  estado_reserva: "Completada",
  id_reserva: { $nin: db.resenas.distinct("reservaId") }
});

if (reservaPrueba) {
  const maxResena = db.resenas.find().sort({ reseniaId: -1 }).limit(1).toArray()[0];
  const nuevoReseniaId = maxResena ? maxResena.reseniaId + 1 : 1;

  const hotel = db.hoteles.findOne({ id_hotel: reservaPrueba.id_hotel });
  const ciudad = hotel ? db.ciudades.findOne({ id_ciudad: hotel.id_ciudad }) : null;

  db.resenas.insertOne({
    reseniaId: NumberInt(nuevoReseniaId),
    hotelId: NumberInt(reservaPrueba.id_hotel),
    hotelNombre: hotel ? hotel.nombre : "Hotel no encontrado",
    ciudadId: ciudad ? NumberInt(ciudad.id_ciudad) : NumberInt(0),
    ciudadNombre: ciudad ? ciudad.nombre : "Ciudad no encontrada",
    clienteId: NumberInt(reservaPrueba.id_usuario),
    reservaId: NumberInt(reservaPrueba.id_reserva),
    calificacion: NumberInt(5),
    texto: "Reseña válida creada para escenario de prueba RF1.",
    fechaCreacion: new Date(),
    fechaActualizacion: new Date(),
    estado: "Publicada",
    destacada: false,
    utiles: NumberInt(0),
    usuariosVotaron: []
  });

  print("OK: Reseña válida creada con reseniaId = " + nuevoReseniaId);
} else {
  print("No hay reservas completadas disponibles sin reseña.");
}


// ======================================================
// ESCENARIO 5 - RF1 negativo: intentar reseña duplicada
// Debe FALLAR si existe índice único sobre reservaId
// ======================================================

const resenaExistente = db.resenas.findOne({});

if (resenaExistente) {
  try {
    const maxResena2 = db.resenas.find().sort({ reseniaId: -1 }).limit(1).toArray()[0];
    const nuevoIdDuplicado = maxResena2 ? maxResena2.reseniaId + 1 : 1000000;

    db.resenas.insertOne({
      reseniaId: NumberInt(nuevoIdDuplicado),
      hotelId: NumberInt(resenaExistente.hotelId),
      hotelNombre: resenaExistente.hotelNombre,
      ciudadId: NumberInt(resenaExistente.ciudadId),
      ciudadNombre: resenaExistente.ciudadNombre,
      clienteId: NumberInt(resenaExistente.clienteId),
      reservaId: NumberInt(resenaExistente.reservaId),
      calificacion: NumberInt(4),
      texto: "Intento duplicado de reseña para la misma reserva.",
      fechaCreacion: new Date(),
      fechaActualizacion: new Date(),
      estado: "Publicada",
      destacada: false,
      utiles: NumberInt(0),
      usuariosVotaron: []
    });

    print("ERROR: Se insertó una reseña duplicada para la misma reserva.");
  } catch (e) {
    print("OK: Reseña duplicada rechazada.");
    print(e.message);
  }
}


// ======================================================
// ESCENARIO 6 - RF2 Editar reseña
// ======================================================

const resenaEditar = db.resenas.findOne({ estado: "Publicada" });

if (resenaEditar) {
  db.resenas.updateOne(
    { reseniaId: resenaEditar.reseniaId },
    {
      $set: {
        calificacion: NumberInt(4),
        texto: "Texto actualizado para escenario de prueba RF2.",
        fechaActualizacion: new Date()
      }
    }
  );

  print("OK: Reseña editada RF2.");
  printjson(db.resenas.findOne(
    { reseniaId: resenaEditar.reseniaId },
    { _id: 0, reseniaId: 1, calificacion: 1, texto: 1, fechaActualizacion: 1 }
  ));
}


// ======================================================
// ESCENARIO 7 - RF3 Eliminar reseña como cliente
// Eliminación lógica
// ======================================================

const resenaEliminarCliente = db.resenas.findOne({ estado: "Publicada" });

if (resenaEliminarCliente) {
  db.resenas.updateOne(
    { reseniaId: resenaEliminarCliente.reseniaId },
    {
      $set: {
        estado: "Eliminada",
        fechaActualizacion: new Date()
      }
    }
  );

  print("OK: Reseña eliminada lógicamente RF3.");
  printjson(db.resenas.findOne(
    { reseniaId: resenaEliminarCliente.reseniaId },
    { _id: 0, reseniaId: 1, estado: 1 }
  ));

  // Se devuelve a Publicada para no afectar otras pruebas
  db.resenas.updateOne(
    { reseniaId: resenaEliminarCliente.reseniaId },
    {
      $set: {
        estado: "Publicada",
        fechaActualizacion: new Date()
      }
    }
  );
}


// ======================================================
// ESCENARIO 8 - RF4 Consultar reseñas de hotel por fecha
// ======================================================

print("RF4 - Reseñas hotel 1 por fecha:");
db.resenas.find(
  {
    hotelId: NumberInt(1),
    estado: "Publicada"
  },
  {
    _id: 0,
    reseniaId: 1,
    hotelNombre: 1,
    calificacion: 1,
    texto: 1,
    fechaCreacion: 1,
    utiles: 1,
    destacada: 1
  }
).sort({ destacada: -1, fechaCreacion: -1 }).limit(10).forEach(printjson);


// ======================================================
// ESCENARIO 9 - RF5 Marcar reseña como útil
// ======================================================

const resenaUtil = db.resenas.findOne({
  estado: "Publicada",
  usuariosVotaron: { $ne: NumberInt(99999) }
});

if (resenaUtil) {
  db.resenas.updateOne(
    {
      reseniaId: resenaUtil.reseniaId,
      usuariosVotaron: { $ne: NumberInt(99999) }
    },
    {
      $inc: { utiles: 1 },
      $push: { usuariosVotaron: NumberInt(99999) },
      $set: { fechaActualizacion: new Date() }
    }
  );

  print("OK: Voto útil registrado RF5.");
  printjson(db.resenas.findOne(
    { reseniaId: resenaUtil.reseniaId },
    { _id: 0, reseniaId: 1, utiles: 1, usuariosVotaron: 1 }
  ));

  // Prueba de voto duplicado
  const duplicado = db.resenas.updateOne(
    {
      reseniaId: resenaUtil.reseniaId,
      usuariosVotaron: { $ne: NumberInt(99999) }
    },
    {
      $inc: { utiles: 1 },
      $push: { usuariosVotaron: NumberInt(99999) }
    }
  );

  if (duplicado.modifiedCount === 0) {
    print("OK: Voto duplicado rechazado RF5.");
  } else {
    print("ERROR: Se permitió voto duplicado RF5.");
  }
}


// ======================================================
// ESCENARIO 10 - RF6 Historial de reseñas propias
// ======================================================

print("RF6 - Historial cliente 1:");
db.resenas.find(
  { clienteId: NumberInt(1) },
  {
    _id: 0,
    reseniaId: 1,
    hotelNombre: 1,
    calificacion: 1,
    texto: 1,
    estado: 1,
    utiles: 1,
    respuestaAdmin: 1
  }
).sort({ fechaCreacion: -1 }).forEach(printjson);


// ======================================================
// ESCENARIO 11 - RF7 Responder reseña
// ======================================================

const resenaResponder = db.resenas.findOne({ estado: "Publicada" });

if (resenaResponder) {
  db.resenas.updateOne(
    { reseniaId: resenaResponder.reseniaId },
    {
      $set: {
        respuestaAdmin: {
          adminId: NumberInt(170),
          texto: "Respuesta oficial agregada durante escenario de prueba RF7.",
          fechaRespuesta: new Date(),
          fechaActualizacion: new Date()
        },
        fechaActualizacion: new Date()
      }
    }
  );

  print("OK: Respuesta administrador guardada RF7.");
  printjson(db.resenas.findOne(
    { reseniaId: resenaResponder.reseniaId },
    { _id: 0, reseniaId: 1, respuestaAdmin: 1 }
  ));
}


// ======================================================
// ESCENARIO 12 - RF8 Moderar/eliminar reseña como admin
// ======================================================

const resenaModerar = db.resenas.findOne({ estado: "Publicada" });

if (resenaModerar) {
  db.resenas.updateOne(
    { reseniaId: resenaModerar.reseniaId },
    {
      $set: {
        estado: "Eliminada",
        fechaActualizacion: new Date()
      }
    }
  );

  print("OK: Reseña moderada/eliminada RF8.");
  printjson(db.resenas.findOne(
    { reseniaId: resenaModerar.reseniaId },
    { _id: 0, reseniaId: 1, estado: 1 }
  ));

  // Se devuelve a Publicada para poder seguir probando
  db.resenas.updateOne(
    { reseniaId: resenaModerar.reseniaId },
    {
      $set: {
        estado: "Publicada",
        fechaActualizacion: new Date()
      }
    }
  );
}


// ======================================================
// ESCENARIO 13 - RF9 Destacar reseña
// Solo una destacada por hotel
// ======================================================

const resenaDestacar = db.resenas.findOne({ estado: "Publicada" });

if (resenaDestacar) {
  db.resenas.updateMany(
    { hotelId: resenaDestacar.hotelId },
    {
      $set: {
        destacada: false,
        fechaActualizacion: new Date()
      }
    }
  );

  db.resenas.updateOne(
    { reseniaId: resenaDestacar.reseniaId },
    {
      $set: {
        destacada: true,
        fechaActualizacion: new Date()
      }
    }
  );

  print("OK: Reseña destacada RF9.");
  db.resenas.find(
    { hotelId: resenaDestacar.hotelId },
    { _id: 0, reseniaId: 1, hotelId: 1, destacada: 1 }
  ).sort({ destacada: -1 }).forEach(printjson);
}


// ======================================================
// ESCENARIO 14 - RFC1 Top hoteles por calificación
// ======================================================

print("RFC1 - Top hoteles por calificación:");
db.resenas.aggregate([
  {
    $match: {
      estado: "Publicada",
      fechaCreacion: {
        $gte: new Date("2025-01-01T00:00:00Z"),
        $lte: new Date("2025-12-31T23:59:59Z")
      }
    }
  },
  {
    $group: {
      _id: {
        hotelId: "$hotelId",
        hotelNombre: "$hotelNombre",
        ciudadNombre: "$ciudadNombre"
      },
      calificacionPromedio: { $avg: "$calificacion" },
      totalResenas: { $sum: 1 }
    }
  },
  { $sort: { calificacionPromedio: -1, totalResenas: -1 } },
  { $limit: 10 }
]).forEach(printjson);


// ======================================================
// ESCENARIO 15 - RFC2 Evolución reputación hotel
// ======================================================

print("RFC2 - Evolución reputación hotel 1 año 2025:");
db.resenas.aggregate([
  {
    $match: {
      hotelId: NumberInt(1),
      estado: "Publicada",
      fechaCreacion: {
        $gte: new Date("2025-01-01T00:00:00Z"),
        $lte: new Date("2025-12-31T23:59:59Z")
      }
    }
  },
  {
    $group: {
      _id: {
        anio: { $year: "$fechaCreacion" },
        mes: { $month: "$fechaCreacion" }
      },
      hotelId: { $first: "$hotelId" },
      hotelNombre: { $first: "$hotelNombre" },
      calificacionPromedio: { $avg: "$calificacion" },
      totalResenas: { $sum: 1 }
    }
  },
  { $sort: { "_id.anio": 1, "_id.mes": 1 } }
]).forEach(printjson);


// ======================================================
// ESCENARIO 16 - RFC3 Comparativo hoteles por ciudad
// ======================================================

print("RFC3 - Comparativo ciudad 1:");
const dataCiudad = db.resenas.aggregate([
  {
    $match: {
      ciudadId: NumberInt(1),
      estado: "Publicada"
    }
  },
  {
    $group: {
      _id: {
        hotelId: "$hotelId",
        hotelNombre: "$hotelNombre"
      },
      calificacionPromedio: { $avg: "$calificacion" },
      totalResenas: { $sum: 1 },
      conRespuesta: {
        $sum: {
          $cond: [
            { $ifNull: ["$respuestaAdmin", false] },
            1,
            0
          ]
        }
      },
      destacadas: {
        $sum: {
          $cond: ["$destacada", 1, 0]
        }
      }
    }
  },
  {
    $project: {
      _id: 0,
      hotelId: "$_id.hotelId",
      hotelNombre: "$_id.hotelNombre",
      calificacionPromedio: 1,
      totalResenas: 1,
      porcentajeConRespuesta: {
        $multiply: [
          { $divide: ["$conRespuesta", "$totalResenas"] },
          100
        ]
      },
      porcentajeDestacadas: {
        $multiply: [
          { $divide: ["$destacadas", "$totalResenas"] },
          100
        ]
      }
    }
  },
  { $sort: { calificacionPromedio: -1 } }
]).toArray();

const promedioCiudad =
  dataCiudad.reduce((acc, h) => acc + h.calificacionPromedio, 0) /
  (dataCiudad.length || 1);

dataCiudad.forEach(function(hotel) {
  hotel.promedioCiudad = promedioCiudad;
  hotel.debajoPromedioCiudad = hotel.calificacionPromedio < promedioCiudad;
  printjson(hotel);
});