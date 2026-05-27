
db.resenas.drop();

db.createCollection("resenas", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: [
        "hotelId",
        "hotelNombre",
        "ciudadId",
        "ciudadNombre",
        "clienteId",
        "reservaId",
        "calificacion",
        "texto",
        "fechaCreacion",
        "fechaActualizacion",
        "estado",
        "destacada",
        "utiles",
        "usuariosVotaron"
      ],
      properties: {
        hotelId: {
          bsonType: "int",
          description: "Identificador del hotel en Oracle. Es obligatorio."
        },
        hotelNombre: {
          bsonType: "string",
          minLength: 1,
          description: "Nombre del hotel. Se almacena para facilitar consultas y reportes."
        },
        ciudadId: {
          bsonType: "int",
          description: "Identificador de la ciudad en Oracle. Es obligatorio para RFC3."
        },
        ciudadNombre: {
          bsonType: "string",
          minLength: 1,
          description: "Nombre de la ciudad. Se almacena para facilitar reportes."
        },
        clienteId: {
          bsonType: "int",
          description: "Identificador del cliente en Oracle."
        },
        reservaId: {
          bsonType: "int",
          description: "Identificador de la reserva en Oracle. Debe ser único."
        },
        calificacion: {
          bsonType: "int",
          minimum: 1,
          maximum: 5,
          description: "Calificación general dada por el cliente. Debe estar entre 1 y 5."
        },
        texto: {
          bsonType: "string",
          minLength: 1,
          maxLength: 2000,
          description: "Comentario escrito por el cliente."
        },
        fechaCreacion: {
          bsonType: "date",
          description: "Fecha de creación de la reseña."
        },
        fechaActualizacion: {
          bsonType: "date",
          description: "Fecha de la última edición de la reseña."
        },
        estado: {
          enum: ["Publicada", "EliminadaCliente", "EliminadaAdmin"],
          description: "Estado actual de la reseña."
        },
        destacada: {
          bsonType: "bool",
          description: "Indica si la reseña está destacada en su hotel."
        },
        utiles: {
          bsonType: "int",
          minimum: 0,
          description: "Número total de votos de utilidad."
        },
        usuariosVotaron: {
          bsonType: "array",
          description: "Lista de usuarios que marcaron la reseña como útil.",
          items: {
            bsonType: "int"
          }
        },
        respuestaAdmin: {
          bsonType: "object",
          required: ["adminId", "texto", "fechaRespuesta"],
          properties: {
            adminId: {
              bsonType: "int",
              description: "Identificador del administrador que responde."
            },
            texto: {
              bsonType: "string",
              minLength: 1,
              maxLength: 2000,
              description: "Respuesta oficial del hotel."
            },
            fechaRespuesta: {
              bsonType: "date",
              description: "Fecha de creación o edición de la respuesta."
            }
          }
        }
      }
    }
  },
  validationAction: "error",
  validationLevel: "strict"
});

// Índices principales para los RF y RFC.

// RF4: consultar reseñas publicadas de un hotel, ordenadas por fecha.
db.resenas.createIndex(
  { hotelId: 1, estado: 1, destacada: -1, fechaCreacion: -1 },
  { name: "idx_resenas_hotel_estado_fecha" }
);

// RF4: consultar reseñas publicadas de un hotel, ordenadas por utilidad.
db.resenas.createIndex(
  { hotelId: 1, estado: 1, destacada: -1, utiles: -1 },
  { name: "idx_resenas_hotel_estado_utiles" }
);

// RF6: historial de reseñas propias.
db.resenas.createIndex(
  { clienteId: 1, fechaCreacion: -1 },
  { name: "idx_resenas_cliente_fecha" }
);

// RF1: una reserva solo puede tener una reseña.
db.resenas.createIndex(
  { reservaId: 1 },
  { unique: true, name: "idx_resenas_reserva_unica" }
);

// RFC1: top hoteles por calificación en un periodo.
db.resenas.createIndex(
  { estado: 1, fechaCreacion: 1, hotelId: 1, calificacion: 1 },
  { name: "idx_rfc1_top_hoteles" }
);

// RFC2: evolución mensual de un hotel.
db.resenas.createIndex(
  { hotelId: 1, estado: 1, fechaCreacion: 1 },
  { name: "idx_rfc2_evolucion_hotel" }
);

// RFC3: perfil comparativo por ciudad.
db.resenas.createIndex(
  { ciudadId: 1, estado: 1, hotelId: 1 },
  { name: "idx_rfc3_ciudad_hoteles" }
);

// RF9: búsqueda de reseña destacada por hotel.
db.resenas.createIndex(
  { hotelId: 1, destacada: 1 },
  { name: "idx_resena_destacada_hotel" }
);