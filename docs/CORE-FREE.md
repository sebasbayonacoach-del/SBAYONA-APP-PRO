# CORE gratuito

El motor de reglas local funciona sin clave API, sin suscripción de CORE y sin enviar automáticamente el historial al proveedor. No es un modelo generativo de ChatGPT. El enlace externo abre ChatGPT sin transferir el perfil ni el chat; se aplican los límites del plan del usuario.

La nube queda deshabilitada por defecto incluso si existe OPENAI_API_KEY. El endpoint solo se habilita con BAYONA_COACH_CLOUD_ENABLED=true y una clave válida; la interfaz requiere confirmación explícita durante la visita. No habilitar en un despliegue público sin autenticación, cuotas globales, presupuesto, política de privacidad, base jurídica y revisión de seguridad. El límite en memoria por IP no es un límite de gasto ni sustituye autenticación. No se han contratado servicios de pago.

Validación: npm test y npm run coach:smoke; revisar en móvil/PWA que CORE muestre GRATIS · LOCAL y que el enlace externo no adjunte datos. Revisar también el comportamiento del service worker en una instalación existente. No sustituye una valoración profesional.
