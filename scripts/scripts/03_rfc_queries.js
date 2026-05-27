// RFC1 - Top 10 hoteles por calificación en un periodo

db.resenas.aggregate([
  {
    $match: {
      estado: "Publicada",
      fechaCreacion: {
        $gte: ISODate("2026-01-01T00:00:00Z"),
        $lte: ISODate("2026-12-31T23:59:59Z")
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
    $project: {
      _id: 0,
      hotelId: "$_id.hotelId",
      hotelNombre: "$_id.hotelNombre",
      ciudadNombre: "$_id.ciudadNombre",
      calificacionPromedio: { $round: ["$calificacionPromedio", 2] },
      totalResenas: 1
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
]);

// RFC2 - Evolución mensual de la reputación de un hotel en un año

db.resenas.aggregate([
  {
    $match: {
      hotelId: 1,
      estado: "Publicada",
      fechaCreacion: {
        $gte: ISODate("2026-01-01T00:00:00Z"),
        $lte: ISODate("2026-12-31T23:59:59Z")
      }
    }
  },
  {
    $group: {
      _id: {
        hotelId: "$hotelId",
        hotelNombre: "$hotelNombre",
        mes: { $month: "$fechaCreacion" }
      },
      calificacionPromedio: { $avg: "$calificacion" },
      totalResenas: { $sum: 1 }
    }
  },
  {
    $project: {
      _id: 0,
      hotelId: "$_id.hotelId",
      hotelNombre: "$_id.hotelNombre",
      mes: "$_id.mes",
      calificacionPromedio: { $round: ["$calificacionPromedio", 2] },
      totalResenas: 1
    }
  },
  {
    $sort: {
      mes: 1
    }
  }
]);

// RFC3 - Perfil comparativo de hoteles por ciudad

db.resenas.aggregate([
  {
    $match: {
      ciudadId: 1,
      estado: "Publicada"
    }
  },
  {
    $group: {
      _id: {
        hotelId: "$hotelId",
        hotelNombre: "$hotelNombre",
        ciudadId: "$ciudadId",
        ciudadNombre: "$ciudadNombre"
      },
      sumaCalificaciones: { $sum: "$calificacion" },
      calificacionPromedio: { $avg: "$calificacion" },
      totalResenas: { $sum: 1 },
      resenasConRespuesta: {
        $sum: {
          $cond: [
            { $ifNull: ["$respuestaAdmin", false] },
            1,
            0
          ]
        }
      },
      resenasDestacadas: {
        $sum: {
          $cond: [
            { $eq: ["$destacada", true] },
            1,
            0
          ]
        }
      }
    }
  },
  {
    $group: {
      _id: {
        ciudadId: "$_id.ciudadId",
        ciudadNombre: "$_id.ciudadNombre"
      },
      sumaCiudad: { $sum: "$sumaCalificaciones" },
      totalResenasCiudad: { $sum: "$totalResenas" },
      hoteles: {
        $push: {
          hotelId: "$_id.hotelId",
          hotelNombre: "$_id.hotelNombre",
          calificacionPromedio: "$calificacionPromedio",
          totalResenas: "$totalResenas",
          resenasConRespuesta: "$resenasConRespuesta",
          resenasDestacadas: "$resenasDestacadas"
        }
      }
    }
  },
  {
    $project: {
      ciudadId: "$_id.ciudadId",
      ciudadNombre: "$_id.ciudadNombre",
      promedioCiudad: {
        $divide: ["$sumaCiudad", "$totalResenasCiudad"]
      },
      hoteles: 1,
      _id: 0
    }
  },
  {
    $unwind: "$hoteles"
  },
  {
    $project: {
      ciudadId: 1,
      ciudadNombre: 1,
      hotelId: "$hoteles.hotelId",
      hotelNombre: "$hoteles.hotelNombre",
      calificacionPromedio: {
        $round: ["$hoteles.calificacionPromedio", 2]
      },
      promedioCiudad: {
        $round: ["$promedioCiudad", 2]
      },
      totalResenas: "$hoteles.totalResenas",
      porcentajeConRespuesta: {
        $round: [
          {
            $multiply: [
              {
                $divide: [
                  "$hoteles.resenasConRespuesta",
                  "$hoteles.totalResenas"
                ]
              },
              100
            ]
          },
          2
        ]
      },
      porcentajeDestacadas: {
        $round: [
          {
            $multiply: [
              {
                $divide: [
                  "$hoteles.resenasDestacadas",
                  "$hoteles.totalResenas"
                ]
              },
              100
            ]
          },
          2
        ]
      },
      porDebajoPromedioCiudad: {
        $lt: [
          "$hoteles.calificacionPromedio",
          "$promedioCiudad"
        ]
      }
    }
  },
  {
    $sort: {
      calificacionPromedio: -1,
      totalResenas: -1
    }
  }
]);

