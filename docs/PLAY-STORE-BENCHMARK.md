# BAYONA — benchmark competitivo y criterios de lanzamiento

Alcance: muestra de fichas públicas Google Play, no censo de todas las aplicaciones ni pruebas de instalación de competidores. Fecha de investigación: diciembre de 2026.

| Referencia | Fortaleza anunciada | Criterio BAYONA |
|---|---|---|
| [Hevy](https://play.google.com/store/apps/details?id=com.hevy) | Registro de entrenamiento | Registrar serie en ≤ 3 acciones, conservar historial |
| [Caliber](https://play.google.com/store/apps/details?id=com.caliberfitness.app) | Fuerza, hábitos y orientación | Ajustes explicables y sin inventar mediciones |
| [Fitbod](https://play.google.com/store/apps/details?id=com.fitbod.fitbod) | Plan adaptativo | Rutinas por objetivo, tiempo, material y recuperación |
| [Home Workout](https://play.google.com/store/apps/details?id=homeworkout.homeworkouts.noequipment) | Vídeo y animación | Demostración propia o con licencia por ejercicio |
| [Boostcamp](https://play.google.com/store/apps/details?id=com.bpmhealth.boostcamp) | Programas | Planes con progresión, niveles y registro |
| [Nike Training Club](https://play.google.com/store/apps/details?id=com.nike.ntc) | Clases guiadas | Flujo manos libres con instrucciones accesibles |
| [JEFIT](https://play.google.com/store/apps/details?id=je.fit) | Catálogo y seguimiento | Búsqueda rápida y datos exportables |

## Cambios de esta rama
- Reloj de descanso por tiempo transcurrido, controles -15/+30 segundos, pausa y accesibilidad; se añade al caché offline.
- CORE local prioriza síntomas y agotamiento intenso y no ofrece tarjetas de inicio de sesión en esos casos. No es diagnóstico ni detector clínico exhaustivo.

## Criterios de producto pendientes (objetivos, no resultados medidos)
- P0: abrir entrenamiento en ≤ 2 acciones tras onboarding; registrar una serie en ≤ 3; no perder registros al cerrar/reabrir; mantener funciones básicas sin coste de API.
- P0: probar offline, permisos de cámara, temporizador con pantalla bloqueada, accesibilidad y derivación profesional en dispositivos Android físicos.
- P1: demostraciones verificadas de cada ejercicio con texto alternativo, audio y pausa; plan adaptado a tiempo/equipamiento; exportación y borrado de datos, recuperación de respaldo.
- P1: validar con 10 usuarios reales, medir tiempo a primera sesión, errores, finalización y satisfacción. Evitar métricas inventadas.
- Publicación: no afirmar superioridad de mercado sin comparativa de uso; auditar privacidad, licencias, requisitos vigentes de Play y pruebas de estabilidad antes de subir un AAB.

La integración gratuita de CORE en la nube está tratada en la rama separada feature/core-free-first; no habilitar servicios de pago automáticamente.
