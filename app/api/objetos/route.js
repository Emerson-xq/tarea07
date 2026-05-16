import { detectarObjetos } from '../../../services/detector'

export async function POST(request) {
  try {
    const { imageURL } = await request.json()
    const objects = await detectarObjetos(imageURL)
    return Response.json({ objects })
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 })
  }
}