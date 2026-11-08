// node scripts/test-catalogo-web.mjs — catálogo de colores sacado de la web.
import assert from 'node:assert/strict'
import { catalogoDesdeWeb } from '../src/shared/backend.mjs'

const web = {
  filamentos: [
    { id: 'f2', material: 'petg', orden: 2 },
    { id: 'f1', material: 'PLA', orden: 1 },
    { id: 'f3', material: 'PLA', orden: 3 }, // PLA seda: mismo material
  ],
  colores: [
    { filamento_id: 'f2', nombre: 'Negro', hex: '#000000', orden: 1 },
    { filamento_id: 'f1', nombre: 'Rojo', hex: '#ff0000', orden: 2 },
    { filamento_id: 'f1', nombre: 'Blanco ', hex: '#ffffff', orden: 1 },
    { filamento_id: 'f3', nombre: 'blanco', hex: '#eeeeee', orden: 1 }, // repetido
    { filamento_id: 'zz', nombre: 'Huérfano', hex: '#123456', orden: 1 },
  ],
}
const previo = [
  { material: 'PLA', color: 'Blanco', color_hex: '#F9FAFB', ajuste_g: 40 },
  { material: 'PLA', color: 'Verde viejo', ajuste_g: 0 },
  { material: 'PLA', color: 'Oro', ajuste_g: 12 },
]
const tipos = [{ name: 'PLA' }, { name: 'PETG' }]

assert.deepEqual(catalogoDesdeWeb(web, previo, tipos), [
  { material: 'PLA', color: 'Blanco', color_hex: '#ffffff', ajuste_g: 40 },
  { material: 'PLA', color: 'Rojo', color_hex: '#ff0000', ajuste_g: 0 },
  { material: 'PETG', color: 'Negro', color_hex: '#000000', ajuste_g: 0 },
  { material: 'PLA', color: 'Oro', ajuste_g: 12 },
])
console.log('ok catalogoDesdeWeb')
