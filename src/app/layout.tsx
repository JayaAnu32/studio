import type {Metadata} from 'next';
import './globals.css';
import { Inter, Source_Code_Pro } from 'next/font/google'
import { Toaster } from '@/components/ui/toaster';
import { cn } from '@/lib/utils';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import {
  Banknote,
  Calculator,
  Landmark,
  PiggyBank,
  TrendingUp,
  Wallet,
} from 'lucide-react';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })
const sourceCodePro = Source_Code_Pro({ subsets: ['latin'], variable: '--font-source-code-pro' })


export const metadata: Metadata = {
  title: 'FinSim: Investment Portfolio Simulator',
  description: 'A sandbox to simulate and project your investments.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={cn("font-body antialiased", inter.variable, sourceCodePro.variable)}>
      <SidebarProvider>
          <Sidebar>
            <SidebarHeader>
              <div className="flex items-center gap-2 p-2">
                <Wallet className="size-6 text-primary" />
                <h1 className="text-lg font-semibold">FinSim</h1>
              </div>
            </SidebarHeader>
            <SidebarContent>
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton tooltip="FD/Lump Sum Calculator" isActive>
                    <Landmark />
                    <span>FD/Lump Sum</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton tooltip="SIP Calculator">
                    <TrendingUp />
                    <span>SIP</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton tooltip="RD Calculator">
                    <PiggyBank />
                    <span>RD</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
                <SidebarMenuItem>
                  <SidebarMenuButton tooltip="Loan/EMI Calculator">
                    <Banknote />
                    <span>Loan/EMI</span>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarContent>
          </Sidebar>
          <SidebarInset>
            <header className="flex h-12 items-center justify-between border-b px-4 md:justify-end">
              <SidebarTrigger className="md:hidden" />
            </header>
            <main className="flex-1 overflow-y-auto">
              {children}
            </main>
          </SidebarInset>
        </SidebarProvider>
        <Toaster />
      </body>
    </html>
  );
}
