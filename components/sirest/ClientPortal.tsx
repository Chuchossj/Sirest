import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Alert, AlertDescription } from "../ui/alert";
import { 
  Clock, 
  CheckCircle, 
  ChefHat,
  Users,
  Receipt,
  Phone,
  LogOut,
  Building2,
  Utensils,
  Info,
  Star,
  CreditCard
} from "lucide-react";

interface ClientPortalProps {
  userData: any;
  onLogout: () => void;
}

interface OrderStatus {
  id: string;
  status: "confirmado" | "preparando" | "listo" | "servido";
  items: Array<{
    name: string;
    quantity: number;
    price: number;
  }>;
  total: number;
  orderTime: string;
  estimatedTime?: number;
  tableNumber: string;
}

const ORDER_DATA: OrderStatus = {
  id: "ORD-2024-001",
  status: "preparando",
  orderTime: "14:30",
  estimatedTime: 15,
  tableNumber: "12",
  total: 42.50,
  items: [
    { name: "Hamburguesa Clásica", quantity: 1, price: 18.99 },
    { name: "Papas Fritas", quantity: 1, price: 6.50 },
    { name: "Coca Cola", quantity: 2, price: 3.50 },
    { name: "Helado de Vainilla", quantity: 1, price: 6.99 }
  ]
};

const statusConfig = {
  confirmado: {
    icon: CheckCircle,
    label: "Confirmado",
    color: "bg-blue-100 text-blue-800 border-blue-200",
    description: "Su pedido ha sido confirmado y enviado a cocina"
  },
  preparando: {
    icon: ChefHat,
    label: "En Preparación",
    color: "bg-orange-100 text-orange-800 border-orange-200",
    description: "Nuestros chefs están preparando su pedido"
  },
  listo: {
    icon: CheckCircle,
    label: "Listo para Servir",
    color: "bg-green-100 text-green-800 border-green-200",
    description: "Su pedido está listo, el mesero lo llevará pronto"
  },
  servido: {
    icon: Users,
    label: "Servido",
    color: "bg-gray-100 text-gray-800 border-gray-200",
    description: "Su pedido ha sido servido. ¡Disfrute!"
  }
};

export function ClientPortal({ userData, onLogout }: ClientPortalProps) {
  const [order] = useState<OrderStatus>(ORDER_DATA);
  const [requestedBill, setRequestedBill] = useState(false);

  const StatusIcon = statusConfig[order.status].icon;
  const currentStep = Object.keys(statusConfig).indexOf(order.status);

  const requestBill = () => {
    setRequestedBill(true);
    // Aquí se enviaría la notificación al sistema
  };

  const getTimeElapsed = () => {
    const orderTime = new Date(`2024-11-17 ${order.orderTime}`);
    const now = new Date();
    const diff = Math.floor((now.getTime() - orderTime.getTime()) / (1000 * 60));
    return diff;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-orange-50">
      {/* Header */}
      <header className="bg-white/95 backdrop-blur border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-900 to-purple-900 rounded-xl flex items-center justify-center">
                <Utensils className="h-5 w-5 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-blue-900 to-purple-900 bg-clip-text text-transparent">
                  SIREST
                </h1>
                <p className="text-sm text-gray-600">Portal del Cliente</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <Badge variant="outline" className="bg-blue-50 border-blue-200 text-blue-700">
                Mesa {order.tableNumber}
              </Badge>
              <Button 
                variant="outline" 
                size="sm"
                onClick={onLogout}
                className="border-gray-300 text-gray-700 hover:bg-gray-50"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Salir
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto p-6 space-y-8">
        {/* Bienvenida */}
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-bold text-blue-900">
            ¡Bienvenido, {userData.name}!
          </h2>
          <p className="text-gray-600">
            Aquí puede consultar el estado de su pedido y solicitar la cuenta
          </p>
        </div>

        {/* Estado del Pedido */}
        <Card className="shadow-lg border-0 bg-white/95 backdrop-blur">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-xl text-blue-900">
                  Estado de su Pedido #{order.id}
                </CardTitle>
                <CardDescription>
                  Mesa {order.tableNumber} • Realizado a las {order.orderTime}
                </CardDescription>
              </div>
              <Badge className={statusConfig[order.status].color}>
                <StatusIcon className="h-4 w-4 mr-2" />
                {statusConfig[order.status].label}
              </Badge>
            </div>
          </CardHeader>
          
          <CardContent className="space-y-6">
            {/* Progreso del pedido */}
            <div className="space-y-4">
              <h4 className="font-medium text-blue-900">Progreso del Pedido</h4>
              
              <div className="flex items-center justify-between">
                {Object.entries(statusConfig).map(([key, config], index) => {
                  const Icon = config.icon;
                  const isActive = index <= currentStep;
                  const isCurrent = index === currentStep;
                  
                  return (
                    <div key={key} className="flex flex-col items-center space-y-2 flex-1">
                      <div className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all ${
                        isActive 
                          ? isCurrent 
                            ? 'bg-gradient-to-br from-blue-900 to-purple-900 border-blue-900 text-white' 
                            : 'bg-green-500 border-green-500 text-white'
                          : 'bg-gray-100 border-gray-300 text-gray-400'
                      }`}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className={`text-xs text-center font-medium ${
                        isActive ? 'text-blue-900' : 'text-gray-400'
                      }`}>
                        {config.label}
                      </span>
                      {index < Object.keys(statusConfig).length - 1 && (
                        <div className={`hidden sm:block w-full h-1 rounded-full ${
                          index < currentStep ? 'bg-green-500' : 'bg-gray-200'
                        }`} />
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Información actual */}
            <Alert className="border-blue-200 bg-blue-50">
              <Info className="h-4 w-4 text-blue-600" />
              <AlertDescription className="text-blue-800">
                {statusConfig[order.status].description}
                {order.status === "preparando" && order.estimatedTime && (
                  <span className="block mt-1 font-medium">
                    Tiempo estimado: {order.estimatedTime} minutos
                  </span>
                )}
              </AlertDescription>
            </Alert>

            {/* Tiempo transcurrido */}
            <div className="flex items-center justify-center space-x-6 text-sm text-gray-600">
              <div className="flex items-center space-x-2">
                <Clock className="h-4 w-4" />
                <span>Tiempo transcurrido: {getTimeElapsed()} minutos</span>
              </div>
              {order.estimatedTime && (
                <div className="flex items-center space-x-2">
                  <ChefHat className="h-4 w-4" />
                  <span>Tiempo estimado: {order.estimatedTime} minutos</span>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Detalle del Pedido */}
        <Card className="shadow-lg border-0 bg-white/95 backdrop-blur">
          <CardHeader>
            <CardTitle className="text-xl text-blue-900">Detalle del Pedido</CardTitle>
            <CardDescription>Productos solicitados</CardDescription>
          </CardHeader>
          
          <CardContent>
            <div className="space-y-3">
              {order.items.map((item, index) => (
                <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0">
                  <div className="flex-1">
                    <span className="font-medium text-blue-900">{item.quantity}x {item.name}</span>
                  </div>
                  <span className="font-medium text-orange-600">${item.price.toFixed(2)}</span>
                </div>
              ))}
              
              <div className="border-t pt-3 mt-4">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-blue-900">Total:</span>
                  <span className="text-xl font-bold text-orange-600">${order.total.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Solicitar Cuenta */}
        <Card className="shadow-lg border-0 bg-white/95 backdrop-blur">
          <CardHeader>
            <CardTitle className="text-xl text-blue-900">Solicitar Cuenta</CardTitle>
            <CardDescription>
              Cuando esté listo para pagar, puede solicitar la cuenta
            </CardDescription>
          </CardHeader>
          
          <CardContent className="space-y-4">
            {requestedBill ? (
              <Alert className="border-green-200 bg-green-50">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <AlertDescription className="text-green-800">
                  <span className="font-medium">¡Cuenta solicitada!</span>
                  <br />
                  Su mesero le llevará la cuenta en breve. Gracias por su preferencia.
                </AlertDescription>
              </Alert>
            ) : (
              <div className="space-y-4">
                <p className="text-gray-600">
                  Al solicitar la cuenta, nuestro mesero se acercará a su mesa con el comprobante de pago.
                </p>
                
                <div className="flex space-x-4">
                  <Button 
                    onClick={requestBill}
                    className="flex-1 bg-gradient-to-r from-blue-900 to-purple-900 hover:from-blue-800 hover:to-purple-800 text-white"
                    size="lg"
                  >
                    <Receipt className="h-5 w-5 mr-2" />
                    Solicitar Cuenta
                  </Button>
                  
                  <Button 
                    variant="outline"
                    className="border-orange-300 text-orange-700 hover:bg-orange-50"
                  >
                    <Phone className="h-5 w-5 mr-2" />
                    Llamar Mesero
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Información del Restaurante */}
        <Card className="shadow-lg border-0 bg-white/95 backdrop-blur">
          <CardHeader>
            <CardTitle className="text-xl text-blue-900">Información del Restaurante</CardTitle>
          </CardHeader>
          
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h4 className="font-medium text-blue-900">Contacto</h4>
                <div className="space-y-2 text-sm text-gray-600">
                  <div className="flex items-center space-x-2">
                    <Phone className="h-4 w-4" />
                    <span>+57 (1) 234-5678</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Building2 className="h-4 w-4" />
                    <span>Calle 123 #45-67, Bogotá</span>
                  </div>
                </div>
              </div>
              
              <div className="space-y-3">
                <h4 className="font-medium text-blue-900">Horarios</h4>
                <div className="space-y-1 text-sm text-gray-600">
                  <p>Lunes a Jueves: 11:00 AM - 10:00 PM</p>
                  <p>Viernes a Sábado: 11:00 AM - 11:00 PM</p>
                  <p>Domingo: 12:00 PM - 9:00 PM</p>
                </div>
              </div>
            </div>
            
            <div className="mt-6 pt-6 border-t border-gray-200 text-center">
              <div className="flex items-center justify-center space-x-2 mb-2">
                <Star className="h-4 w-4 text-yellow-500 fill-current" />
                <Star className="h-4 w-4 text-yellow-500 fill-current" />
                <Star className="h-4 w-4 text-yellow-500 fill-current" />
                <Star className="h-4 w-4 text-yellow-500 fill-current" />
                <Star className="h-4 w-4 text-yellow-500 fill-current" />
              </div>
              <p className="text-sm text-gray-600">
                Gracias por elegirnos. Su opinión es muy importante para nosotros.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center py-6 text-gray-500">
          <Badge variant="outline" className="bg-white/80 border-gray-300 mb-2">
            <Building2 className="h-3 w-3 mr-2" />
            Powered by Globatech S.A.S
          </Badge>
          <p className="text-xs">© 2024 SIREST. Todos los derechos reservados.</p>
        </div>
      </div>
    </div>
  );
}