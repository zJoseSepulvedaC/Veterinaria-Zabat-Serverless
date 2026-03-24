const { CosmosClient } = require("@azure/cosmos");

const client = new CosmosClient(process.env.CosmosDBConnection);
const database = client.database("VeterinariaDB");
const container = database.container("Mascotas");

module.exports = async function (context, req) {
    context.log('Procesando solicitud para el sistema de Veterinaria Zabat...');

    const item = req.body;

    if (item && item.nombre) {
        // Generamos un ID único y guardamos en Cosmos DB
        item.id = Date.now().toString();
        item.fecha = new Date().toISOString();

        await container.items.create(item);

        context.res = {
            status: 201,
            body: `Registro de ${item.tipo || 'Mascota'} "${item.nombre}" realizado con éxito.`
        };
    } else {
        context.res = {
            status: 400,
            body: "Por favor, envía un JSON con al menos el campo 'nombre'."
        };
    }
};