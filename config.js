// Identificadores públicos (no son secretos): sin iniciar sesión con una cuenta autorizada no dan acceso a nada.
window.PORTAL_CONFIG = {
  tenantId: "7842b47f-7df1-435d-9880-eda8e4177489",
  clientId: "025de748-ae0b-42c0-8ac3-b201b7230aaf",
  // Carpeta de cada KAM en OneDrive (se comparte solo con ese KAM). Se llena con herramientas/configurar_carpetas.py
  carpetas: [{"driveId": "b!Dqowfdb_NUm-ZyexbBaVsbSH9ZPc0HtIhBKWmAqKYjt5RuoS814vSq3cWV19rxO9", "itemId": "01TM5IMKHIB5JLBOWYFNB33X2VOWEBBNIT"}, {"driveId": "b!Dqowfdb_NUm-ZyexbBaVsbSH9ZPc0HtIhBKWmAqKYjt5RuoS814vSq3cWV19rxO9", "itemId": "01TM5IMKDORFQALVIXLRBKV4RCG4JYPJPQ"}, {"driveId": "b!Dqowfdb_NUm-ZyexbBaVsbSH9ZPc0HtIhBKWmAqKYjt5RuoS814vSq3cWV19rxO9", "itemId": "01TM5IMKGSXTF3SXOVNJEJRUN4OY622UM4"}, {"driveId": "b!Dqowfdb_NUm-ZyexbBaVsbSH9ZPc0HtIhBKWmAqKYjt5RuoS814vSq3cWV19rxO9", "itemId": "01TM5IMKDHCOEZDPW2MBG2K2ZZXNTNBKC3"}, {"driveId": "b!Dqowfdb_NUm-ZyexbBaVsbSH9ZPc0HtIhBKWmAqKYjt5RuoS814vSq3cWV19rxO9", "itemId": "01TM5IMKHIKHDN3JEAHRELHYO7JYE25522"}],
  // 9-dic · rol JEFATURA (por correo): siempre solo lectura y su inicio es la vista de avance de todos los KAM.
  // Para que vean datos, BI les comparte las carpetas de los KAM como "Puede ver" (no hace falta permiso de edición).
  // Jefatura (Johnny Chaves, Jaeson Christie, Luis Bolaños): solo lectura y vista de avance. SHA-256 del correo en minúsculas (el repositorio es
  // público: no se publican correos). Para agregar a alguien: printf '%s' correo@brinova.net | sha256sum
  jefaturaSha256: ["3e48867376f9d48ea24943916bbc1863e422429a933716aec6c7d18096dda1ab","64a4ea97855d42f7dbb494ec5208acdbd08c6121e5e72dd52b54aa751d6e4a2d","20c904b0b5bf53b3f3ca1ff7c76d101c80e187c5beebf97c10e64d826d9e4967"],
  // 0.10.24 · dirección del intermediario del asistente de preguntas (Cloudflare Worker de 12 PORTAL WEB KAM/asistente). No es secreta: la
  // clave de la API vive solo en el intermediario. Vacía = la pestaña Preguntas no aparece.
  asistenteUrl: "",
  // Ruta de la carpeta de datos en el OneDrive de quien la mantiene (para la primera configuración)
  rutaPropietario: "FCST Y PRM/13 PORTAL WEB DATOS"
};
