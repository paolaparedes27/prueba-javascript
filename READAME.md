Estructura del proyecto:

index.html # Página principal del formulario y gráficos
style.css # Estilos personalizados
script.js # Lógica de interacción y consumo del API
README.md # Documentación del proyecto

Instalación:
-Clona este repositorio o descarga el ZIP del proyecto
-Abre el archivo index.html en tu navegador favorito.
-Ingresa una hora de entrada y una hora de salida.
-Revisa o edita la configuración de conceptos (por defecto se incluyen HO, HED, HEN).
-Haz clic en Calcular Horas.
-Se enviará una petición al API y se mostrará el resultado

Ejemplo de petición al servicio REST:
Endpoint:
POST https://falconcloud.co/site_srv10_ph/site/api/qserv.php/13465-770721

Body (JSON):
{
"attendanceIn": "00:00",
"attendanceOut": "10:30",
"concepts": [
{ "id": "HO", "name": "HO", "start": "08:00", "end": "17:59" },
{ "id": "HED", "name": "HED", "start": "18:00", "end": "20:59" },
{ "id": "HEN", "name": "HEN", "start": "21:00", "end": "05:59" }
]
}

Respuesta:
{
"HEN": 6,
"HO": 2.5
}

Esto significa:
6 horas nocturnas (HEN)
2.5 horas ordinarias (HO).
