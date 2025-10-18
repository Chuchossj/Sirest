import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { Textarea } from "../ui/textarea";
import { 
  ChefHat, 
  Clock, 
  CheckCircle, 
  AlertTriangle,
  Timer,
  Users,
  PlayCircle,
  PauseCircle,
  RotateCcw,
  Bell,
  TrendingUp,
  Activity,
  Target,
  Utensils
} from "lucide-react";

interface OrderItem {
  id: number;
  name: string;
  quantity: number;
  notes?: string;
  category: string;
  preparationTime: number;
  priority: "normal" | "high" | "urgent";
}

interface KitchenOrder {
  id: number;
  tableNumber: string;
  waiter: string;
  items: OrderItem[];
  orderTime: string;
  status: "pending" | "preparing" | "ready" | "delivered";
  priority: "normal" | "high" | "urgent";
  estimatedTime: number;
  actualTime?: number;
  chef?: string;
  notes?: string;
}

const mockOrders: KitchenOrder[] = [
  {
    id: 1,
    tableNumber: "02",
    waiter: "Ana M.",
    orderTime: "12:30",
    status: "pending",
    priority: "normal",
    estimatedTime: 25,
    items: [
      { id: 1, name: "Hamburguesa Premium", quantity: 2, category: "principales", preparationTime: 15, notes: "Sin cebolla", priority: "normal" },
      { id: 2, name: "Pizza Margherita", quantity: 1, category: "principales", preparationTime: 20, priority: "normal" },
      { id: 3, name: "Papas Fritas", quantity: 2, category: "acompañamientos", preparationTime: 8, priority: "normal" }
    ]
  },
  {
    id: 2,
    tableNumber: "05",
    waiter: "Ana M.",
    orderTime: "12:25",
    status: "preparing",
    priority: "high",
    estimatedTime: 18,
    actualTime: 12,
    chef: "Carlos R.",
    items: [
      { id: 4, name: "Pasta Carbonara", quantity: 1, category: "principales", preparationTime: 18, priority: "high" },
      { id: 5, name: "Ensalada César", quantity: 1, category: "ensaladas", preparationTime: 8, priority: "normal" }
    ]
  },
  {
    id: 3,
    tableNumber: "08",
    waiter: "Ana M.",
    orderTime: "12:45",
    status: "preparing",
    priority: "urgent",
    estimatedTime: 15,
    actualTime: 18,
    chef: "María L.",
    items: [
      { id: 6, name: "Salmón a la Plancha", quantity: 1, category: "principales", preparationTime: 15, notes: "Término medio", priority: "urgent" },
      { id: 7, name: "Verduras al Vapor", quantity: 1, category: "acompañamientos", preparationTime: 10, priority: "normal" }
    ]
  },
  {
    id: 4,
    tableNumber: "12",
    waiter: "Luis T.",
    orderTime: "12:20",
    status: "ready",
    priority: "normal",
    estimatedTime: 22,
    actualTime: 20,
    chef: "Carlos R.",
    items: [
      { id: 8, name: "Pollo al Horno", quantity: 2, category: "principales", preparationTime: 25, priority: "normal" },
      { id: 9, name: "Arroz con Verduras", quantity: 2, category: "acompañamientos", preparationTime: 12, priority: "normal" }
    ]
  },
  {
    id: 5,
    tableNumber: "15",
    waiter: "Luis T.",
    orderTime: "12:15",
    status: "ready",
    priority: "normal",
    estimatedTime: 20,
    actualTime: 22,
    chef: "María L.",
    items: [
      { id: 10, name: "Lasaña de Carne", quantity: 1, category: "principales", preparationTime: 30, priority: "normal" },
      { id: 11, name: "Pan de Ajo", quantity: 1, category: "entradas", preparationTime: 5, priority: "normal" }
    ]
  }
];

const statusColors = {
  pending: "bg-yellow-100 text-yellow-800 border-yellow-200",
  preparing: "bg-blue-100 text-blue-800 border-blue-200",
  ready: "bg-green-100 text-green-800 border-green-200",
  delivered: "bg-gray-100 text-gray-800 border-gray-200"
};

const priorityColors = {
  normal: "bg-gray-100 text-gray-800",
  high: "bg-orange-100 text-orange-800", 
  urgent: "bg-red-100 text-red-800"
};

const statusIcons = {
  pending: Clock,
  preparing: PlayCircle,
  ready: CheckCircle,
  delivered: Users
};

interface KitchenModuleProps {
  activeTab?: string;
}

export function KitchenModule({ activeTab }: KitchenModuleProps) {
  const [orders, setOrders] = useState<KitchenOrder[]>(mockOrders);
  const [selectedOrder, setSelectedOrder] = useState<KitchenOrder | null>(null);
  const [chefNotes, setChefNotes] = useState("");
  
  // Mapear activeTab a las pestañas internas
  const getDefaultTab = () => {
    switch (activeTab) {
      case "pending-orders":
        return "active";
      case "preparing-orders":
        return "active";
      case "ready-orders":
        return "ready";
      default:
        return "active";
    }
  };
  
  const [activeInternalTab, setActiveInternalTab] = useState(getDefaultTab());

  const updateOrderStatus = (orderId: number, newStatus: KitchenOrder["status"]) => {
    setOrders(orders.map(order => {
      if (order.id === orderId) {
        const updatedOrder = { 
          ...order, 
          status: newStatus, 
          chef: newStatus === "preparing" ? "Carlos R." : order.chef 
        };
        
        if (newStatus === "ready") {
          updatedOrder.actualTime = (updatedOrder.actualTime || 0) + 5; // Simular tiempo adicional
        }
        
        return updatedOrder;
      }
      return order;
    }));
  };

  const getOrdersByStatus = (status: KitchenOrder["status"]) => {
    return orders.filter(order => order.status === status);
  };

  const getAverageWaitTime = () => {
    const completedOrders = orders.filter(order => order.actualTime);
    if (completedOrders.length === 0) return 0;
    return Math.round(completedOrders.reduce((sum, order) => sum + (order.actualTime || 0), 0) / completedOrders.length);
  };

  const getUrgentOrders = () => {
    return orders.filter(order => 
      order.priority === "urgent" || 
      (order.status === "preparing" && (order.actualTime || 0) > order.estimatedTime + 5)
    ).length;
  };

  const getEfficiencyRate = () => {
    const completedOrders = orders.filter(order => order.actualTime);
    if (completedOrders.length === 0) return 100;
    const onTimeOrders = completedOrders.filter(order => (order.actualTime || 0) <= order.estimatedTime);
    return Math.round((onTimeOrders.length / completedOrders.length) * 100);
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-900 to-purple-900 bg-clip-text text-transparent">
            Panel de Cocina
          </h1>
          <p className="text-gray-600 mt-2 text-lg">
            Gestión de pedidos y preparación - Carlos Rodríguez (Chef Principal)
          </p>
        </div>
        <div className="flex items-center space-x-3 mt-4 lg:mt-0">
          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200 px-3 py-1">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
            Cocina Operativa
          </Badge>
          <Badge className="bg-orange-100 text-orange-800 border-orange-300">
            Turno: 11:00 - 22:00
          </Badge>
        </div>
      </div>

      {/* Estadísticas de cocina */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="border-0 shadow-lg bg-gradient-to-br from-yellow-500 to-yellow-600 text-blue-900">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Órdenes Pendientes</CardTitle>
            <Clock className="h-5 w-5" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{getOrdersByStatus("pending").length}</div>
            <div className="text-xs mt-1">En cola de preparación</div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium opacity-90">En Preparación</CardTitle>
            <ChefHat className="h-5 w-5 opacity-90" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{getOrdersByStatus("preparing").length}</div>
            <div className="text-xs opacity-90 mt-1">Siendo cocinadas</div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-gradient-to-br from-green-500 to-green-600 text-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium opacity-90">Listas</CardTitle>
            <CheckCircle className="h-5 w-5 opacity-90" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{getOrdersByStatus("ready").length}</div>
            <div className="text-xs opacity-90 mt-1">Esperando entrega</div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-gradient-to-br from-purple-500 to-purple-600 text-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium opacity-90">Eficiencia</CardTitle>
            <Target className="h-5 w-5 opacity-90" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{getEfficiencyRate()}%</div>
            <div className="text-xs opacity-90 mt-1">
              {getUrgentOrders() > 0 && (
                <span>⚠️ {getUrgentOrders()} urgentes</span>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs value={activeInternalTab} onValueChange={setActiveInternalTab} className="space-y-8">
        <TabsList className="grid w-full max-w-lg grid-cols-3 bg-white border shadow-sm">
          <TabsTrigger value="active" className="data-[state=active]:bg-orange-100 data-[state=active]:text-orange-900">
            Órdenes Activas
          </TabsTrigger>
          <TabsTrigger value="ready" className="data-[state=active]:bg-green-100 data-[state=active]:text-green-900">
            Listas
          </TabsTrigger>
          <TabsTrigger value="completed" className="data-[state=active]:bg-gray-100 data-[state=active]:text-gray-900">
            Completadas
          </TabsTrigger>
        </TabsList>

        <TabsContent value="active" className="space-y-8">
          {/* Alertas urgentes */}
          {getUrgentOrders() > 0 && (
            <Card className="border-red-200 bg-red-50 border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2 text-red-800">
                  <AlertTriangle className="h-5 w-5" />
                  <span>⚠️ Atención Requerida</span>
                </CardTitle>
                <CardDescription className="text-red-600">
                  {getUrgentOrders()} órden(es) requieren atención inmediata - Tiempos de espera elevados
                </CardDescription>
              </CardHeader>
            </Card>
          )}

          {/* Órdenes pendientes */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-blue-900">Órdenes Pendientes</h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {getOrdersByStatus("pending").map((order) => {
                const Icon = statusIcons[order.status];
                return (
                  <Card key={order.id} className="border-yellow-200 border-0 shadow-lg hover:shadow-xl transition-shadow">
                    <CardHeader className="pb-3 border-b border-yellow-100">
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-lg text-blue-900">Mesa #{order.tableNumber}</CardTitle>
                          <CardDescription>
                            {order.waiter} • {order.orderTime}
                          </CardDescription>
                        </div>
                        <div className="flex flex-col items-end space-y-2">
                          <Badge className={priorityColors[order.priority]}>
                            {order.priority === "urgent" ? "🔥 Urgente" : 
                             order.priority === "high" ? "⚡ Alta" : "📋 Normal"}
                          </Badge>
                          <Badge variant="outline" className="border-yellow-300 text-yellow-700">
                            <Timer className="h-3 w-3 mr-1" />
                            {order.estimatedTime} min
                          </Badge>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-4 space-y-4">
                      <div className="space-y-3">
                        {order.items.map((item) => (
                          <div key={item.id} className="flex justify-between items-start p-3 bg-yellow-50 rounded-lg">
                            <div className="flex-1">
                              <p className="font-medium text-blue-900">{item.quantity}x {item.name}</p>
                              {item.notes && (
                                <p className="text-sm text-orange-600 italic mt-1">📝 {item.notes}</p>
                              )}
                              <p className="text-xs text-gray-600">Categoría: {item.category}</p>
                            </div>
                            <Badge variant="outline" className="text-xs border-orange-300 text-orange-700">
                              {item.preparationTime} min
                            </Badge>
                          </div>
                        ))}
                      </div>
                      
                      <div className="flex space-x-2 pt-2">
                        <Button 
                          className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
                          onClick={() => updateOrderStatus(order.id, "preparing")}
                        >
                          <PlayCircle className="h-4 w-4 mr-2" />
                          Iniciar Preparación
                        </Button>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="outline" size="sm" className="border-gray-300">
                              <RotateCcw className="h-4 w-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Notas del Chef</DialogTitle>
                              <DialogDescription>
                                Agregar observaciones para la Mesa {order.tableNumber}
                              </DialogDescription>
                            </DialogHeader>
                            <Textarea
                              placeholder="Escribir notas sobre la preparación..."
                              value={chefNotes}
                              onChange={(e) => setChefNotes(e.target.value)}
                            />
                            <Button onClick={() => setChefNotes("")}>Guardar Notas</Button>
                          </DialogContent>
                        </Dialog>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Órdenes en preparación */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-blue-900">En Preparación</h3>
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {getOrdersByStatus("preparing").map((order) => {
                const isDelayed = (order.actualTime || 0) > order.estimatedTime + 5;
                return (
                  <Card key={order.id} className={`border-blue-200 border-0 shadow-lg hover:shadow-xl transition-shadow ${isDelayed ? 'ring-2 ring-red-300' : ''}`}>
                    <CardHeader className="pb-3 border-b border-blue-100">
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-lg text-blue-900">Mesa #{order.tableNumber}</CardTitle>
                          <CardDescription>
                            👨‍🍳 Chef: {order.chef} • {order.orderTime}
                          </CardDescription>
                        </div>
                        <div className="flex flex-col items-end space-y-2">
                          <Badge className={`${priorityColors[order.priority]} ${isDelayed ? 'bg-red-100 text-red-800' : ''}`}>
                            {isDelayed ? "⏰ Demorado" : 
                             order.priority === "urgent" ? "🔥 Urgente" : 
                             order.priority === "high" ? "⚡ Alta" : "📋 Normal"}
                          </Badge>
                          <Badge variant="outline" className={`${isDelayed ? "border-red-300 text-red-600" : "border-blue-300 text-blue-700"}`}>
                            <Timer className="h-3 w-3 mr-1" />
                            {order.actualTime || 0}/{order.estimatedTime} min
                          </Badge>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent className="pt-4 space-y-4">
                      <div className="space-y-3">
                        {order.items.map((item) => (
                          <div key={item.id} className="flex justify-between items-start p-3 bg-blue-50 rounded-lg">
                            <div className="flex-1">
                              <p className="font-medium text-blue-900">{item.quantity}x {item.name}</p>
                              {item.notes && (
                                <p className="text-sm text-orange-600 italic mt-1">📝 {item.notes}</p>
                              )}
                              <p className="text-xs text-gray-600">Categoría: {item.category}</p>
                            </div>
                            <Badge variant="outline" className="text-xs border-blue-300 text-blue-700">
                              {item.preparationTime} min
                            </Badge>
                          </div>
                        ))}
                      </div>
                      
                      <div className="flex space-x-2 pt-2">
                        <Button 
                          variant="outline"
                          className="border-yellow-300 text-yellow-700 hover:bg-yellow-50"
                          onClick={() => updateOrderStatus(order.id, "pending")}
                        >
                          <PauseCircle className="h-4 w-4 mr-2" />
                          Pausar
                        </Button>
                        <Button 
                          className="flex-1 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white"
                          onClick={() => updateOrderStatus(order.id, "ready")}
                        >
                          <CheckCircle className="h-4 w-4 mr-2" />
                          Marcar Listo
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="ready" className="space-y-8">
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-semibold text-blue-900">Órdenes Listas para Servir</h3>
              <Button variant="outline" className="border-green-300 text-green-700 hover:bg-green-50">
                <Bell className="h-4 w-4 mr-2" />
                Notificar a Meseros
              </Button>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
              {getOrdersByStatus("ready").map((order) => (
                <Card key={order.id} className="border-green-200 bg-green-50 border-0 shadow-lg">
                  <CardHeader className="pb-3 border-b border-green-200">
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg text-green-900">Mesa #{order.tableNumber}</CardTitle>
                        <CardDescription className="text-green-700">
                          👨‍🍳 Chef: {order.chef} • Listo desde {order.orderTime}
                        </CardDescription>
                      </div>
                      <Badge className="bg-green-100 text-green-800 border-green-300">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        ✅ Listo
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="pt-4 space-y-4">
                    <div className="space-y-3">
                      {order.items.map((item) => (
                        <div key={item.id} className="flex justify-between items-start p-3 bg-white rounded-lg border border-green-200">
                          <div className="flex-1">
                            <p className="font-medium text-green-900">{item.quantity}x {item.name}</p>
                            {item.notes && (
                              <p className="text-sm text-orange-600 italic mt-1">📝 {item.notes}</p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    <div className="flex items-center justify-between text-sm bg-white p-3 rounded-lg border border-green-200">
                      <span className="text-green-800">Tiempo total de preparación:</span>
                      <span className="font-medium text-green-900">{order.actualTime} minutos</span>
                    </div>

                    <Button 
                      variant="outline" 
                      className="w-full border-green-300 text-green-700 hover:bg-green-100"
                      onClick={() => updateOrderStatus(order.id, "delivered")}
                    >
                      <Users className="h-4 w-4 mr-2" />
                      Marcar como Entregado
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="completed" className="space-y-8">
          <Card className="border-0 shadow-lg">
            <CardHeader className="border-b border-gray-100">
              <CardTitle className="text-xl text-blue-900">Órdenes Completadas Hoy</CardTitle>
              <CardDescription>
                Historial de pedidos entregados exitosamente
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-4">
                {getOrdersByStatus("delivered").map((order) => (
                  <div key={order.id} className="flex items-center justify-between p-6 bg-gradient-to-r from-gray-50 to-green-50 rounded-xl border border-gray-200">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gray-500 rounded-xl flex items-center justify-center">
                        <span className="text-white font-bold">#{order.tableNumber}</span>
                      </div>
                      <div>
                        <p className="font-medium text-blue-900">Mesa {order.tableNumber}</p>
                        <p className="text-sm text-gray-600">
                          {order.orderTime} • 👨‍🍳 Chef: {order.chef}
                        </p>
                        <p className="text-xs text-gray-500">{order.items.length} productos</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-lg text-green-600">{order.actualTime} min</p>
                      <p className="text-sm text-gray-600">
                        <span className={`font-medium ${
                          (order.actualTime || 0) <= order.estimatedTime ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {(order.actualTime || 0) <= order.estimatedTime ? '✅ A tiempo' : '⏰ Demorado'}
                        </span>
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Métricas adicionales */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-0 shadow-lg">
          <CardContent className="p-6 text-center">
            <Activity className="h-12 w-12 text-blue-500 mx-auto mb-3" />
            <div className="text-3xl font-bold text-blue-900">{getAverageWaitTime()} min</div>
            <p className="text-sm text-gray-600">Tiempo promedio de preparación</p>
            <p className="text-xs text-green-600 mt-1">-2 min vs objetivo</p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg">
          <CardContent className="p-6 text-center">
            <TrendingUp className="h-12 w-12 text-green-500 mx-auto mb-3" />
            <div className="text-3xl font-bold text-green-600">{getEfficiencyRate()}%</div>
            <p className="text-sm text-gray-600">Eficiencia del equipo</p>
            <p className="text-xs text-green-600 mt-1">+5% vs semana anterior</p>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg">
          <CardContent className="p-6 text-center">
            <Utensils className="h-12 w-12 text-purple-500 mx-auto mb-3" />
            <div className="text-3xl font-bold text-purple-600">{orders.length}</div>
            <p className="text-sm text-gray-600">Órdenes procesadas hoy</p>
            <p className="text-xs text-purple-600 mt-1">Meta: 150 órdenes</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}