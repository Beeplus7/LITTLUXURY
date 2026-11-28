'use client'

import { AuthProvider } from '@/context/AuthContext'
import { CartProvider } from '@/context/CartContext'
import { ProductsProvider } from '@/context/ProductsContext'
import { SupportMessagesProvider } from '@/context/SupportMessagesContext'
import { UIProvider } from '@/context/UIContext'
import { CartRecoveryReminder } from '@/components/CartRecoveryReminder'
import { OrderCapturePrompt } from '@/components/OrderCapturePrompt'
import { ConversionStickyBar } from '@/components/ConversionStickyBar'
import { WhatsAppConcierge } from '@/components/WhatsAppConcierge'
import { ToastProvider } from '@/lib/toast'
import type { ReactNode } from 'react'

export function Providers({ children }: { children: ReactNode }) {
  return (
    <AuthProvider>
      <ProductsProvider>
        <CartProvider>
          <SupportMessagesProvider>
            <UIProvider>
              <ToastProvider>
                {children}
                <CartRecoveryReminder />
                <OrderCapturePrompt />
                <ConversionStickyBar />
                <WhatsAppConcierge />
              </ToastProvider>
            </UIProvider>
          </SupportMessagesProvider>
        </CartProvider>
      </ProductsProvider>
    </AuthProvider>
  )
}
