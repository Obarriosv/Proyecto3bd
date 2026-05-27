
db.servicios.insertMany(
[
  {
    id_servicio: 1,
    nombre: "Desayuno",
    descripcion: "Servicio de desayuno",
    tipo_cobro: "Por persona",
    precio_base: 20000
  },
  {
    id_servicio: 2,
    nombre: "Almuerzo",
    descripcion: "Servicio de almuerzo",
    tipo_cobro: "Por persona",
    precio_base: 30000
  },
  {
    id_servicio: 3,
    nombre: "Cena",
    descripcion: "Servicio de cena",
    tipo_cobro: "Por persona",
    precio_base: 35000
  },
  {
    id_servicio: 4,
    nombre: "Spa",
    descripcion: "Servicio de spa",
    tipo_cobro: "Una vez",
    precio_base: 80000
  },
  {
    id_servicio: 5,
    nombre: "Lavanderia",
    descripcion: "Lavado de ropa",
    tipo_cobro: "Una vez",
    precio_base: 15000
  },
  {
    id_servicio: 6,
    nombre: "Transporte",
    descripcion: "Transporte al aeropuerto",
    tipo_cobro: "Una vez",
    precio_base: 50000
  },
  {
    id_servicio: 7,
    nombre: "Gimnasio",
    descripcion: "Acceso al gimnasio",
    tipo_cobro: "Por noche",
    precio_base: 10000
  },
  {
    id_servicio: 8,
    nombre: "Piscina",
    descripcion: "Acceso a piscina",
    tipo_cobro: "Por noche",
    precio_base: 12000
  },
  {
    id_servicio: 9,
    nombre: "Room Service",
    descripcion: "Servicio a la habitacion",
    tipo_cobro: "Una vez",
    precio_base: 25000
  },
  {
    id_servicio: 10,
    nombre: "Tour",
    descripcion: "Paquetes turisticos",
    tipo_cobro: "Una vez",
    precio_base: 90000
  }
],
  { ordered: false }
);
