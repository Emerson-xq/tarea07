export async function analizarImagen(imageURL) {
  const response = await fetch(
    `${process.env.AZURE_ENDPOINT}/vision/v3.2/analyze?visualFeatures=Categories,Description,Color`,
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

  return {
    descripcion: data.description.captions[0].text,
    confianza: `${(data.description.captions[0].confidence * 100).toFixed(2)}%`,
    etiquetas: data.description.tags
  }
}