import { analizarImagen } from '../../../services/imagen'

export async function POST(request) {
  try {
    const { imageURL } = await request.json()
    const resultado = await analizarImagen(imageURL)
    return Response.json(resultado)
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 })
  }
}