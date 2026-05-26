import { z } from 'zod';
// Defino el esquema
const ArquitectoSchema = z.object({
nombre: z.string().min(3, "Mínimo 3 caracteres"),
edad: z.number().int().positive().max(120),
email: z.string().email(),
especialidad: z.enum(['frontend', 'backend', 'devops'])
});
// Uso: valido datos inseguros
const datosInseguros = { nombre: "Ana", edad: 25, email: "ana@mail.com", especialidad: "backend" };
const resultado = ArquitectoSchema.safeParse(datosInseguros);
if (resultado.success) {
console.log("Datos válidos", resultado.data);
} else {
console.log("Errores:", resultado.error.errors);
}
