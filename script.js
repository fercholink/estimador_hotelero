document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('estimator-form');
    form.addEventListener('input', calculateCosts);

    function calculateCosts() {
        // --- Costos Base en COP (Valores actualizados según investigación de mercado en Colombia) ---
        const costos = {
            // Hardware (CAPEX - Costo Inicial)
            puntoRed: 350000, // Instalación y certificación de punto de fibra.
            olt: 30000000, // OLT de gama media para ~64 puertos.
            telefonoIP: 450000, // Promedio entre teléfono de habitación y administrativo.
            centralTelefonicaFisica: 25000000, // Sistema PBX IP para hotel mediano.
            camaraIP: 950000, // Cámara IP con analíticas básicas de IA.
            iotHabitacion: 1800000, // Automatización básica (luces, cortinas).

            // Hardware y Software (OPEX - Costo Mensual)
            internetDedicadoMbps: 25000, // Costo por Mbps en planes corporativos.
            vpnEventoDia: 500000, // Servicio de VPN gestionada para un evento.
            bloqueoContenidosUsuario: 25000, // Filtrado de contenido y seguridad por usuario.
            tvHabitacion: 60000, // Plataforma de TV interactiva y paquete de canales por habitación.
            almacenamientoCCTV: 35000, // Almacenamiento en la nube por 30 días por cámara.

            // Software (OPEX - Costo Mensual)
            pmsHabitacion: 45000, // Software de gestión hotelera por habitación.
            softwareContabilidad: 250000, // Suscripción a software de contabilidad en la nube.
            softwareReservas: 450000, // Motor de reservas y channel manager.
            softwarePOS: 200000, // Licencia de software POS por terminal.
            agentesIA: 600000, // Servicio de chatbot con IA para atención al cliente.
        };

        // --- Obtener valores del formulario ---
        const getNumberValue = (id) => parseInt(document.getElementById(id).value) || 0;
        const getCheckboxValue = (id) => document.getElementById(id).checked;

        const puntosRed = getNumberValue('puntos-red');
        const olts = getNumberValue('olt');
        const internetDedicado = getNumberValue('internet-dedicado');
        const vpnEventos = getNumberValue('vpn-eventos');
        const bloqueoContenidos = getNumberValue('bloqueo-contenidos');
        const tvHabitaciones = getNumberValue('tv-habitaciones');
        const telefonosIP = getNumberValue('telefonos-ip');
        const centralTelefonica = getCheckboxValue('central-telefonica');
        const cctvCamaras = getNumberValue('cctv-camaras');
        const iotHabitaciones = getNumberValue('iot-habitaciones');
        const pmsHabitaciones = getNumberValue('pms-habitaciones');
        const softwareContabilidad = getCheckboxValue('software-contabilidad');
        const softwareReservas = getCheckboxValue('software-reservas');
        const softwarePOS = getNumberValue('software-pos');
        const agentesIA = getCheckboxValue('agentes-ia');

        // --- Calcular CAPEX (Costos Iniciales) ---
        let capexTotal = 0;
        capexTotal += puntosRed * costos.puntoRed;
        capexTotal += olts * costos.olt;
        capexTotal += telefonosIP * costos.telefonoIP;
        if (centralTelefonica) {
            capexTotal += costos.centralTelefonicaFisica;
        }
        capexTotal += cctvCamaras * costos.camaraIP;
        capexTotal += iotHabitaciones * costos.iotHabitacion;

        // --- Calcular OPEX (Costos Mensuales) ---
        let opexTotal = 0;
        opexTotal += internetDedicado * costos.internetDedicadoMbps;
        opexTotal += vpnEventos * costos.vpnEventoDia; // Asumiendo que los días de evento se promedian en un mes
        opexTotal += bloqueoContenidos * costos.bloqueoContenidosUsuario;
        opexTotal += tvHabitaciones * costos.tvHabitacion;
        opexTotal += cctvCamaras * costos.almacenamientoCCTV;
        opexTotal += pmsHabitaciones * costos.pmsHabitacion;
        if (softwareContabilidad) {
            opexTotal += costos.softwareContabilidad;
        }
        if (softwareReservas) {
            opexTotal += costos.softwareReservas;
        }
        opexTotal += softwarePOS * costos.softwarePOS;
        if (agentesIA) {
            opexTotal += costos.agentesIA;
        }

        // --- Calcular Total Anual ---
        const totalAnual = capexTotal + (opexTotal * 12);

        // --- Mostrar resultados ---
        const formatCurrency = (value) => value.toLocaleString('es-CO', { style: 'currency', currency: 'COP', minimumFractionDigits: 0, maximumFractionDigits: 0 });
        
        document.getElementById('capex-total').textContent = formatCurrency(capexTotal);
        document.getElementById('opex-total').textContent = formatCurrency(opexTotal);
        document.getElementById('total-anual').textContent = formatCurrency(totalAnual);
    }
});
