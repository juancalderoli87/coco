# Reglas del repositorio COCO

## Ramas (obligatorio)
- `main` = producción. Lo que está en `main` es lo que se ve en cococoncretecompany.com.
- `prueba` = única rama de pruebas. Vercel la publica como vista previa.
- No crear ninguna otra rama. Todo trabajo nuevo se hace en `prueba`.
- Pasar `prueba` a `main` solo cuando Juan lo apruebe explícitamente.
- Vercel solo publica `main` y `prueba` (ver `vercel.json`); cualquier otra rama no se publica.
