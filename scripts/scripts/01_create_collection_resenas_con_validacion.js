
db.resenas.drop();


db.createCollection("resenas", {
  validator: {
    $jsonSchema: {
      bsonType: "object",
      required: [
        "reseniaId",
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
        reseniaId: {
          bsonType: "int",
          description: "Identificador interno de la reseña en MongoDB."
        },
        hotelId: {
          bsonType: "int",
          description: "Identificador del hotel en Oracle."
        },
        hotelNombre: {
          bsonType: "string",
          minLength: 1,
          description: "Nombre del hotel copiado desde Oracle para facilitar consultas."
        },
        ciudadId: {
          bsonType: "int",
          description: "Identificador de la ciudad en Oracle."
        },
        ciudadNombre: {
          bsonType: "string",
          minLength: 1,
          description: "Nombre de la ciudad copiado desde Oracle para facilitar RFC3."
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
          description: "Calificación general de la estadía. Debe estar entre 1 y 5."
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
          description: "Fecha de última edición de la reseña."
        },
        estado: {
          enum: ["Publicada", "EliminadaCliente", "EliminadaAdmin"],
          description: "Estado visible o eliminado de la reseña."
        },
        destacada: {
          bsonType: "bool",
          description: "Indica si la reseña está destacada para el hotel."
        },
        utiles: {
          bsonType: "int",
          minimum: 0,
          description: "Cantidad de usuarios que marcaron la reseña como útil."
        },
        usuariosVotaron: {
          bsonType: "array",
          description: "Usuarios que ya votaron la reseña como útil.",
          items: {
            bsonType: "int"
          },
          uniqueItems: true
        },
        respuestaAdmin: {
          bsonType: "object",
          required: ["adminId", "texto", "fechaRespuesta"],
          properties: {
            adminId: {
              bsonType: "int",
              description: "Identificador del administrador en Oracle."
            },
            texto: {
              bsonType: "string",
              minLength: 1,
              maxLength: 2000,
              description: "Respuesta oficial del hotel."
            },
            fechaRespuesta: {
              bsonType: "date",
              description: "Fecha de respuesta o edición de la respuesta."
            }
          }
        }
      }
    }
  },
  validationAction: "error",
  validationLevel: "strict"
});

// Índices principales
db.resenas.createIndex({ reseniaId: 1 }, { unique: true, name: "idx_resenia_id_unica" });
db.resenas.createIndex({ reservaId: 1 }, { unique: true, name: "idx_reserva_unica" });

db.resenas.createIndex(
  { hotelId: 1, estado: 1, destacada: -1, fechaCreacion: -1 },
  { name: "idx_rf4_hotel_fecha" }
);

db.resenas.createIndex(
  { hotelId: 1, estado: 1, destacada: -1, utiles: -1 },
  { name: "idx_rf4_hotel_utiles" }
);

db.resenas.createIndex(
  { clienteId: 1, fechaCreacion: -1 },
  { name: "idx_rf6_cliente_fecha" }
);

db.resenas.createIndex(
  { estado: 1, fechaCreacion: 1, hotelId: 1, calificacion: 1 },
  { name: "idx_rfc1_top_hoteles" }
);

db.resenas.createIndex(
  { hotelId: 1, estado: 1, fechaCreacion: 1 },
  { name: "idx_rfc2_evolucion_hotel" }
);

db.resenas.createIndex(
  { ciudadId: 1, estado: 1, hotelId: 1 },
  { name: "idx_rfc3_ciudad_hoteles" }
);

db.resenas.createIndex(
  { hotelId: 1, destacada: 1 },
  { name: "idx_rf9_destacada_hotel" }
);

print("Colección resenas creada con validación e índices.");
