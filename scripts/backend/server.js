const express = require("express");
const cors = require("cors");
const { MongoClient } = require("mongodb");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());
app.get("/", (req, res) => {
  res.json({
    mensaje: "API Dann-Alpes funcionando",
    rutas: [
      "/health",
      "/rfc/top-hoteles?desde=2025-01-01&hasta=2025-12-31",
      "/rfc/evolucion-hotel?hotelId=1&anio=2025",
      "/rfc/comparativo-ciudad?ciudadId=1"
    ]
  });
});

const client = new MongoClient(process.env.MONGODB_URI);
let db;

function toInt(value) {
  return Number.parseInt(value, 10);
}

// ===============================
// HEALTH CHECK
// ===============================
app.get("/health", (req, res) => {
  res.json({
    status: "OK",
    database: process.env.MONGODB_DB
  });
});

// ===============================
// RF4 - Consultar reseñas de hotel
// ===============================
app.get("/hoteles/:hotelId/resenas", async (req, res) => {
  try {
    const hotelId = toInt(req.params.hotelId);
    const orden = req.query.orden || "fecha";
    const page = toInt(req.query.page || "1");
    const limit = toInt(req.query.limit || "10");
    const skip = (page - 1) * limit;

    let sort = { destacada: -1, fechaCreacion: -1 };

    if (orden === "utilidad") {
      sort = { destacada: -1, utiles: -1, fechaCreacion: -1 };
    }

    const data = await db.collection("resenas")
      .find({
        hotelId: hotelId,
        estado: "Publicada"
      })
      .sort(sort)
      .skip(skip)
      .limit(limit)
      .toArray();

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ===============================
// RF5 - Marcar reseña como útil
// ===============================
app.post("/resenas/:reseniaId/util", async (req, res) => {
  try {
    const reseniaId = toInt(req.params.reseniaId);
    const usuarioId = toInt(req.body.usuarioId);

    const result = await db.collection("resenas").updateOne(
  {
    reseniaId: reseniaId,
    usuariosVotaron: { $ne: usuarioId },
    estado: "Publicada"
  },
  {
    $inc: { utiles: 1 },
    $push: { usuariosVotaron: usuarioId },
    $set: { fechaActualizacion: new Date() }
  }
);

    if (result.modifiedCount === 0) {
      return res.status(400).json({
        mensaje: "La reseña no existe, no está publicada o el usuario ya votó."
      });
    }

    res.json({ mensaje: "Voto registrado correctamente." });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ===============================
// RF6 - Historial de reseñas propias
// ===============================
app.get("/clientes/:clienteId/resenas", async (req, res) => {
  try {
    const clienteId = toInt(req.params.clienteId);
    const orden = req.query.orden || "fecha";

    let sort = { fechaCreacion: -1 };

    if (orden === "hotel") {
      sort = { hotelNombre: 1 };
    }

    const data = await db.collection("resenas")
      .find({ clienteId: clienteId })
      .sort(sort)
      .toArray();

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ===============================
// RF1 - Crear reseña
// ===============================
app.post("/resenas", async (req, res) => {
  try {
    const {
      reservaId,
      hotelId,
      clienteId,
      calificacion,
      texto
    } = req.body;

    const reserva = await db.collection("reservas").findOne({
      id_reserva: toInt(reservaId)
    });

    if (!reserva) {
      return res.status(400).json({
        mensaje: "La reserva no existe."
      });
    }

    if (reserva.estado_reserva !== "Completada") {
      return res.status(400).json({
        mensaje: "Solo se puede reseñar una reserva completada."
      });
    }

    const resenaExistente = await db.collection("resenas").findOne({
      reservaId: toInt(reservaId)
    });

    if (resenaExistente) {
      return res.status(400).json({
        mensaje: "Esta estadía ya tiene una reseña."
      });
    }

    const ultimo = await db.collection("resenas")
      .find()
      .sort({ reseniaId: -1 })
      .limit(1)
      .toArray();

    const nuevoId = ultimo.length > 0 ? ultimo[0].reseniaId + 1 : 1;

    const hotel = await db.collection("hoteles").findOne({
      id_hotel: toInt(hotelId)
    });

    const cliente = await db.collection("usuarios").findOne({
      id_usuario: toInt(clienteId)
    });

    let ciudad = null;

    if (hotel && hotel.id_ciudad) {
      ciudad = await db.collection("ciudades").findOne({
        id_ciudad: hotel.id_ciudad
      });
    }

    const nuevaResena = {
      reseniaId: nuevoId,
      hotelId: toInt(hotelId),
      hotelNombre: hotel ? hotel.nombre : "Hotel no encontrado",
      ciudadId: ciudad ? ciudad.id_ciudad : 0,
      ciudadNombre: ciudad ? ciudad.nombre : "Ciudad no encontrada",
      clienteId: toInt(clienteId),
      clienteNombre: cliente ? `${cliente.nombres} ${cliente.apellidos}` : "Cliente no encontrado",
      reservaId: toInt(reservaId),
      calificacion: toInt(calificacion),
      texto: texto,
      fechaCreacion: new Date(),
      fechaActualizacion: new Date(),
      estado: "Publicada",
      destacada: false,
      utiles: 0,
      usuariosVotaron: []
    };

    await db.collection("resenas").insertOne(nuevaResena);

    res.json({
      mensaje: "Reseña creada correctamente.",
      resena: nuevaResena
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ===============================
// RF2 - Editar reseña
// ===============================
app.put("/resenas/:reseniaId", async (req, res) => {
  try {
    const reseniaId = toInt(req.params.reseniaId);
    const { calificacion, texto } = req.body;

    const result = await db.collection("resenas").updateOne(
      { reseniaId: reseniaId },
      {
        $set: {
          calificacion: toInt(calificacion),
          texto: texto,
          fechaActualizacion: new Date()
        }
      }
    );

    res.json({
      mensaje: "Reseña actualizada.",
      modificados: result.modifiedCount
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ===============================
// RF3 - Eliminar reseña por cliente
// ===============================
app.delete("/resenas/:reseniaId", async (req, res) => {
  try {
    const reseniaId = toInt(req.params.reseniaId);

    const result = await db.collection("resenas").updateOne(
      { reseniaId: reseniaId },
      {
        $set: {
          estado: "Eliminada",
          fechaActualizacion: new Date()
        }
      }
    );

    res.json({
      mensaje: "Reseña eliminada lógicamente.",
      modificados: result.modifiedCount
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ===============================
// RF7 - Responder reseña
// ===============================
app.put("/admin/resenas/:reseniaId/respuesta", async (req, res) => {
  try {
    const reseniaId = toInt(req.params.reseniaId);
    const {
      administradorId,
      administradorNombre,
      texto
    } = req.body;

    const result = await db.collection("resenas").updateOne(
      { reseniaId: reseniaId },
      {
        $set: {
          respuestaAdmin: {
  adminId: toInt(administradorId),
  texto: texto,
  fechaRespuesta: new Date(),
  fechaActualizacion: new Date()
}
          ,
          fechaActualizacion: new Date()
        }
      }
    );

    res.json({
      mensaje: "Respuesta del administrador guardada.",
      modificados: result.modifiedCount
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ===============================
// RF8 - Moderar reseña
// ===============================
app.put("/admin/resenas/:reseniaId/moderar", async (req, res) => {
  try {
    const reseniaId = toInt(req.params.reseniaId);

    const result = await db.collection("resenas").updateOne(
      { reseniaId: reseniaId },
      {
        $set: {
          estado: "Eliminada",
          fechaActualizacion: new Date()
        }
      }
    );

    if (result.matchedCount === 0) {
      return res.status(404).json({
        mensaje: "Reseña no encontrada."
      });
    }

    res.json({
      mensaje: "Reseña eliminada/moderada correctamente.",
      modificados: result.modifiedCount
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ===============================
// RF9 - Destacar reseña
// ===============================
app.put("/admin/resenas/:reseniaId/destacar", async (req, res) => {
  try {
    const reseniaId = toInt(req.params.reseniaId);

    const resena = await db.collection("resenas").findOne({
      reseniaId: reseniaId
    });

    if (!resena) {
      return res.status(404).json({
        mensaje: "Reseña no encontrada."
      });
    }

    await db.collection("resenas").updateMany(
      { hotelId: resena.hotelId },
      { $set: { destacada: false } }
    );

    await db.collection("resenas").updateOne(
      { reseniaId: reseniaId },
      {
        $set: {
          destacada: true,
          fechaActualizacion: new Date()
        }
      }
    );

    res.json({
      mensaje: "Reseña destacada correctamente."
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ===============================
// RFC1 - Top hoteles por calificación
// ===============================
app.get("/rfc/top-hoteles", async (req, res) => {
  try {
    const desde = new Date(req.query.desde);
    const hasta = new Date(req.query.hasta);

    const data = await db.collection("resenas").aggregate([
      {
        $match: {
          estado: "Publicada",
          fechaCreacion: {
            $gte: desde,
            $lte: hasta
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
      {
        $sort: {
          calificacionPromedio: -1,
          totalResenas: -1
        }
      },
      {
        $limit: 10
      }
    ]).toArray();

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ===============================
// RFC2 - Evolución reputación hotel
// ===============================
app.get("/rfc/evolucion-hotel", async (req, res) => {
  try {
    const hotelId = toInt(req.query.hotelId);
    const anio = toInt(req.query.anio);

    const data = await db.collection("resenas").aggregate([
      {
        $match: {
          hotelId: hotelId,
          estado: "Publicada",
          fechaCreacion: {
            $gte: new Date(`${anio}-01-01T00:00:00Z`),
            $lte: new Date(`${anio}-12-31T23:59:59Z`)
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
      {
        $sort: {
          "_id.anio": 1,
          "_id.mes": 1
        }
      }
    ]).toArray();

    res.json(data);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ===============================
// RFC3 - Comparativo hoteles por ciudad
// ===============================
app.get("/rfc/comparativo-ciudad", async (req, res) => {
  try {
    const ciudadId = toInt(req.query.ciudadId);

    const data = await db.collection("resenas").aggregate([
      {
        $match: {
          ciudadId: ciudadId,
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
      {
        $sort: {
          calificacionPromedio: -1
        }
      }
    ]).toArray();

    const promedioCiudad =
      data.reduce((acc, h) => acc + h.calificacionPromedio, 0) / (data.length || 1);

    const resultado = data.map(hotel => ({
      ...hotel,
      promedioCiudad: promedioCiudad,
      debajoPromedioCiudad: hotel.calificacionPromedio < promedioCiudad
    }));

    res.json(resultado);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ===============================
// START SERVER
// ===============================
async function start() {
  try {
    await client.connect();
    db = client.db(process.env.MONGODB_DB);

    app.listen(process.env.PORT || 3000, () => {
      console.log(`API corriendo en http://localhost:${process.env.PORT || 3000}`);
    });
  } catch (error) {
    console.error("Error conectando a MongoDB:", error);
  }
}

start();