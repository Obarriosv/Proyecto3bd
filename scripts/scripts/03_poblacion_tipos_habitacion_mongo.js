
db.tipos_habitacion.insertMany(
[
  {
    id_tipo_habitacion: 1,
    nombre: "Suite Deluxe",
    capacidad: 2,
    dimensiones: "40m",
    costo_temp_alta: 300000,
    costo_temp_baja: 250000,
    cantidad_disponible: 10,
    tipo_cama: "Doble",
    cantidad_camas: 2,
    tipo_vista: "Vista al mar"
  },
  {
    id_tipo_habitacion: 2,
    nombre: "Habitacion Simple",
    capacidad: 1,
    dimensiones: "20m",
    costo_temp_alta: 150000,
    costo_temp_baja: 120000,
    cantidad_disponible: 20,
    tipo_cama: "Personal",
    cantidad_camas: 1,
    tipo_vista: "Vista a la ciudad"
  },
  {
    id_tipo_habitacion: 3,
    nombre: "Habitacion Doble",
    capacidad: 2,
    dimensiones: "30m",
    costo_temp_alta: 200000,
    costo_temp_baja: 170000,
    cantidad_disponible: 15,
    tipo_cama: "Doble",
    cantidad_camas: 2,
    tipo_vista: "Vista al parque"
  },
  {
    id_tipo_habitacion: 4,
    nombre: "Habitacion Familiar",
    capacidad: 4,
    dimensiones: "60m",
    costo_temp_alta: 400000,
    costo_temp_baja: 350000,
    cantidad_disponible: 5,
    tipo_cama: "Familiar",
    cantidad_camas: 3,
    tipo_vista: "Vista al paisaje natural"
  },
  {
    id_tipo_habitacion: 5,
    nombre: "Suite Junior",
    capacidad: 2,
    dimensiones: "35m",
    costo_temp_alta: 280000,
    costo_temp_baja: 230000,
    cantidad_disponible: 8,
    tipo_cama: "Doble",
    cantidad_camas: 2,
    tipo_vista: "Vista a la ciudad"
  },
  {
    id_tipo_habitacion: 6,
    nombre: "Habitacion Ejecutiva",
    capacidad: 2,
    dimensiones: "45m",
    costo_temp_alta: 320000,
    costo_temp_baja: 270000,
    cantidad_disponible: 7,
    tipo_cama: "Doble",
    cantidad_camas: 2,
    tipo_vista: "Vista al parque"
  },
  {
    id_tipo_habitacion: 7,
    nombre: "Habitacion Economica",
    capacidad: 1,
    dimensiones: "18m",
    costo_temp_alta: 100000,
    costo_temp_baja: 80000,
    cantidad_disponible: 25,
    tipo_cama: "Personal",
    cantidad_camas: 1,
    tipo_vista: "Vista a la ciudad"
  },
  {
    id_tipo_habitacion: 8,
    nombre: "Suite Presidencial",
    capacidad: 4,
    dimensiones: "80m",
    costo_temp_alta: 600000,
    costo_temp_baja: 550000,
    cantidad_disponible: 2,
    tipo_cama: "Familiar",
    cantidad_camas: 3,
    tipo_vista: "Vista al mar"
  },
  {
    id_tipo_habitacion: 9,
    nombre: "Habitacion Triple",
    capacidad: 3,
    dimensiones: "50m",
    costo_temp_alta: 350000,
    costo_temp_baja: 300000,
    cantidad_disponible: 6,
    tipo_cama: "Familiar",
    cantidad_camas: 3,
    tipo_vista: "Vista al parque"
  },
  {
    id_tipo_habitacion: 10,
    nombre: "Habitacion Estandar",
    capacidad: 2,
    dimensiones: "28m",
    costo_temp_alta: 180000,
    costo_temp_baja: 150000,
    cantidad_disponible: 18,
    tipo_cama: "Doble",
    cantidad_camas: 2,
    tipo_vista: "Vista a la ciudad"
  }
],
  { ordered: false }
);
