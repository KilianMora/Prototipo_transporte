function consultar(ruta) {
    document.getElementById("resultado").innerText = "📍 Obteniendo ubicación...";

    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(function(posicion) {

            let lat = posicion.coords.latitude;
            let lon = posicion.coords.longitude;

            // 🔥 NUEVO: Mostrar mapa con ubicación real
            let mapaURL = "https://maps.google.com/maps?q=" + lat + "," + lon + "&z=15&output=embed";
            document.getElementById("mapa").src = mapaURL;

            // Simulación de distancia
            let distancia = (Math.random() * 5 + 1).toFixed(2);

            // Tiempo basado en distancia
            let tiempo = Math.floor(distancia * 3);

            let placas = ["ABC-123", "XYZ-789", "FUS-456"];
            let empresas = ["Cootransfusa", "Tierra Grata", "Fusacatan"];
            let conductores = ["Juan Pérez", "Carlos Gómez", "Luis Rodríguez"];

            let placa = placas[Math.floor(Math.random() * placas.length)];
            let empresa = empresas[Math.floor(Math.random() * empresas.length)];
            let conductor = conductores[Math.floor(Math.random() * conductores.length)];

            document.getElementById("resultado").innerHTML =
                "🚍 <b>" + ruta + "</b><br>" +
                "📍 Tu ubicación detectada<br>" +
                "📏 Distancia aproximada: <b>" + distancia + " km</b><br>" +
                "⏱ Tiempo estimado: <b>" + tiempo + " min</b><br><br>" +
                "🚐 Placa: <b>" + placa + "</b><br>" +
                "🏢 Empresa: <b>" + empresa + "</b><br>" +
                "👨‍✈️ Conductor: <b>" + conductor + "</b>";

            document.getElementById("estado").innerText =
                tiempo < 10 ? "🟢 Muy cerca" : "🟡 En camino...";

        }, function() {
            document.getElementById("resultado").innerText =
                "❌ No se pudo obtener la ubicación";
        });
    } else {
        document.getElementById("resultado").innerText =
            "❌ Tu navegador no soporta geolocalización";
    }
}