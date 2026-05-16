export async function detectarObjetos(imageURL) {
  const response = await fetch(`${process.env.AZURE_ENDPOINT}/vision/v3.2/analyze?visualFeatures=Objects`,
    {
      method: 'POST',
      headers: {
        "Ocp-Apim-Subscription-Key": process.env.AZURE_KEY,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ url: imageURL })
    }
  )

  if (!response.ok) {
    const errorData = await response.json()
    throw new Error(errorData.error.message)
  }

  const data = await response.json()

  const objetosDetectados = data.objects.map(obj => ({
    objeto: obj.object,
    confianza: (obj.confidence * 100).toFixed(2) + '%',
    coordenadas: {
      x: obj.rectangle.x,
      y: obj.rectangle.y,
      ancho: obj.rectangle.w,
      alto: obj.rectangle.h
    }
  }))

  return objetosDetectados
}