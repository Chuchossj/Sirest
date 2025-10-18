import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Textarea } from "../ui/textarea";
import { 
  CreditCard, 
  DollarSign, 
  Receipt, 
  Calculator,
  Percent,
  Users,
  Clock,
  CheckCircle,
  Printer,
  Smartphone,
  Banknote,
  Zap,
  FileText,
  TrendingUp,
  AlertCircle,
  QrCode,
  Building2
} from "lucide-react";

interface OrderItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  category: string;
}

interface PendingOrder {
  id: number;
  tableNumber: string;
  waiter: string;
  items: OrderItem[];
  subtotal: number;
  time: string;
  status: "pending" | "processing" | "ready";
}

interface Transaction {
  id: number;
  tableNumber: string;
  amount: number;
  paymentMethod: string;
  time: string;
  receiptNumber: string;
  status: "completed" | "pending" | "failed";
}

const pendingOrders: PendingOrder[] = [
  {
    id: 1,
    tableNumber: "02",
    waiter: "Ana M.",
    time: "12:30",
    status: "ready",
    subtotal: 85.50,
    items: [
      { id: 1, name: "Hamburguesa Premium", price: 18.99, quantity: 2, category: "principales" },
      { id: 2, name: "Pizza Margherita", price: 22.50, quantity: 1, category: "principales" },
      { id: 3, name: "Coca Cola", price: 3.50, quantity: 3, category: "bebidas" },
      { id: 4, name: "Café Americano", price: 3.50, quantity: 2, category: "bebidas" }
    ]
  },
  {
    id: 2,
    tableNumber: "06",
    waiter: "Ana M.",
    time: "11:45",
    status: "ready",
    subtotal: 67.20,
    items: [
      { id: 5, name: "Ensalada César", price: 12.99, quantity: 2, category: "ensaladas" },
      { id: 6, name: "Pasta Carbonara", price: 16.80, quantity: 1, category: "principales" },
      { id: 7, name: "Limonada Natural", price: 4.25, quantity: 2, category: "bebidas" },
      { id: 8, name: "Cheesecake", price: 8.99, quantity: 2, category: "postres" }
    ]
  }
];

const recentTransactions: Transaction[] = [
  { id: 1, tableNumber: "05", amount: 42.30, paymentMethod: "Efectivo", time: "12:15", receiptNumber: "SIR-001234", status: "completed" },
  { id: 2, tableNumber: "12", amount: 78.90, paymentMethod: "Tarjeta", time: "12:08", receiptNumber: "SIR-001233", status: "completed" },
  { id: 3, tableNumber: "08", amount: 156.75, paymentMethod: "Transferencia", time: "11:55", receiptNumber: "SIR-001232", status: "completed" },
  { id: 4, tableNumber: "03", amount: 23.50, paymentMethod: "Efectivo", time: "11:42", receiptNumber: "SIR-001231", status: "pending" }
];

interface CashierModuleProps {
  activeTab?: string;
}

export function CashierModule({ activeTab }: CashierModuleProps) {
  const [selectedOrder, setSelectedOrder] = useState<PendingOrder | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<string>("");
  const [receivedAmount, setReceivedAmount] = useState<string>("");
  const [tipAmount, setTipAmount] = useState<string>("");
  const [customerNotes, setCustomerNotes] = useState<string>("");
  const [showReceipt, setShowReceipt] = useState(false);
  
  // Mapear activeTab a las pestañas internas
  const getDefaultTab = () => {
    switch (activeTab) {
      case "pending-payments":
        return "pending";
      case "transactions":
        return "transactions";
      case "cash-management":
        return "cash-management";
      default:
        return "pending";
    }
  };
  
  const [activeInternalTab, setActiveInternalTab] = useState(getDefaultTab());

  const calculateTotals = (order: PendingOrder) => {
    const subtotal = order.subtotal;
    const tax = subtotal * 0.19; // 19% IVA Colombia
    const tip = parseFloat(tipAmount) || 0;
    const service = subtotal * 0.10; // 10% servicio
    const total = subtotal + tax + tip + service;
    
    return { subtotal, tax, tip, service, total };
  };

  const calculateChange = (order: PendingOrder) => {
    const { total } = calculateTotals(order);
    const received = parseFloat(receivedAmount) || 0;
    return Math.max(0, received - total);
  };

  const processPayment = () => {
    if (!selectedOrder || !paymentMethod) return;
    
    // Simular procesamiento de pago
    console.log("Procesando pago...", {
      order: selectedOrder,
      paymentMethod,
      receivedAmount,
      tipAmount,
      totals: calculateTotals(selectedOrder)
    });
    
    setShowReceipt(true);
  };

  const resetForm = () => {
    setSelectedOrder(null);
    setPaymentMethod("");
    setReceivedAmount("");
    setTipAmount("");
    setCustomerNotes("");
    setShowReceipt(false);
  };

  const todaysSales = recentTransactions
    .filter(t => t.status === "completed")
    .reduce((sum, transaction) => sum + transaction.amount, 0);
  const todaysTransactions = recentTransactions.filter(t => t.status === "completed").length;

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-900 to-purple-900 bg-clip-text text-transparent">
            Panel de Caja
          </h1>
          <p className="text-gray-600 mt-2 text-lg">
            Procesamiento de pagos y facturación - Luis Pérez
          </p>
        </div>
        <div className="flex items-center space-x-3 mt-4 lg:mt-0">
          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200 px-3 py-1">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
            Caja Operativa
          </Badge>
          <Badge className="bg-orange-100 text-orange-800 border-orange-300">
            Turno: 09:00 - 17:00
          </Badge>
        </div>
      </div>

      {/* Estadísticas del día */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="border-0 shadow-lg bg-gradient-to-br from-green-500 to-green-600 text-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium opacity-90">Ventas del Día</CardTitle>
            <DollarSign className="h-5 w-5 opacity-90" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">${todaysSales.toLocaleString()}</div>
            <div className="flex items-center space-x-1 text-xs opacity-90 mt-1">
              <TrendingUp className="h-3 w-3" />
              <span>+8% vs ayer</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium opacity-90">Transacciones</CardTitle>
            <Receipt className="h-5 w-5 opacity-90" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{todaysTransactions}</div>
            <div className="text-xs opacity-90 mt-1">
              Promedio: <span className="font-medium">${(todaysSales / todaysTransactions).toFixed(2)}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-gradient-to-br from-orange-500 to-orange-600 text-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium opacity-90">Órdenes Pendientes</CardTitle>
            <Clock className="h-5 w-5 opacity-90" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{pendingOrders.length}</div>
            <div className="text-xs opacity-90 mt-1">
              <span>Listas para cobrar</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-gradient-to-br from-purple-500 to-purple-600 text-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium opacity-90">Efectivo en Caja</CardTitle>
            <Banknote className="h-5 w-5 opacity-90" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">$1,250,000</div>
            <div className="text-xs opacity-90 mt-1">
              Último arqueo: <span className="font-medium">09:00</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeInternalTab} onValueChange={setActiveInternalTab} className="space-y-8">
        <TabsList className="grid w-full max-w-lg grid-cols-3 bg-white border shadow-sm">
          <TabsTrigger value="pending" className="data-[state=active]:bg-orange-100 data-[state=active]:text-orange-900">
            Órdenes Pendientes
          </TabsTrigger>
          <TabsTrigger value="transactions" className="data-[state=active]:bg-green-100 data-[state=active]:text-green-900">
            Transacciones
          </TabsTrigger>
          <TabsTrigger value="cash-management" className="data-[state=active]:bg-blue-100 data-[state=active]:text-blue-900">
            Caja y Arqueo
          </TabsTrigger>
        </TabsList>

        <TabsContent value="pending" className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Órdenes pendientes */}
            <Card className="border-0 shadow-lg">
              <CardHeader className="border-b border-gray-100">
                <CardTitle className="text-xl text-blue-900">Órdenes Listas para Cobrar</CardTitle>
                <CardDescription>
                  Selecciona una orden para procesar el pago
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6 space-y-4">
                {pendingOrders.map((order) => (
                  <Card 
                    key={order.id} 
                    className={`cursor-pointer transition-all hover:shadow-lg border-2 ${
                      selectedOrder?.id === order.id ? "border-blue-500 bg-blue-50" : "border-gray-200"
                    }`}
                    onClick={() => setSelectedOrder(order)}
                  >
                    <CardContent className="p-4">
                      <div className="flex justify-between items-start mb-3">
                        <div>
                          <h3 className="font-semibold text-blue-900">Mesa #{order.tableNumber}</h3>
                          <p className="text-sm text-gray-600">Mesero: {order.waiter}</p>
                          <p className="text-sm text-gray-600">Hora: {order.time}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold text-xl text-orange-600">${order.subtotal.toFixed(2)}</p>
                          <Badge className="bg-green-100 text-green-800 border-green-300">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Listo
                          </Badge>
                        </div>
                      </div>
                      <div className="text-sm text-gray-600">
                        {order.items.length} productos • Total con impuestos: ${(order.subtotal * 1.29).toFixed(2)}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </CardContent>
            </Card>

            {/* Panel de procesamiento de pago */}
            <Card className="border-0 shadow-lg">
              <CardHeader className="border-b border-gray-100">
                <CardTitle className="flex items-center space-x-2 text-xl text-blue-900">
                  <Calculator className="h-5 w-5" />
                  <span>Procesar Pago</span>
                </CardTitle>
                <CardDescription>
                  {selectedOrder ? `Mesa ${selectedOrder.tableNumber}` : "Selecciona una orden"}
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6 space-y-6">
                {selectedOrder ? (
                  <>
                    {/* Detalle de la orden */}
                    <div className="space-y-3">
                      <h4 className="font-semibold text-blue-900">Detalle del Pedido</h4>
                      <div className="max-h-32 overflow-y-auto space-y-2 bg-gray-50 p-3 rounded-lg">
                        {selectedOrder.items.map((item) => (
                          <div key={item.id} className="flex justify-between text-sm">
                            <span>{item.quantity}x {item.name}</span>
                            <span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Cálculos detallados */}
                    <div className="border-t pt-4 space-y-3 bg-blue-50 p-4 rounded-lg">
                      <div className="flex justify-between text-sm">
                        <span>Subtotal:</span>
                        <span>${calculateTotals(selectedOrder).subtotal.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Servicio (10%):</span>
                        <span>${calculateTotals(selectedOrder).service.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>IVA (19%):</span>
                        <span>${calculateTotals(selectedOrder).tax.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Propina:</span>
                        <span>${calculateTotals(selectedOrder).tip.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between font-bold text-lg border-t pt-2 text-blue-900">
                        <span>Total a Pagar:</span>
                        <span>${calculateTotals(selectedOrder).total.toFixed(2)}</span>
                      </div>
                    </div>

                    {/* Propina */}
                    <div className="space-y-3">
                      <Label htmlFor="tip" className="text-blue-900 font-medium">Propina (opcional)</Label>
                      <div className="flex space-x-2">
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => setTipAmount((selectedOrder.subtotal * 0.10).toFixed(2))}
                          className="border-orange-300 text-orange-700 hover:bg-orange-50"
                        >
                          10%
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => setTipAmount((selectedOrder.subtotal * 0.15).toFixed(2))}
                          className="border-orange-300 text-orange-700 hover:bg-orange-50"
                        >
                          15%
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => setTipAmount((selectedOrder.subtotal * 0.20).toFixed(2))}
                          className="border-orange-300 text-orange-700 hover:bg-orange-50"
                        >
                          20%
                        </Button>
                        <Input
                          id="tip"
                          type="number"
                          placeholder="$0.00"
                          value={tipAmount}
                          onChange={(e) => setTipAmount(e.target.value)}
                          className="flex-1 border-gray-300 focus:border-orange-500"
                        />
                      </div>
                    </div>

                    {/* Método de pago */}
                    <div className="space-y-3">
                      <Label className="text-blue-900 font-medium">Método de Pago</Label>
                      <div className="grid grid-cols-2 gap-3">
                        <Button
                          variant={paymentMethod === "efectivo" ? "default" : "outline"}
                          onClick={() => setPaymentMethod("efectivo")}
                          className={`flex items-center space-x-2 ${paymentMethod === "efectivo" ? "bg-green-600 hover:bg-green-700" : "border-gray-300"}`}
                        >
                          <Banknote className="h-4 w-4" />
                          <span>Efectivo</span>
                        </Button>
                        <Button
                          variant={paymentMethod === "tarjeta" ? "default" : "outline"}
                          onClick={() => setPaymentMethod("tarjeta")}
                          className={`flex items-center space-x-2 ${paymentMethod === "tarjeta" ? "bg-blue-600 hover:bg-blue-700" : "border-gray-300"}`}
                        >
                          <CreditCard className="h-4 w-4" />
                          <span>Tarjeta</span>
                        </Button>
                        <Button
                          variant={paymentMethod === "transferencia" ? "default" : "outline"}
                          onClick={() => setPaymentMethod("transferencia")}
                          className={`flex items-center space-x-2 ${paymentMethod === "transferencia" ? "bg-purple-600 hover:bg-purple-700" : "border-gray-300"}`}
                        >
                          <Smartphone className="h-4 w-4" />
                          <span>Transferencia</span>
                        </Button>
                        <Button
                          variant={paymentMethod === "qr" ? "default" : "outline"}
                          onClick={() => setPaymentMethod("qr")}
                          className={`flex items-center space-x-2 ${paymentMethod === "qr" ? "bg-orange-600 hover:bg-orange-700" : "border-gray-300"}`}
                        >
                          <QrCode className="h-4 w-4" />
                          <span>QR</span>
                        </Button>
                      </div>
                    </div>

                    {/* Monto recibido (solo para efectivo) */}
                    {paymentMethod === "efectivo" && (
                      <div className="space-y-2">
                        <Label htmlFor="received" className="text-blue-900 font-medium">Monto Recibido</Label>
                        <Input
                          id="received"
                          type="number"
                          placeholder="$0.00"
                          value={receivedAmount}
                          onChange={(e) => setReceivedAmount(e.target.value)}
                          className="border-gray-300 focus:border-green-500"
                        />
                        {receivedAmount && (
                          <div className="flex justify-between text-lg font-medium p-3 bg-green-50 rounded-lg">
                            <span className="text-green-800">Cambio:</span>
                            <span className="text-green-700 font-bold">
                              ${calculateChange(selectedOrder).toFixed(2)}
                            </span>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Notas */}
                    <div className="space-y-2">
                      <Label htmlFor="notes" className="text-blue-900 font-medium">Notas (opcional)</Label>
                      <Textarea
                        id="notes"
                        placeholder="Observaciones adicionales..."
                        value={customerNotes}
                        onChange={(e) => setCustomerNotes(e.target.value)}
                        rows={2}
                        className="border-gray-300 focus:border-blue-500"
                      />
                    </div>

                    {/* Botones de acción */}
                    <div className="space-y-3">
                      <Button 
                        className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white" 
                        size="lg"
                        onClick={processPayment}
                        disabled={!paymentMethod || (paymentMethod === "efectivo" && !receivedAmount)}
                      >
                        <CreditCard className="h-5 w-5 mr-2" />
                        Procesar Pago - ${calculateTotals(selectedOrder).total.toFixed(2)}
                      </Button>
                      
                      <div className="grid grid-cols-2 gap-2">
                        <Button variant="outline" size="sm" className="border-blue-300 text-blue-700 hover:bg-blue-50">
                          <Printer className="h-4 w-4 mr-2" />
                          Factura
                        </Button>
                        <Button variant="outline" size="sm" className="border-purple-300 text-purple-700 hover:bg-purple-50">
                          <FileText className="h-4 w-4 mr-2" />
                          Recibo
                        </Button>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="text-center py-12">
                    <Receipt className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500 text-lg">
                      Selecciona una orden para procesar el pago
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="transactions" className="space-y-8">
          <Card className="border-0 shadow-lg">
            <CardHeader className="border-b border-gray-100">
              <CardTitle className="text-xl text-blue-900">Transacciones del Día</CardTitle>
              <CardDescription>
                Historial de pagos procesados hoy
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-4">
                {recentTransactions.map((transaction) => (
                  <div key={transaction.id} className="flex items-center justify-between p-6 bg-gradient-to-r from-green-50 to-blue-50 rounded-xl border border-gray-200">
                    <div className="flex items-center space-x-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                        transaction.status === 'completed' ? 'bg-green-500' : 
                        transaction.status === 'pending' ? 'bg-yellow-500' : 'bg-red-500'
                      }`}>
                        <span className="text-white font-bold">#{transaction.tableNumber}</span>
                      </div>
                      <div>
                        <p className="font-medium text-blue-900">Mesa {transaction.tableNumber}</p>
                        <p className="text-sm text-gray-600">
                          {transaction.time} • {transaction.paymentMethod}
                        </p>
                        <p className="text-xs text-gray-500">#{transaction.receiptNumber}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-xl text-green-600">${transaction.amount.toLocaleString()}</p>
                      <Badge className={
                        transaction.status === 'completed' ? 'bg-green-100 text-green-800 border-green-300' :
                        transaction.status === 'pending' ? 'bg-yellow-100 text-yellow-800 border-yellow-300' :
                        'bg-red-100 text-red-800 border-red-300'
                      }>
                        {transaction.status === 'completed' ? <CheckCircle className="h-3 w-3 mr-1" /> :
                         transaction.status === 'pending' ? <Clock className="h-3 w-3 mr-1" /> :
                         <AlertCircle className="h-3 w-3 mr-1" />}
                        {transaction.status === 'completed' ? 'Completado' :
                         transaction.status === 'pending' ? 'Pendiente' : 'Fallido'}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="cash-management" className="space-y-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Arqueo de caja */}
            <Card className="border-0 shadow-lg">
              <CardHeader className="border-b border-gray-100">
                <CardTitle className="text-xl text-blue-900">Arqueo de Caja</CardTitle>
                <CardDescription>
                  Control de efectivo y cuadre de turno
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6 space-y-6">
                <div className="bg-blue-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-blue-900 mb-3">Efectivo Inicial</h4>
                  <p className="text-2xl font-bold text-blue-600">$500,000</p>
                  <p className="text-sm text-gray-600">Apertura de turno: 09:00</p>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-blue-900">Movimientos del Día</h4>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-green-50 p-3 rounded-lg">
                      <p className="text-sm text-green-700">Ingresos Efectivo</p>
                      <p className="text-xl font-bold text-green-600">
                        ${recentTransactions.filter(t => t.paymentMethod === 'Efectivo').reduce((sum, t) => sum + t.amount, 0).toLocaleString()}
                      </p>
                    </div>
                    <div className="bg-red-50 p-3 rounded-lg">
                      <p className="text-sm text-red-700">Retiros</p>
                      <p className="text-xl font-bold text-red-600">$50,000</p>
                    </div>
                  </div>

                  <div className="bg-purple-50 p-4 rounded-lg">
                    <p className="text-sm text-purple-700">Total Esperado en Caja</p>
                    <p className="text-2xl font-bold text-purple-600">$1,200,000</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <Label className="text-blue-900 font-medium">Conteo Real</Label>
                  <Input 
                    type="number" 
                    placeholder="Ingrese el conteo manual"
                    className="border-gray-300 focus:border-blue-500"
                  />
                  <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                    <Calculator className="h-4 w-4 mr-2" />
                    Realizar Arqueo
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Resumen de métodos de pago */}
            <Card className="border-0 shadow-lg">
              <CardHeader className="border-b border-gray-100">
                <CardTitle className="text-xl text-blue-900">Resumen de Métodos de Pago</CardTitle>
                <CardDescription>
                  Distribución de pagos del día
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6 space-y-4">
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Banknote className="h-8 w-8 text-green-600" />
                      <div>
                        <p className="font-medium text-green-900">Efectivo</p>
                        <p className="text-sm text-green-600">
                          {recentTransactions.filter(t => t.paymentMethod === 'Efectivo').length} transacciones
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-green-600">
                        ${recentTransactions.filter(t => t.paymentMethod === 'Efectivo').reduce((sum, t) => sum + t.amount, 0).toLocaleString()}
                      </p>
                      <p className="text-sm text-green-500">45% del total</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <CreditCard className="h-8 w-8 text-blue-600" />
                      <div>
                        <p className="font-medium text-blue-900">Tarjeta</p>
                        <p className="text-sm text-blue-600">
                          {recentTransactions.filter(t => t.paymentMethod === 'Tarjeta').length} transacciones
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-blue-600">
                        ${recentTransactions.filter(t => t.paymentMethod === 'Tarjeta').reduce((sum, t) => sum + t.amount, 0).toLocaleString()}
                      </p>
                      <p className="text-sm text-blue-500">30% del total</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-purple-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Smartphone className="h-8 w-8 text-purple-600" />
                      <div>
                        <p className="font-medium text-purple-900">Transferencia</p>
                        <p className="text-sm text-purple-600">
                          {recentTransactions.filter(t => t.paymentMethod === 'Transferencia').length} transacciones
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-purple-600">
                        ${recentTransactions.filter(t => t.paymentMethod === 'Transferencia').reduce((sum, t) => sum + t.amount, 0).toLocaleString()}
                      </p>
                      <p className="text-sm text-purple-500">25% del total</p>
                    </div>
                  </div>
                </div>

                <div className="border-t pt-4">
                  <div className="flex justify-between items-center mb-4">
                    <span className="font-bold text-blue-900">Total General:</span>
                    <span className="text-2xl font-bold text-green-600">${todaysSales.toLocaleString()}</span>
                  </div>
                  
                  <Button variant="outline" className="w-full border-blue-300 text-blue-700 hover:bg-blue-50">
                    <FileText className="h-4 w-4 mr-2" />
                    Generar Reporte de Cierre
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>

      {/* Dialog de recibo */}
      <Dialog open={showReceipt} onOpenChange={setShowReceipt}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-center text-blue-900">Recibo de Pago</DialogTitle>
            <DialogDescription className="text-center">
              Pago procesado exitosamente
            </DialogDescription>
          </DialogHeader>
          {selectedOrder && (
            <div className="space-y-4">
              <div className="text-center p-4 bg-green-50 rounded-lg border border-green-200">
                <CheckCircle className="h-12 w-12 text-green-600 mx-auto mb-2" />
                <p className="font-bold text-lg text-green-800">¡Pago Exitoso!</p>
                <p className="text-sm text-green-600">Mesa {selectedOrder.tableNumber}</p>
              </div>
              
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Recibo:</span>
                  <span className="font-medium">SIR-{String(Date.now()).slice(-6)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Método:</span>
                  <span className="font-medium">{paymentMethod}</span>
                </div>
                <div className="flex justify-between font-bold text-lg border-t pt-2">
                  <span>Total:</span>
                  <span>${calculateTotals(selectedOrder).total.toFixed(2)}</span>
                </div>
              </div>
              
              <div className="flex space-x-2">
                <Button onClick={() => setShowReceipt(false)} variant="outline" className="flex-1">
                  <Printer className="h-4 w-4 mr-2" />
                  Imprimir
                </Button>
                <Button onClick={resetForm} className="flex-1 bg-blue-600 hover:bg-blue-700">
                  Continuar
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}