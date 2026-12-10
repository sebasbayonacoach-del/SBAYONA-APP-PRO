# BAYONA APP 7.0 — lanzamiento Android / Google Play

**Estado: beta privada, NO aprobada para producción.** Este documento contiene las comprobaciones necesarias para publicar sin exponer datos de atletas.

## 1. Código y versiones

- Repositorio: `sebasbayonacoach-del/SBAYONA-APP-PRO`.
- Desarrollo de APP 7.0, galería familiar y dos entrenadores: `feat/app7-instructors-sebas-profesora-20261120`.
- Aplicación Android existente: Capacitor 8, `mobile/android/`, paquete `app.bayona.fit`.
- `mobile/android/variables.gradle`: `compileSdkVersion = 36`, `targetSdkVersion = 36`; el requisito vigente de Google Play para nuevas apps generales es API 36.
- `mobile/android/app/build.gradle`: versionCode 14, versionName 1.0.13-beta en el punto de partida. Confirmar que versionCode sea mayor que cualquier versión ya registrada en Play antes de enviar.
- `mobile/pack-web.mjs`: empaqueta la web real, incluidos el catálogo y la galería. Los vídeos externos no se copian al paquete, requieren conexión.

## 2. Compilación automatizada

GitHub Actions `.github/workflows/android-beta-build.yml` usa Node 22, JDK 21, Android SDK 36 y Capacitor 8. Ejecuta las pruebas de galería, empaqueta la web, sincroniza Android, compila un APK **debug** y un bundle **unsigned**.

- APK debug: destinado a instalar y probar bajo responsabilidad del equipo, **no para Google Play**.
- AAB unsigned: comprobación de compilación; **NO subible a Google Play** hasta firmarlo con clave de carga autorizada.
- Los artefactos generados por CI caducan a los 7 días.
- CI no accede al keystore ni imprime contraseñas y falla si detecta `mobile/android/keystore.properties` versionado accidentalmente.

**No** subir keystore, `keystore.properties`, secretos, claves service_role ni ficheros de Google Play a GitHub o al chat.

Para compilar localmente:

```bash
node tests/run.mjs
node mobile/pack-web.mjs
cd mobile
npm ci
npx cap sync android
cd android
./gradlew assembleDebug bundleRelease
```

Para Play Store crear o recuperar una clave de subida privada y configurar firma de release **fuera del repositorio**. Confirmar Play App Signing y verificar el identificador de paquete antes del primer envío. No generar una clave diferente si ya existe un registro del mismo paquete.

## 3. Entrada de usuarios y pruebas con familia

1. Abrir la **versión de prueba** de la web o instalar el APK debug privado.
2. Elegir **Atleta**, completar cuenta/perfil y comprobar que la cuenta no puede ver información ni funciones de Coach Studio.
3. Probar inicio/cierre de sesión, retorno de Google, recuperación de contraseña, primer uso, volver al día siguiente, persistencia de rutina, notificaciones y sincronización entre dos dispositivos.
4. Abrir **Explorar vídeos** y probar varias fichas de movilidad, autocarga, fuerza y cardio en Wi-Fi y datos móviles. Una referencia `estado_media=ok` no garantiza que el MP4 remoto funcione.
5. Probar desconexión, bajo almacenamiento, cierres inesperados, tamaño de texto grande y lector de pantalla.
6. No compartir datos de salud reales hasta validar RLS y flujos de revocación del vínculo Coach–Atleta.

## 4. Puertas obligatorias antes de Play Console

- **Autorización**: cerrar y verificar en entorno aislado las reglas RLS y RPC relacionadas con vínculo Coach–Atleta revocado (PR #74, #75, #77, #78). No aplicar la migración incomprobada directamente a producción.
- **Privacidad**: URL pública de política de privacidad exacta; enumerar datos recogidos, finalidad, terceros, retención y derechos RGPD. Revisar cámara, calendario, medidas, rutinas y cualquier función de nube. Formularios «Seguridad de los datos» y «Aplicaciones de salud» completos.
- **Cuentas**: opción real de eliminación de cuenta dentro de la app **y** enlace web funcional para pedir la eliminación de cuenta y datos; verificarlo con una cuenta de prueba.
- **Contenido**: demostrar derechos de uso o retirar referencias audiovisuales de terceros. Los vídeos no se pueden etiquetar como «Sebastián» o «Profesora» sin identidad, técnica y derechos aprobados.
- **Ficha Google Play**: icono, gráfico destacado, capturas auténticas de móvil, descripción veraz, correo de soporte, política de privacidad, clasificación de edad y acceso de revisión mediante cuenta de demostración si el contenido requiere login.
- **Permisos**: validar necesidad del permiso `READ_CALENDAR` y de cámara u otros accesos reales; evitar prometer push remoto cuando solo existe notificación local.
- **Prueba real**: compilar AAB firmado, instalar en Android 16 y en al menos una versión Android anterior; ejecutar pruebas de cierre, arranque, sesión y seguridad.
- **Revisión**: entrar con una cuenta Play Console verificada. Si es cuenta **personal** abierta desde el 13/11/2023, cumplir prueba cerrada de **12 participantes durante 14 días consecutivos** antes de solicitar producción. No confundir prueba interna con la cerrada exigida.

## 5. Distribución recomendada

**Primera etapa: PWA y APK de prueba privado a familiares.**
Posteriormente, cuenta Play Console → crear BAYONA (`app.bayona.fit`) → prueba interna → prueba cerrada → acceso a producción (si aplica) → revisión de políticas → publicación gradual.

La inscripción a Play Console tiene una cuota única de 25 USD si todavía no existe la cuenta. No se realizará un pago, ni se subirá ninguna compilación a Google Play desde este flujo sin los requisitos verificados.

Fuentes oficiales comprobadas el 10/12/2026:
- https://developer.android.com/google/play/requirements/target-sdk
- https://support.google.com/googleplay/android-developer/answer/14151465
- https://support.google.com/googleplay/android-developer/answer/6112435
- https://support.google.com/googleplay/android-developer/answer/10144311
- https://support.google.com/googleplay/android-developer/answer/14738291
- https://capacitorjs.com/docs/v8/android/setting-target-sdk
