
// =========================
// COLECCIÓN: ciudades
// =========================
if (!db.getCollectionNames().includes("ciudades")) {
  db.createCollection("ciudades", {
    validator: {
      $jsonSchema: {
        bsonType: "object",
        required: ["id_ciudad", "nombre"],
        properties: {
          id_ciudad: { bsonType: "number" },
          nombre: { bsonType: "string" }
        }
      }
    }
  });
}

db.ciudades.createIndex({ id_ciudad: 1 }, { unique: true });
db.ciudades.createIndex({ nombre: 1 });


// =========================
// COLECCIÓN: hoteles
// =========================
if (!db.getCollectionNames().includes("hoteles")) {
  db.createCollection("hoteles", {
    validator: {
      $jsonSchema: {
        bsonType: "object",
        required: ["id_hotel", "nombre", "direccion", "telefono", "descripcion", "id_ciudad"],
        properties: {
          id_hotel: { bsonType: "number" },
          nombre: { bsonType: "string" },
          direccion: { bsonType: "string" },
          telefono: { bsonType: "string" },
          descripcion: { bsonType: "string" },
          id_ciudad: { bsonType: "number" }
        }
      }
    }
  });
}

db.hoteles.createIndex({ id_hotel: 1 }, { unique: true });
db.hoteles.createIndex({ nombre: 1 }, { unique: true });
db.hoteles.createIndex({ direccion: 1 }, { unique: true });
db.hoteles.createIndex({ id_ciudad: 1 });


// =========================
// COLECCIÓN: tipos_habitacion
// =========================
if (!db.getCollectionNames().includes("tipos_habitacion")) {
  db.createCollection("tipos_habitacion", {
    validator: {
      $jsonSchema: {
        bsonType: "object",
        required: [
          "id_tipo_habitacion",
          "nombre",
          "capacidad",
          "dimensiones",
          "costo_temp_alta",
          "costo_temp_baja",
          "cantidad_disponible",
          "tipo_cama",
          "cantidad_camas",
          "tipo_vista"
        ],
        properties: {
          id_tipo_habitacion: { bsonType: "number" },
          nombre: { bsonType: "string" },
          capacidad: { bsonType: "number" },
          dimensiones: { bsonType: "string" },
          costo_temp_alta: { bsonType: "number" },
          costo_temp_baja: { bsonType: "number" },
          cantidad_disponible: { bsonType: "number" },
          tipo_cama: {
            enum: ["Familiar", "Doble", "Personal"]
          },
          cantidad_camas: { bsonType: "number" },
          tipo_vista: {
            enum: [
              "Vista al mar",
              "Vista a la ciudad",
              "Vista al parque",
              "Vista al paisaje natural"
            ]
          }
        }
      }
    }
  });
}

db.tipos_habitacion.createIndex({ id_tipo_habitacion: 1 }, { unique: true });
db.tipos_habitacion.createIndex({ nombre: 1 }, { unique: true });


// =========================
// COLECCIÓN: comodidades
// =========================
if (!db.getCollectionNames().includes("comodidades")) {
  db.createCollection("comodidades", {
    validator: {
      $jsonSchema: {
        bsonType: "object",
        required: ["id_comodidad", "nombre", "descripcion"],
        properties: {
          id_comodidad: { bsonType: "number" },
          nombre: { bsonType: "string" },
          descripcion: { bsonType: "string" }
        }
      }
    }
  });
}

db.comodidades.createIndex({ id_comodidad: 1 }, { unique: true });
db.comodidades.createIndex({ nombre: 1 }, { unique: true });


// =========================
// COLECCIÓN: servicios
// =========================
if (!db.getCollectionNames().includes("servicios")) {
  db.createCollection("servicios", {
    validator: {
      $jsonSchema: {
        bsonType: "object",
        required: ["id_servicio", "nombre", "descripcion", "tipo_cobro", "precio_base"],
        properties: {
          id_servicio: { bsonType: "number" },
          nombre: { bsonType: "string" },
          descripcion: { bsonType: "string" },
          tipo_cobro: {
            enum: [
              "Una vez",
              "Por noche",
              "Por persona",
              "Por persona por noche"
            ]
          },
          precio_base: { bsonType: "number", minimum: 0 }
        }
      }
    }
  });
}

db.servicios.createIndex({ id_servicio: 1 }, { unique: true });
db.servicios.createIndex({ nombre: 1 }, { unique: true });


// =========================
// COLECCIÓN: usuarios
// =========================
if (!db.getCollectionNames().includes("usuarios")) {
  db.createCollection("usuarios", {
    validator: {
      $jsonSchema: {
        bsonType: "object",
        required: [
          "id_usuario",
          "tipo_documento",
          "numero_documento",
          "nombres",
          "apellidos",
          "correo",
          "telefono",
          "contrasenia",
          "tipo_usuario"
        ],
        properties: {
          id_usuario: { bsonType: "number" },
          tipo_documento: {
            enum: ["CC", "TI", "CE", "PASAPORTE"]
          },
          numero_documento: { bsonType: "number" },
          nombres: { bsonType: "string" },
          apellidos: { bsonType: "string" },
          correo: { bsonType: "string" },
          telefono: { bsonType: "string" },
          contrasenia: { bsonType: "string" },
          tipo_usuario: {
            enum: ["Administrador", "Cliente", "Personal del hotel"]
          }
        }
      }
    }
  });
}

db.usuarios.createIndex({ id_usuario: 1 }, { unique: true });
db.usuarios.createIndex({ numero_documento: 1 }, { unique: true });
db.usuarios.createIndex({ correo: 1 }, { unique: true });
db.usuarios.createIndex({ telefono: 1 }, { unique: true });


// =========================
// COLECCIÓN: hotel_tipo_habitacion
// =========================
if (!db.getCollectionNames().includes("hotel_tipo_habitacion")) {
  db.createCollection("hotel_tipo_habitacion", {
    validator: {
      $jsonSchema: {
        bsonType: "object",
        required: [
          "id_hotel",
          "id_tipo_habitacion",
          "costo_temp_alta",
          "costo_temp_baja",
          "cantidad_disponible"
        ],
        properties: {
          id_hotel: { bsonType: "number" },
          id_tipo_habitacion: { bsonType: "number" },
          costo_temp_alta: { bsonType: "number" },
          costo_temp_baja: { bsonType: "number" },
          cantidad_disponible: { bsonType: "number" }
        }
      }
    }
  });
}

db.hotel_tipo_habitacion.createIndex(
  { id_hotel: 1, id_tipo_habitacion: 1 },
  { unique: true }
);


// =========================
// COLECCIÓN: habitaciones
// =========================
if (!db.getCollectionNames().includes("habitaciones")) {
  db.createCollection("habitaciones", {
    validator: {
      $jsonSchema: {
        bsonType: "object",
        required: [
          "id_habitacion",
          "numero_habitacion",
          "estado",
          "id_hotel",
          "id_tipo_habitacion"
        ],
        properties: {
          id_habitacion: { bsonType: "number" },
          numero_habitacion: { bsonType: "number" },
          estado: { bsonType: "string" },
          id_hotel: { bsonType: "number" },
          id_tipo_habitacion: { bsonType: "number" }
        }
      }
    }
  });
}

db.habitaciones.createIndex({ id_habitacion: 1 }, { unique: true });
db.habitaciones.createIndex(
  { id_hotel: 1, numero_habitacion: 1 },
  { unique: true }
);
db.habitaciones.createIndex({ id_hotel: 1 });
db.habitaciones.createIndex({ id_tipo_habitacion: 1 });


// =========================
// COLECCIÓN: tipo_habitacion_comodidad
// =========================
if (!db.getCollectionNames().includes("tipo_habitacion_comodidad")) {
  db.createCollection("tipo_habitacion_comodidad", {
    validator: {
      $jsonSchema: {
        bsonType: "object",
        required: ["id_tipo_habitacion", "id_comodidad"],
        properties: {
          id_tipo_habitacion: { bsonType: "number" },
          id_comodidad: { bsonType: "number" }
        }
      }
    }
  });
}

db.tipo_habitacion_comodidad.createIndex(
  { id_tipo_habitacion: 1, id_comodidad: 1 },
  { unique: true }
);


// =========================
// COLECCIÓN: tipo_habitacion_servicio
// =========================
if (!db.getCollectionNames().includes("tipo_habitacion_servicio")) {
  db.createCollection("tipo_habitacion_servicio", {
    validator: {
      $jsonSchema: {
        bsonType: "object",
        required: ["id_hotel", "id_tipo_habitacion", "id_servicio"],
        properties: {
          id_hotel: { bsonType: "number" },
          id_tipo_habitacion: { bsonType: "number" },
          id_servicio: { bsonType: "number" }
        }
      }
    }
  });
}

db.tipo_habitacion_servicio.createIndex(
  { id_hotel: 1, id_tipo_habitacion: 1, id_servicio: 1 },
  { unique: true }
);


// =========================
// COLECCIÓN: reservas
// =========================
if (!db.getCollectionNames().includes("reservas")) {
  db.createCollection("reservas", {
    validator: {
      $jsonSchema: {
        bsonType: "object",
        required: [
          "id_reserva",
          "codigo_confirmacion",
          "fecha_entrada",
          "fecha_salida",
          "cantidad_adultos",
          "cantidad_menores_3",
          "precio_total",
          "estado_reserva",
          "fecha_creacion",
          "id_usuario",
          "id_hotel",
          "id_tipo_habitacion"
        ],
        properties: {
          id_reserva: { bsonType: "number" },
          codigo_confirmacion: { bsonType: "number" },
          fecha_entrada: { bsonType: "date" },
          fecha_salida: { bsonType: "date" },
          cantidad_adultos: { bsonType: "number" },
          cantidad_menores_3: { bsonType: "number" },
          precio_total: { bsonType: "number" },
          estado_reserva: {
            enum: ["Aprobado", "No aprobado", "En espera"]
          },
          fecha_creacion: { bsonType: "date" },
          id_usuario: { bsonType: "number" },
          id_hotel: { bsonType: "number" },
          id_tipo_habitacion: { bsonType: "number" }
        }
      }
    }
  });
}

db.reservas.createIndex({ id_reserva: 1 }, { unique: true });
db.reservas.createIndex({ codigo_confirmacion: 1 }, { unique: true });
db.reservas.createIndex({ id_usuario: 1 });
db.reservas.createIndex({ id_hotel: 1 });
db.reservas.createIndex({ fecha_entrada: 1, fecha_salida: 1 });
db.reservas.createIndex({ estado_reserva: 1 });


// =========================
// COLECCIÓN: reserva_servicio
// =========================
if (!db.getCollectionNames().includes("reserva_servicio")) {
  db.createCollection("reserva_servicio", {
    validator: {
      $jsonSchema: {
        bsonType: "object",
        required: [
          "id_reserva",
          "id_servicio",
          "cantidad",
          "unidad_cobro_aplicada",
          "precio_unitario",
          "precio_calculado"
        ],
        properties: {
          id_reserva: { bsonType: "number" },
          id_servicio: { bsonType: "number" },
          cantidad: { bsonType: "number", minimum: 1 },
          unidad_cobro_aplicada: {
            enum: [
              "Una vez",
              "Por noche",
              "Por persona",
              "Por persona por noche"
            ]
          },
          precio_unitario: { bsonType: "number", minimum: 0 },
          precio_calculado: { bsonType: "number", minimum: 0 }
        }
      }
    }
  });
}

db.reserva_servicio.createIndex(
  { id_reserva: 1, id_servicio: 1 },
  { unique: true }
);
db.reserva_servicio.createIndex({ id_reserva: 1 });
db.reserva_servicio.createIndex({ id_servicio: 1 });
