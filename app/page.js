'use client'
import { useState } from 'react'

export default function Home() {
  const [imageURL, setImageURL] = useState('')
  const [preview, setPreview] = useState(false)
  const [resultado, setResultado] = useState(null)
  const [cargando, setCargando] = useState(null) // null | 'imagen' | 'objetos'

  function previsualizarImagen(e) {
    setImageURL(e.target.value)
    setPreview(!!e.target.value)
    setResultado(null)
  }

  async function analizarImagen() {
    setCargando('imagen')
    setResultado(null)
    const res = await fetch('/api/imagen', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ imageURL })
    })
    const data = await res.json()
    setResultado({ tipo: 'imagen', descripcion: data.descripcion, confianza: data.confianza, etiquetas: data.etiquetas })
    setCargando(null)
  }

  async function detectarObjetos() {
    setCargando('objetos')
    setResultado(null)
    const res = await fetch('/api/objetos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ imageURL })
    })
    const data = await res.json()
    setResultado({ tipo: 'objetos', objetos: data.objects })
    setCargando(null)
  }

  const ocupado = cargando !== null

  return (
    <div style={{
      minHeight: '100vh',
      background: '#1c1c1e',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      fontFamily: "'Segoe UI', sans-serif"
    }}>
      <div style={{ width: '100%', maxWidth: '680px' }}>

        {/* Header */}
        <div style={{ marginBottom: '24px' }}>
          <h1 style={{ fontSize: '22px', fontWeight: '600', color: '#f2f2f7', margin: 0 }}>Azure Vision</h1>
          <p style={{ fontSize: '13px', color: '#8e8e93', marginTop: '4px' }}>Análisis de imágenes con IA</p>
        </div>

        {/* Input */}
        <input
          type="text"
          value={imageURL}
          onChange={previsualizarImagen}
          placeholder="https://ejemplo.com/imagen.jpg"
          style={{
            width: '100%',
            padding: '12px 14px',
            background: '#2c2c2e',
            border: '1px solid #3a3a3c',
            borderRadius: '10px',
            fontSize: '14px',
            color: '#f2f2f7',
            outline: 'none',
            boxSizing: 'border-box',
            marginBottom: '12px',
          }}
        />

        {/* Botones */}
        <div style={{ display: 'flex', gap: '10px', marginBottom: '24px' }}>
          <button
            onClick={analizarImagen}
            disabled={!imageURL || ocupado}
            style={{
              flex: 1,
              padding: '11px',
              background: '#0a84ff',
              color: '#fff',
              border: 'none',
              borderRadius: '10px',
              fontSize: '14px',
              fontWeight: '500',
              cursor: 'pointer',
              opacity: !imageURL || ocupado ? 0.4 : 1
            }}
          >
            {cargando === 'imagen' ? 'Procesando...' : 'Analizar imagen'}
          </button>
          <button
            onClick={detectarObjetos}
            disabled={!imageURL || ocupado}
            style={{
              flex: 1,
              padding: '11px',
              background: '#2c2c2e',
              color: '#0a84ff',
              border: '1px solid #3a3a3c',
              borderRadius: '10px',
              fontSize: '14px',
              fontWeight: '500',
              cursor: 'pointer',
              opacity: !imageURL || ocupado ? 0.4 : 1
            }}
          >
            {cargando === 'objetos' ? 'Procesando...' : 'Detectar objetos'}
          </button>
        </div>

        {/* Panel */}
        {preview && (
          <div style={{ display: 'flex', gap: '16px' }}>

            <div style={{ flex: resultado ? '0 0 44%' : '1' }}>
              <p style={{ fontSize: '11px', color: '#636366', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '8px' }}>Vista previa</p>
              <img
                src={imageURL}
                style={{ width: '100%', height: '220px', objectFit: 'cover', borderRadius: '10px', display: 'block' }}
              />
            </div>

            {resultado && !ocupado && (
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: '11px', color: '#636366', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '8px' }}>Resultado</p>
                <div style={{ background: '#2c2c2e', borderRadius: '10px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>

                  {resultado.tipo === 'imagen' && (
                    <>
                      <div>
                        <p style={{ fontSize: '11px', color: '#8e8e93', marginBottom: '3px' }}>Descripción</p>
                        <p style={{ fontSize: '13px', color: '#f2f2f7', lineHeight: '1.5' }}>{resultado.descripcion}</p>
                      </div>
                      <div>
                        <p style={{ fontSize: '11px', color: '#8e8e93', marginBottom: '3px' }}>Confianza</p>
                        <p style={{ fontSize: '13px', color: '#f2f2f7' }}>{resultado.confianza}</p>
                      </div>
                      <div>
                        <p style={{ fontSize: '11px', color: '#8e8e93', marginBottom: '4px' }}>Etiquetas</p>
                        <p style={{ fontSize: '13px', color: '#f2f2f7', lineHeight: '1.6' }}>
                          {resultado.etiquetas.join(', ')}
                        </p>
                      </div>
                    </>
                  )}

                  {resultado.tipo === 'objetos' && (
                    <div>
                      <p style={{ fontSize: '11px', color: '#8e8e93', marginBottom: '8px' }}>Objetos detectados</p>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {resultado.objetos.map((obj, i) => (
                          <div key={i} style={{ background: '#3a3a3c', borderRadius: '8px', padding: '10px 12px' }}>
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                              <span style={{ fontSize: '13px', color: '#f2f2f7', fontWeight: '500' }}>{obj.objeto}</span>
                              <span style={{ fontSize: '12px', color: '#0a84ff' }}>{obj.confianza}</span>
                            </div>
                            <p style={{ fontSize: '11px', color: '#636366', margin: 0 }}>
                              x: {obj.coordenadas.x}, y: {obj.coordenadas.y} — {obj.coordenadas.ancho}×{obj.coordenadas.alto}px
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                </div>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  )
}