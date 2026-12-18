import { beforeEach, describe, expect, it, vi } from 'vitest'
import { webcrypto } from 'node:crypto'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import AppRouter from '@/app/router/AppRouter.jsx'
import AuthProvider from '@/context/auth/AuthProvider.jsx'
import CartProvider from '@/context/cart/CartProvider.jsx'
import InventoryProvider from '@/context/inventory/InventoryProvider.jsx'
import initialInventory from '@/context/inventory/initialInventory.js'
import OrdersProvider from '@/context/orders/OrdersProvider.jsx'
import { registerAccount } from '@/context/auth/authStore.js'

function renderAuthFlow(path) {
  return render(
    <MemoryRouter
      initialEntries={[path]}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <AuthProvider initialUser={null}>
        <OrdersProvider>
          <InventoryProvider initialStock={initialInventory}>
            <CartProvider initialItems={[]}>
              <AppRouter />
            </CartProvider>
          </InventoryProvider>
        </OrdersProvider>
      </AuthProvider>
    </MemoryRouter>,
  )
}

describe('registro y recuperación de cuenta demo', () => {
  beforeEach(() => {
    vi.stubGlobal('crypto', webcrypto)
  })

  it('registra una cuenta con consentimientos y restablece su contraseña', async () => {
    const interaction = userEvent.setup()
    renderAuthFlow('/register')

    await interaction.type(screen.getByLabelText('Nombre'), 'Ana Lectora')
    await interaction.type(screen.getByLabelText('Correo electrónico'), 'ANA@example.com')
    await interaction.type(screen.getByLabelText('Contraseña'), 'clave-segura-123')
    await interaction.type(screen.getByLabelText('Confirmar contraseña'), 'clave-segura-123')
    await interaction.click(screen.getByRole('checkbox', { name: /acepto los términos/i }))
    await interaction.click(screen.getByRole('checkbox', { name: /he leído la/i }))
    await interaction.click(screen.getByRole('checkbox', { name: /declaro que soy mayor/i }))
    await interaction.click(screen.getByRole('button', { name: 'Crear cuenta' }))

    expect(await screen.findByRole('heading', { name: 'Hola, Ana Lectora' })).toBeInTheDocument()
    const accounts = JSON.parse(window.localStorage.getItem('relatos-de-papel-accounts'))
    expect(accounts).toHaveLength(1)
    expect(accounts[0]).toMatchObject({
      email: 'ana@example.com',
      consents: {
        termsVersion: 'demo-v1',
        marketingConsent: false,
      },
    })
    expect(accounts[0].passwordHash).toBeTruthy()
    expect(accounts[0].passwordSalt).toBeTruthy()
    expect(accounts[0]).not.toHaveProperty('password')

    await interaction.click(screen.getByRole('button', { name: 'Cerrar sesión' }))
    await interaction.click(screen.getByRole('link', { name: 'Iniciar sesión' }))
    await interaction.click(screen.getByRole('link', { name: '¿Has olvidado la contraseña?' }))
    await interaction.type(screen.getByLabelText('Correo electrónico'), 'ana@example.com')
    await interaction.click(screen.getByRole('button', { name: 'Generar enlace de recuperación' }))
    await interaction.click(await screen.findByRole('link', { name: 'Abrir enlace de recuperación (demo)' }))

    await interaction.type(screen.getByLabelText('Contraseña'), 'otra-clave-456')
    await interaction.type(screen.getByLabelText('Confirmar contraseña'), 'otra-clave-456')
    await interaction.click(screen.getByRole('button', { name: 'Guardar contraseña nueva' }))
    expect(await screen.findByRole('heading', { name: 'Contraseña actualizada' })).toBeInTheDocument()

    await interaction.click(screen.getByRole('link', { name: 'Volver a iniciar sesión' }))
    await interaction.clear(screen.getByLabelText('Correo electrónico'))
    await interaction.type(screen.getByLabelText('Correo electrónico'), 'ana@example.com')
    await interaction.clear(screen.getByLabelText('Contraseña'))
    await interaction.type(screen.getByLabelText('Contraseña'), 'otra-clave-456')
    await interaction.click(screen.getByRole('button', { name: 'Entrar a mi perfil' }))

    expect(await screen.findByRole('heading', { name: 'Hola, Ana Lectora' })).toBeInTheDocument()
  })

  it('rechaza el registro si faltan las confirmaciones requeridas', async () => {
    const result = await registerAccount({
      name: 'Lector de prueba',
      email: 'lector@example.com',
      password: 'clave-segura-123',
      termsAccepted: false,
      privacyAcknowledged: true,
      guardianDeclaration: true,
      marketingConsent: false,
    })

    expect(result).toEqual({ success: false, reason: 'consentRequired' })
    expect(window.localStorage.getItem('relatos-de-papel-accounts')).toBeNull()
  })

  it('muestra errores para credenciales incorrectas y correos duplicados', async () => {
    const interaction = userEvent.setup()
    renderAuthFlow('/login')

    await interaction.clear(screen.getByLabelText('Correo electrónico'))
    await interaction.type(screen.getByLabelText('Correo electrónico'), 'lucia@relatosdepapel.es')
    await interaction.clear(screen.getByLabelText('Contraseña'))
    await interaction.type(screen.getByLabelText('Contraseña'), 'incorrecta-123')
    await interaction.click(screen.getByRole('button', { name: 'Entrar a mi perfil' }))
    expect(await screen.findByRole('alert')).toHaveTextContent(/correo o la contraseña no son correctos/i)

    await interaction.click(screen.getByRole('link', { name: 'Crear cuenta' }))
    await interaction.type(screen.getByLabelText('Nombre'), 'Lucía duplicada')
    await interaction.type(screen.getByLabelText('Correo electrónico'), 'lucia@relatosdepapel.es')
    await interaction.type(screen.getByLabelText('Contraseña'), 'clave-segura-123')
    await interaction.type(screen.getByLabelText('Confirmar contraseña'), 'clave-segura-123')
    await interaction.click(screen.getByRole('checkbox', { name: /acepto los términos/i }))
    await interaction.click(screen.getByRole('checkbox', { name: /he leído la/i }))
    await interaction.click(screen.getByRole('checkbox', { name: /declaro que soy mayor/i }))
    await interaction.click(screen.getByRole('button', { name: 'Crear cuenta' }))

    expect(await screen.findByRole('alert')).toHaveTextContent(/ya existe una cuenta/i)
  })
})
