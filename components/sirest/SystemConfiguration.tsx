import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Separator } from "../ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Badge } from "../ui/badge";
import { Switch } from "../ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Textarea } from "../ui/textarea";
import { toast } from "sonner@2.0.3";
import { 
  Settings, 
  Building2, 
  Palette, 
  Database, 
  Wifi, 
  Shield, 
  Mail,
  Bell,
  Printer,
  Camera,
  Globe,
  Clock,
  DollarSign,
  Percent,
  Save,
  RefreshCw,
  AlertTriangle,
  CheckCircle,
  Server,
  HardDrive,
  Monitor
} from "lucide-react";

interface SystemConfigurationProps {
  userRole: string;
}

export function SystemConfiguration({ userRole }: SystemConfigurationProps) {
  const [isLoading, setIsLoading] = useState(false);
  
  // Configuraciones del restaurante
  const [restaurantConfig, setRestaurantConfig] = useState({
    name: "Globatech Restaurant",
    address: "Calle 123 #45-67, Bogotá, Colombia",
    phone: "+57 1 234 5678",
    email: "info@globatech.com",
    taxId: "900.123.456-7",
    currency: "COP",
    timezone: "America/Bogota",
    language: "es"
  });

  // Configuraciones del sistema
  const [systemConfig, setSystemConfig] = useState({
    autoLogout: 30,
    sessionTimeout: 120,
    maxUsers: 50,
    backupFrequency: "daily",
    maintenanceMode: false,
    debugMode: false,
    cacheEnabled: true,
    compressionEnabled: true
  });

  // Configuraciones de notificaciones
  const [notificationConfig, setNotificationConfig] = useState({
    emailEnabled: true,
    smsEnabled: false,
    pushEnabled: true,
    lowStockAlerts: true,
    newOrderAlerts: true,
    paymentAlerts: true,
    systemAlerts: true
  });

  // Configuraciones de impresión
  const [printConfig, setPrintConfig] = useState({
    receiptPrinter: "Thermal Printer 01",
    kitchenPrinter: "Kitchen Printer 01",
    paperSize: "80mm",
    autoPrint: true,
    copies: 1
  });

  // Configuraciones financieras
  const [financialConfig, setFinancialConfig] = useState({
    taxRate: 19,
    serviceCharge: 10,
    tipSuggestions: [10, 15, 20],
    roundingEnabled: true,
    paymentMethods: {
      cash: true,
      card: true,
      digital: true,
      transfer: true
    }
  });

  const handleSaveConfiguration = async (section: string) => {
    setIsLoading(true);
    try {
      // Simular guardado de configuración
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success(`Configuración de ${section} actualizada exitosamente`);
    } catch (error) {
      toast.error("Error al guardar la configuración");
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetToDefaults = () => {
    toast.success("Configuración restablecida a valores por defecto");
  };

  // Solo administradores pueden acceder a configuraciones críticas
  const canAccessSystemSettings = userRole === "administrador";

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-900 to-purple-900 rounded-xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center">
              <Settings className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Configuración del Sistema</h1>
              <p className="text-blue-100">Gestiona las configuraciones de SIREST</p>
            </div>
          </div>
          <Badge className="bg-white/20 text-white border-white/30">
            {userRole === "administrador" ? "Acceso Completo" : "Acceso Limitado"}
          </Badge>
        </div>
      </div>

      {/* Contenido Principal */}
      <Tabs defaultValue="restaurant" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2 lg:grid-cols-6">
          <TabsTrigger value="restaurant" className="flex items-center space-x-2">
            <Building2 className="h-4 w-4" />
            <span className="hidden sm:inline">Restaurante</span>
          </TabsTrigger>
          <TabsTrigger value="notifications" className="flex items-center space-x-2">
            <Bell className="h-4 w-4" />
            <span className="hidden sm:inline">Notificaciones</span>
          </TabsTrigger>
          <TabsTrigger value="printing" className="flex items-center space-x-2">
            <Printer className="h-4 w-4" />
            <span className="hidden sm:inline">Impresión</span>
          </TabsTrigger>
          <TabsTrigger value="financial" className="flex items-center space-x-2">
            <DollarSign className="h-4 w-4" />
            <span className="hidden sm:inline">Financiero</span>
          </TabsTrigger>
          {canAccessSystemSettings && (
            <>
              <TabsTrigger value="system" className="flex items-center space-x-2">
                <Server className="h-4 w-4" />
                <span className="hidden sm:inline">Sistema</span>
              </TabsTrigger>
              <TabsTrigger value="security" className="flex items-center space-x-2">
                <Shield className="h-4 w-4" />
                <span className="hidden sm:inline">Seguridad</span>
              </TabsTrigger>
            </>
          )}
        </TabsList>

        {/* Configuración del Restaurante */}
        <TabsContent value="restaurant">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Building2 className="h-5 w-5 text-blue-600" />
                <span>Información del Restaurante</span>
              </CardTitle>
              <CardDescription>
                Configuración básica del establecimiento
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="restaurantName">Nombre del Restaurante</Label>
                  <Input
                    id="restaurantName"
                    value={restaurantConfig.name}
                    onChange={(e) => setRestaurantConfig({...restaurantConfig, name: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Teléfono</Label>
                  <Input
                    id="phone"
                    value={restaurantConfig.phone}
                    onChange={(e) => setRestaurantConfig({...restaurantConfig, phone: e.target.value})}
                  />
                </div>

                <div className="space-y-2 md:col-span-2">
                  <Label htmlFor="address">Dirección</Label>
                  <Textarea
                    id="address"
                    value={restaurantConfig.address}
                    onChange={(e) => setRestaurantConfig({...restaurantConfig, address: e.target.value})}
                    rows={2}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Correo Electrónico</Label>
                  <Input
                    id="email"
                    type="email"
                    value={restaurantConfig.email}
                    onChange={(e) => setRestaurantConfig({...restaurantConfig, email: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="taxId">NIT/RUT</Label>
                  <Input
                    id="taxId"
                    value={restaurantConfig.taxId}
                    onChange={(e) => setRestaurantConfig({...restaurantConfig, taxId: e.target.value})}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="currency">Moneda</Label>
                  <Select value={restaurantConfig.currency} onValueChange={(value) => setRestaurantConfig({...restaurantConfig, currency: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="COP">Peso Colombiano (COP)</SelectItem>
                      <SelectItem value="USD">Dólar Estadounidense (USD)</SelectItem>
                      <SelectItem value="EUR">Euro (EUR)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="timezone">Zona Horaria</Label>
                  <Select value={restaurantConfig.timezone} onValueChange={(value) => setRestaurantConfig({...restaurantConfig, timezone: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="America/Bogota">Colombia (UTC-5)</SelectItem>
                      <SelectItem value="America/Mexico_City">México (UTC-6)</SelectItem>
                      <SelectItem value="America/New_York">Nueva York (UTC-5)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex justify-end">
                <Button onClick={() => handleSaveConfiguration("restaurante")} disabled={isLoading}>
                  {isLoading ? <RefreshCw className="h-4 w-4 animate-spin mr-2" /> : <Save className="h-4 w-4 mr-2" />}
                  Guardar Configuración
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Configuración de Notificaciones */}
        <TabsContent value="notifications">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Bell className="h-5 w-5 text-blue-600" />
                <span>Configuración de Notificaciones</span>
              </CardTitle>
              <CardDescription>
                Gestiona cómo y cuándo recibir notificaciones del sistema
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-base">Notificaciones por Email</Label>
                    <p className="text-sm text-gray-600">Recibir alertas importantes por correo electrónico</p>
                  </div>
                  <Switch
                    checked={notificationConfig.emailEnabled}
                    onCheckedChange={(checked) => setNotificationConfig({...notificationConfig, emailEnabled: checked})}
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-base">Notificaciones Push</Label>
                    <p className="text-sm text-gray-600">Notificaciones en tiempo real en el navegador</p>
                  </div>
                  <Switch
                    checked={notificationConfig.pushEnabled}
                    onCheckedChange={(checked) => setNotificationConfig({...notificationConfig, pushEnabled: checked})}
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-base">Alertas de Stock Bajo</Label>
                    <p className="text-sm text-gray-600">Notificar cuando los productos estén por agotarse</p>
                  </div>
                  <Switch
                    checked={notificationConfig.lowStockAlerts}
                    onCheckedChange={(checked) => setNotificationConfig({...notificationConfig, lowStockAlerts: checked})}
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-base">Nuevos Pedidos</Label>
                    <p className="text-sm text-gray-600">Notificar cuando se reciban nuevos pedidos</p>
                  </div>
                  <Switch
                    checked={notificationConfig.newOrderAlerts}
                    onCheckedChange={(checked) => setNotificationConfig({...notificationConfig, newOrderAlerts: checked})}
                  />
                </div>

                <Separator />

                <div className="flex items-center justify-between">
                  <div className="space-y-0.5">
                    <Label className="text-base">Confirmaciones de Pago</Label>
                    <p className="text-sm text-gray-600">Notificar cuando se procesen pagos</p>
                  </div>
                  <Switch
                    checked={notificationConfig.paymentAlerts}
                    onCheckedChange={(checked) => setNotificationConfig({...notificationConfig, paymentAlerts: checked})}
                  />
                </div>
              </div>

              <div className="flex justify-end">
                <Button onClick={() => handleSaveConfiguration("notificaciones")} disabled={isLoading}>
                  {isLoading ? <RefreshCw className="h-4 w-4 animate-spin mr-2" /> : <Save className="h-4 w-4 mr-2" />}
                  Guardar Configuración
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Configuración de Impresión */}
        <TabsContent value="printing">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Printer className="h-5 w-5 text-blue-600" />
                <span>Configuración de Impresión</span>
              </CardTitle>
              <CardDescription>
                Configuración de impresoras y recibos
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="receiptPrinter">Impresora de Recibos</Label>
                  <Select value={printConfig.receiptPrinter} onValueChange={(value) => setPrintConfig({...printConfig, receiptPrinter: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Thermal Printer 01">Impresora Térmica 01</SelectItem>
                      <SelectItem value="Thermal Printer 02">Impresora Térmica 02</SelectItem>
                      <SelectItem value="Laser Printer 01">Impresora Láser 01</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="kitchenPrinter">Impresora de Cocina</Label>
                  <Select value={printConfig.kitchenPrinter} onValueChange={(value) => setPrintConfig({...printConfig, kitchenPrinter: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Kitchen Printer 01">Impresora Cocina 01</SelectItem>
                      <SelectItem value="Kitchen Printer 02">Impresora Cocina 02</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="paperSize">Tamaño de Papel</Label>
                  <Select value={printConfig.paperSize} onValueChange={(value) => setPrintConfig({...printConfig, paperSize: value})}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="80mm">80mm (Estándar)</SelectItem>
                      <SelectItem value="58mm">58mm (Compacto)</SelectItem>
                      <SelectItem value="A4">A4 (Carta)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="copies">Número de Copias</Label>
                  <Input
                    id="copies"
                    type="number"
                    min="1"
                    max="5"
                    value={printConfig.copies}
                    onChange={(e) => setPrintConfig({...printConfig, copies: parseInt(e.target.value)})}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-base">Impresión Automática</Label>
                  <p className="text-sm text-gray-600">Imprimir automáticamente al confirmar pedidos</p>
                </div>
                <Switch
                  checked={printConfig.autoPrint}
                  onCheckedChange={(checked) => setPrintConfig({...printConfig, autoPrint: checked})}
                />
              </div>

              <div className="flex justify-end">
                <Button onClick={() => handleSaveConfiguration("impresión")} disabled={isLoading}>
                  {isLoading ? <RefreshCw className="h-4 w-4 animate-spin mr-2" /> : <Save className="h-4 w-4 mr-2" />}
                  Guardar Configuración
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Configuración Financiera */}
        <TabsContent value="financial">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <DollarSign className="h-5 w-5 text-blue-600" />
                <span>Configuración Financiera</span>
              </CardTitle>
              <CardDescription>
                Configuración de impuestos, propinas y métodos de pago
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="taxRate" className="flex items-center space-x-2">
                    <Percent className="h-4 w-4" />
                    <span>Tasa de Impuesto (%)</span>
                  </Label>
                  <Input
                    id="taxRate"
                    type="number"
                    min="0"
                    max="50"
                    value={financialConfig.taxRate}
                    onChange={(e) => setFinancialConfig({...financialConfig, taxRate: parseFloat(e.target.value)})}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="serviceCharge" className="flex items-center space-x-2">
                    <Percent className="h-4 w-4" />
                    <span>Cargo por Servicio (%)</span>
                  </Label>
                  <Input
                    id="serviceCharge"
                    type="number"
                    min="0"
                    max="25"
                    value={financialConfig.serviceCharge}
                    onChange={(e) => setFinancialConfig({...financialConfig, serviceCharge: parseFloat(e.target.value)})}
                  />
                </div>
              </div>

              <div className="space-y-4">
                <Label className="text-base">Métodos de Pago Activos</Label>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="flex items-center space-x-2">
                    <Switch
                      checked={financialConfig.paymentMethods.cash}
                      onCheckedChange={(checked) => setFinancialConfig({
                        ...financialConfig, 
                        paymentMethods: {...financialConfig.paymentMethods, cash: checked}
                      })}
                    />
                    <Label>Efectivo</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Switch
                      checked={financialConfig.paymentMethods.card}
                      onCheckedChange={(checked) => setFinancialConfig({
                        ...financialConfig, 
                        paymentMethods: {...financialConfig.paymentMethods, card: checked}
                      })}
                    />
                    <Label>Tarjeta</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Switch
                      checked={financialConfig.paymentMethods.digital}
                      onCheckedChange={(checked) => setFinancialConfig({
                        ...financialConfig, 
                        paymentMethods: {...financialConfig.paymentMethods, digital: checked}
                      })}
                    />
                    <Label>Digital</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Switch
                      checked={financialConfig.paymentMethods.transfer}
                      onCheckedChange={(checked) => setFinancialConfig({
                        ...financialConfig, 
                        paymentMethods: {...financialConfig.paymentMethods, transfer: checked}
                      })}
                    />
                    <Label>Transferencia</Label>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="space-y-0.5">
                  <Label className="text-base">Redondeo Automático</Label>
                  <p className="text-sm text-gray-600">Redondear totales al valor más cercano</p>
                </div>
                <Switch
                  checked={financialConfig.roundingEnabled}
                  onCheckedChange={(checked) => setFinancialConfig({...financialConfig, roundingEnabled: checked})}
                />
              </div>

              <div className="flex justify-end">
                <Button onClick={() => handleSaveConfiguration("financiero")} disabled={isLoading}>
                  {isLoading ? <RefreshCw className="h-4 w-4 animate-spin mr-2" /> : <Save className="h-4 w-4 mr-2" />}
                  Guardar Configuración
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Configuraciones del Sistema - Solo Administradores */}
        {canAccessSystemSettings && (
          <TabsContent value="system">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Server className="h-5 w-5 text-blue-600" />
                  <span>Configuración del Sistema</span>
                </CardTitle>
                <CardDescription>
                  Configuraciones técnicas del sistema SIREST
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="autoLogout">Cierre Automático (minutos)</Label>
                    <Input
                      id="autoLogout"
                      type="number"
                      min="5"
                      max="120"
                      value={systemConfig.autoLogout}
                      onChange={(e) => setSystemConfig({...systemConfig, autoLogout: parseInt(e.target.value)})}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="maxUsers">Máximo de Usuarios Concurrentes</Label>
                    <Input
                      id="maxUsers"
                      type="number"
                      min="10"
                      max="200"
                      value={systemConfig.maxUsers}
                      onChange={(e) => setSystemConfig({...systemConfig, maxUsers: parseInt(e.target.value)})}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="backupFrequency">Frecuencia de Respaldo</Label>
                    <Select value={systemConfig.backupFrequency} onValueChange={(value) => setSystemConfig({...systemConfig, backupFrequency: value})}>
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="hourly">Cada Hora</SelectItem>
                        <SelectItem value="daily">Diario</SelectItem>
                        <SelectItem value="weekly">Semanal</SelectItem>
                        <SelectItem value="monthly">Mensual</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label className="text-base">Modo de Mantenimiento</Label>
                      <p className="text-sm text-gray-600">Desactivar el sistema para mantenimiento</p>
                    </div>
                    <Switch
                      checked={systemConfig.maintenanceMode}
                      onCheckedChange={(checked) => setSystemConfig({...systemConfig, maintenanceMode: checked})}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label className="text-base">Caché del Sistema</Label>
                      <p className="text-sm text-gray-600">Mejorar rendimiento con caché</p>
                    </div>
                    <Switch
                      checked={systemConfig.cacheEnabled}
                      onCheckedChange={(checked) => setSystemConfig({...systemConfig, cacheEnabled: checked})}
                    />
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label className="text-base">Compresión de Datos</Label>
                      <p className="text-sm text-gray-600">Reducir uso de ancho de banda</p>
                    </div>
                    <Switch
                      checked={systemConfig.compressionEnabled}
                      onCheckedChange={(checked) => setSystemConfig({...systemConfig, compressionEnabled: checked})}
                    />
                  </div>
                </div>

                <div className="flex justify-between">
                  <Button variant="outline" onClick={handleResetToDefaults}>
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Restaurar Defaults
                  </Button>
                  <Button onClick={() => handleSaveConfiguration("sistema")} disabled={isLoading}>
                    {isLoading ? <RefreshCw className="h-4 w-4 animate-spin mr-2" /> : <Save className="h-4 w-4 mr-2" />}
                    Guardar Configuración
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        )}

        {/* Configuración de Seguridad - Solo Administradores */}
        {canAccessSystemSettings && (
          <TabsContent value="security">
            <div className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Shield className="h-5 w-5 text-blue-600" />
                    <span>Estado del Sistema</span>
                  </CardTitle>
                  <CardDescription>
                    Información sobre la seguridad y estado del sistema
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 border rounded-lg bg-green-50 border-green-200">
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="h-5 w-5 text-green-600" />
                        <div>
                          <p className="font-medium text-green-900">Sistema Seguro</p>
                          <p className="text-sm text-green-700">Todas las verificaciones pasadas</p>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 border rounded-lg">
                      <div className="flex items-center space-x-2">
                        <Monitor className="h-5 w-5 text-blue-600" />
                        <div>
                          <p className="font-medium">Usuarios Activos</p>
                          <p className="text-sm text-gray-600">12 de 50 máximo</p>
                        </div>
                      </div>
                    </div>

                    <div className="p-4 border rounded-lg">
                      <div className="flex items-center space-x-2">
                        <HardDrive className="h-5 w-5 text-blue-600" />
                        <div>
                          <p className="font-medium">Último Respaldo</p>
                          <p className="text-sm text-gray-600">Hace 2 horas</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Configuraciones de Seguridad Avanzadas</CardTitle>
                  <CardDescription>
                    Configuraciones críticas del sistema
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <div className="flex items-start space-x-3">
                      <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5" />
                      <div>
                        <h4 className="font-medium text-yellow-900">Configuraciones Críticas</h4>
                        <p className="text-sm text-yellow-700 mt-1">
                          Estas configuraciones afectan la seguridad del sistema. Solo modificar si es necesario.
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label className="text-base">Modo Debug</Label>
                        <p className="text-sm text-gray-600">Solo para desarrollo y depuración</p>
                      </div>
                      <Switch
                        checked={systemConfig.debugMode}
                        onCheckedChange={(checked) => setSystemConfig({...systemConfig, debugMode: checked})}
                      />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label className="text-base">Logs Detallados</Label>
                        <p className="text-sm text-gray-600">Registrar todas las actividades del sistema</p>
                      </div>
                      <Switch checked={true} disabled />
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="space-y-0.5">
                        <Label className="text-base">Autenticación de Dos Factores</Label>
                        <p className="text-sm text-gray-600">Próximamente disponible</p>
                      </div>
                      <Switch checked={false} disabled />
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <Button onClick={() => handleSaveConfiguration("seguridad")} disabled={isLoading}>
                      {isLoading ? <RefreshCw className="h-4 w-4 animate-spin mr-2" /> : <Save className="h-4 w-4 mr-2" />}
                      Guardar Configuración
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        )}
      </Tabs>
    </div>
  );
}