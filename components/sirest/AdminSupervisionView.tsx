import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { 
  Users, 
  DollarSign, 
  ChefHat, 
  Clock, 
  CheckCircle,
  AlertTriangle,
  Activity,
  MapPin,
  CreditCard,
  TrendingUp,
  TrendingDown,
  Timer,
  Bell,
  UserCheck,
  Utensils,
  Receipt,
  Target,
  BarChart3,
  Eye,
  RefreshCw
} from "lucide-react";

interface StaffMember {
  id: number;
  name: string;
  role: "mesero" | "cajero" | "cocinero";
  status: "activo" | "descanso" | "ocupado";
  currentTask?: string;
  performance: number;
  assignedTables?: string[];
  ordersHandled: number;
  shiftStart: string;
  earnings?: number;
}

interface TableAssignment {
  tableNumber: string;
  waiter: string;
  guests: number;
  orderValue: number;
  status: "libre" | "ocupada" | "pagando";
  timeOccupied: number; // minutos
}

interface KitchenOrder {
  id: string;
  tableNumber: string;
  chef: string;
  items: string[];
  status: "preparando" | "listo";
  prepTime: number;
  estimatedTime: number;
  priority: "normal" | "alta" | "urgente";
}

interface CashierActivity {
  cashier: string;
  transactionsToday: number;
  totalProcessed: number;
  averageTime: number; // segundos por transacción
  paymentMethods: {
    efectivo: number;
    tarjeta: number;
    transferencia: number;
  };
  cashBalance: number;
}

// Datos simulados del personal activo
const activeStaff: StaffMember[] = [
  {
    id: 1,
    name: "Ana Martínez",
    role: "mesero",
    status: "activo",
    currentTask: "Atendiendo Mesa 12",
    performance: 92,
    assignedTables: ["02", "04", "06", "08", "12", "15"],
    ordersHandled: 23,
    shiftStart: "11:00",
    earnings: 45000
  },
  {
    id: 2,
    name: "María González",
    role: "mesero",
    status: "activo",
    currentTask: "Tomando pedido Mesa 18",
    performance: 88,
    assignedTables: ["01", "03", "07", "09", "18", "20"],
    ordersHandled: 19,
    shiftStart: "11:30",
    earnings: 38000
  },
  {
    id: 3,
    name: "Carlos Rodríguez",
    role: "cocinero",
    status: "ocupado",
    currentTask: "Preparando Pasta Carbonara",
    performance: 95,
    ordersHandled: 35,
    shiftStart: "10:00"
  },
  {
    id: 4,
    name: "Juan Pérez",
    role: "cocinero",
    status: "activo",
    currentTask: "Disponible",
    performance: 87,
    ordersHandled: 28,
    shiftStart: "10:30"
  },
  {
    id: 5,
    name: "Luis Fernández",
    role: "cajero",
    status: "activo",
    currentTask: "Procesando pago Mesa 15",
    performance: 94,
    ordersHandled: 42,
    shiftStart: "09:00",
    earnings: 156750
  },
  {
    id: 6,
    name: "Sandra López",
    role: "cajero",
    status: "descanso",
    currentTask: "Descanso programado",
    performance: 91,
    ordersHandled: 35,
    shiftStart: "12:00",
    earnings: 98200
  }
];

// Asignaciones de mesas actuales
const tableAssignments: TableAssignment[] = [
  { tableNumber: "02", waiter: "Ana Martínez", guests: 4, orderValue: 85500, status: "ocupada", timeOccupied: 45 },
  { tableNumber: "04", waiter: "Ana Martínez", guests: 6, orderValue: 125800, status: "ocupada", timeOccupied: 62 },
  { tableNumber: "06", waiter: "Ana Martínez", guests: 3, orderValue: 67200, status: "pagando", timeOccupied: 85 },
  { tableNumber: "08", waiter: "Ana Martínez", guests: 2, orderValue: 42300, status: "ocupada", timeOccupied: 23 },
  { tableNumber: "12", waiter: "Ana Martínez", guests: 5, orderValue: 96750, status: "ocupada", timeOccupied: 38 },
  { tableNumber: "15", waiter: "Ana Martínez", guests: 2, orderValue: 55400, status: "pagando", timeOccupied: 72 },
  { tableNumber: "01", waiter: "María González", guests: 2, orderValue: 32100, status: "ocupada", timeOccupied: 28 },
  { tableNumber: "03", waiter: "María González", guests: 4, orderValue: 78900, status: "ocupada", timeOccupied: 41 },
  { tableNumber: "07", waiter: "María González", guests: 3, orderValue: 54700, status: "ocupada", timeOccupied: 19 },
  { tableNumber: "09", waiter: "María González", guests: 8, orderValue: 167300, status: "ocupada", timeOccupied: 55 }
];

// Órdenes en cocina
const kitchenOrders: KitchenOrder[] = [
  {
    id: "ORD-001",
    tableNumber: "02",
    chef: "Carlos Rodríguez",
    items: ["Hamburguesa Premium x2", "Pizza Margherita x1"],
    status: "preparando",
    prepTime: 15,
    estimatedTime: 25,
    priority: "normal"
  },
  {
    id: "ORD-002",
    tableNumber: "12",
    chef: "Carlos Rodríguez",
    items: ["Pasta Carbonara x3"],
    status: "preparando",
    prepTime: 22,
    estimatedTime: 18,
    priority: "urgente"
  },
  {
    id: "ORD-003",
    tableNumber: "07",
    chef: "Juan Pérez",
    items: ["Salmón a la Plancha x2", "Verduras al Vapor x2"],
    status: "listo",
    prepTime: 20,
    estimatedTime: 20,
    priority: "normal"
  },
  {
    id: "ORD-004",
    tableNumber: "18",
    chef: "Juan Pérez",
    items: ["Pollo Teriyaki x1", "Arroz Frito x2"],
    status: "preparando",
    prepTime: 8,
    estimatedTime: 15,
    priority: "alta"
  }
];

// Actividad de cajeros
const cashierActivity: CashierActivity[] = [
  {
    cashier: "Luis Fernández",
    transactionsToday: 42,
    totalProcessed: 156750,
    averageTime: 85,
    paymentMethods: {
      efectivo: 67500,
      tarjeta: 52250,
      transferencia: 37000
    },
    cashBalance: 450000
  },
  {
    cashier: "Sandra López",
    transactionsToday: 35,
    totalProcessed: 98200,
    averageTime: 92,
    paymentMethods: {
      efectivo: 35800,
      tarjeta: 38400,
      transferencia: 24000
    },
    cashBalance: 285000
  }
];

interface AdminSupervisionViewProps {
  module: "tables" | "pos" | "kitchen";
}

export function AdminSupervisionView({ module }: AdminSupervisionViewProps) {
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1000);
  };

  const getStaffByRole = (role: string) => {
    return activeStaff.filter(staff => staff.role === role);
  };

  const getTotalEarnings = () => {
    return [...tableAssignments, ...cashierActivity].reduce((total, item) => {
      if ('orderValue' in item) return total + item.orderValue;
      if ('totalProcessed' in item) return total + item.totalProcessed;
      return total;
    }, 0);
  };

  const getModuleTitle = () => {
    switch (module) {
      case "tables": return "Control de Mesas";
      case "pos": return "Punto de Venta";
      case "kitchen": return "Control de Cocina";
      default: return "Supervisión";
    }
  };

  const getModuleIcon = () => {
    switch (module) {
      case "tables": return Utensils;
      case "pos": return CreditCard;
      case "kitchen": return ChefHat;
      default: return Activity;
    }
  };

  const ModuleIcon = getModuleIcon();

  return (
    <div className="space-y-8">
      {/* Header de supervisión */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-900 to-purple-900 bg-clip-text text-transparent">
            {getModuleTitle()} - Vista Administrativa
          </h1>
          <p className="text-gray-600 mt-2 text-lg">
            Supervisión en tiempo real • {new Date().toLocaleTimeString('es-ES')}
          </p>
        </div>
        <div className="flex items-center space-x-3 mt-4 lg:mt-0">
          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200 px-3 py-1">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
            Sistema Operativo
          </Badge>
          <Button 
            variant="outline" 
            onClick={handleRefresh}
            className="border-blue-200 text-blue-700 hover:bg-blue-50"
            disabled={refreshing}
          >
            <RefreshCw className={`h-4 w-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
            Actualizar
          </Button>
        </div>
      </div>

      {/* Métricas principales */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium opacity-90">Personal Activo</CardTitle>
            <Users className="h-5 w-5 opacity-90" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              {activeStaff.filter(s => s.status === 'activo' || s.status === 'ocupado').length}
            </div>
            <div className="text-xs opacity-90 mt-1">
              de {activeStaff.length} programados
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-gradient-to-br from-green-500 to-green-600 text-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium opacity-90">Ganancias Hoy</CardTitle>
            <DollarSign className="h-5 w-5 opacity-90" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">${(getTotalEarnings() / 100).toLocaleString()}</div>
            <div className="flex items-center space-x-1 text-xs opacity-90 mt-1">
              <TrendingUp className="h-3 w-3" />
              <span>+18% vs ayer</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-gradient-to-br from-orange-500 to-orange-600 text-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium opacity-90">Eficiencia Promedio</CardTitle>
            <Target className="h-5 w-5 opacity-90" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              {Math.round(activeStaff.reduce((sum, s) => sum + s.performance, 0) / activeStaff.length)}%
            </div>
            <div className="text-xs opacity-90 mt-1">
              Meta: 85%
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-gradient-to-br from-purple-500 to-purple-600 text-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium opacity-90">Operaciones</CardTitle>
            <ModuleIcon className="h-5 w-5 opacity-90" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              {module === "tables" ? tableAssignments.filter(t => t.status === 'ocupada').length :
               module === "pos" ? cashierActivity.reduce((sum, c) => sum + c.transactionsToday, 0) :
               kitchenOrders.length}
            </div>
            <div className="text-xs opacity-90 mt-1">
              {module === "tables" ? "mesas ocupadas" :
               module === "pos" ? "transacciones" :
               "órdenes activas"}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Contenido específico por módulo */}
      <Tabs defaultValue="overview" className="space-y-8">
        <TabsList className="grid w-full max-w-lg grid-cols-3 bg-white border shadow-sm">
          <TabsTrigger value="overview" className="data-[state=active]:bg-blue-100 data-[state=active]:text-blue-900">
            Vista General
          </TabsTrigger>
          <TabsTrigger value="staff" className="data-[state=active]:bg-purple-100 data-[state=active]:text-purple-900">
            Personal
          </TabsTrigger>
          <TabsTrigger value="performance" className="data-[state=active]:bg-green-100 data-[state=active]:text-green-900">
            Rendimiento
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-8">
          {module === "tables" && (
            <>
              {/* Control de Mesas */}
              <Card className="border-0 shadow-lg">
                <CardHeader className="border-b border-gray-100">
                  <CardTitle className="text-xl text-blue-900">Asignación de Mesas en Tiempo Real</CardTitle>
                  <CardDescription>
                    Estado actual de ocupación y asignaciones por mesero
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="space-y-6">
                    {getStaffByRole("mesero").map((waiter) => {
                      const assignedTables = tableAssignments.filter(t => t.waiter === waiter.name);
                      const totalRevenue = assignedTables.reduce((sum, t) => sum + t.orderValue, 0);
                      
                      return (
                        <div key={waiter.id} className="p-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-200">
                          <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center space-x-4">
                              <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
                                <Users className="h-6 w-6 text-white" />
                              </div>
                              <div>
                                <h3 className="font-bold text-blue-900">{waiter.name}</h3>
                                <p className="text-sm text-blue-600">{waiter.currentTask}</p>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="text-2xl font-bold text-green-600">${(totalRevenue / 100).toLocaleString()}</p>
                              <p className="text-sm text-gray-600">{assignedTables.length} mesas</p>
                            </div>
                          </div>
                          
                          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
                            {assignedTables.map((table) => (
                              <div 
                                key={table.tableNumber}
                                className={`p-3 rounded-lg border-2 ${
                                  table.status === 'ocupada' ? 'bg-blue-100 border-blue-300' :
                                  table.status === 'pagando' ? 'bg-green-100 border-green-300' :
                                  'bg-gray-100 border-gray-300'
                                }`}
                              >
                                <div className="text-center">
                                  <p className="font-bold text-lg">#{table.tableNumber}</p>
                                  <p className="text-xs text-gray-600">{table.guests} personas</p>
                                  <p className="text-sm font-medium">${(table.orderValue / 100).toLocaleString()}</p>
                                  <Badge className={`text-xs mt-1 ${
                                    table.status === 'ocupada' ? 'bg-blue-100 text-blue-800' :
                                    table.status === 'pagando' ? 'bg-green-100 text-green-800' :
                                    'bg-gray-100 text-gray-800'
                                  }`}>
                                    {table.timeOccupied} min
                                  </Badge>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </>
          )}

          {module === "pos" && (
            <>
              {/* Punto de Venta */}
              <Card className="border-0 shadow-lg">
                <CardHeader className="border-b border-gray-100">
                  <CardTitle className="text-xl text-blue-900">Actividad de Cajas en Tiempo Real</CardTitle>
                  <CardDescription>
                    Rendimiento y operaciones de cada punto de venta
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="space-y-6">
                    {cashierActivity.map((cashier, index) => {
                      const staff = activeStaff.find(s => s.name === cashier.cashier);
                      
                      return (
                        <div key={index} className="p-6 bg-gradient-to-r from-green-50 to-orange-50 rounded-xl border border-green-200">
                          <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center space-x-4">
                              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-orange-500 rounded-xl flex items-center justify-center">
                                <CreditCard className="h-6 w-6 text-white" />
                              </div>
                              <div>
                                <h3 className="font-bold text-green-900">{cashier.cashier}</h3>
                                <p className="text-sm text-green-600">{staff?.currentTask}</p>
                                <Badge className={`text-xs mt-1 ${
                                  staff?.status === 'activo' ? 'bg-green-100 text-green-800' :
                                  staff?.status === 'descanso' ? 'bg-yellow-100 text-yellow-800' :
                                  'bg-blue-100 text-blue-800'
                                }`}>
                                  {staff?.status}
                                </Badge>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="text-2xl font-bold text-green-600">${cashier.totalProcessed.toLocaleString()}</p>
                              <p className="text-sm text-gray-600">{cashier.transactionsToday} transacciones</p>
                            </div>
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                            <div className="bg-white p-4 rounded-lg border">
                              <div className="flex items-center space-x-2">
                                <DollarSign className="h-5 w-5 text-green-600" />
                                <div>
                                  <p className="text-sm text-gray-600">Efectivo</p>
                                  <p className="font-bold text-green-600">${cashier.paymentMethods.efectivo.toLocaleString()}</p>
                                </div>
                              </div>
                            </div>
                            
                            <div className="bg-white p-4 rounded-lg border">
                              <div className="flex items-center space-x-2">
                                <CreditCard className="h-5 w-5 text-blue-600" />
                                <div>
                                  <p className="text-sm text-gray-600">Tarjeta</p>
                                  <p className="font-bold text-blue-600">${cashier.paymentMethods.tarjeta.toLocaleString()}</p>
                                </div>
                              </div>
                            </div>
                            
                            <div className="bg-white p-4 rounded-lg border">
                              <div className="flex items-center space-x-2">
                                <Timer className="h-5 w-5 text-purple-600" />
                                <div>
                                  <p className="text-sm text-gray-600">Tiempo Promedio</p>
                                  <p className="font-bold text-purple-600">{cashier.averageTime}s</p>
                                </div>
                              </div>
                            </div>
                            
                            <div className="bg-white p-4 rounded-lg border">
                              <div className="flex items-center space-x-2">
                                <Receipt className="h-5 w-5 text-orange-600" />
                                <div>
                                  <p className="text-sm text-gray-600">Caja</p>
                                  <p className="font-bold text-orange-600">${cashier.cashBalance.toLocaleString()}</p>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </>
          )}

          {module === "kitchen" && (
            <>
              {/* Control de Cocina */}
              <Card className="border-0 shadow-lg">
                <CardHeader className="border-b border-gray-100">
                  <CardTitle className="text-xl text-blue-900">Órdenes en Cocina - Estado Actual</CardTitle>
                  <CardDescription>
                    Seguimiento de preparación y asignación por chef
                  </CardDescription>
                </CardHeader>
                <CardContent className="pt-6">
                  <div className="space-y-6">
                    {getStaffByRole("cocinero").map((chef) => {
                      const chefOrders = kitchenOrders.filter(order => order.chef === chef.name);
                      const preparingOrders = chefOrders.filter(o => o.status === 'preparando');
                      const readyOrders = chefOrders.filter(o => o.status === 'listo');
                      
                      return (
                        <div key={chef.id} className="p-6 bg-gradient-to-r from-orange-50 to-yellow-50 rounded-xl border border-orange-200">
                          <div className="flex items-center justify-between mb-4">
                            <div className="flex items-center space-x-4">
                              <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-yellow-500 rounded-xl flex items-center justify-center">
                                <ChefHat className="h-6 w-6 text-white" />
                              </div>
                              <div>
                                <h3 className="font-bold text-orange-900">{chef.name}</h3>
                                <p className="text-sm text-orange-600">{chef.currentTask}</p>
                                <Badge className={`text-xs mt-1 ${
                                  chef.status === 'ocupado' ? 'bg-red-100 text-red-800' :
                                  chef.status === 'activo' ? 'bg-green-100 text-green-800' :
                                  'bg-yellow-100 text-yellow-800'
                                }`}>
                                  {chef.status}
                                </Badge>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="text-2xl font-bold text-orange-600">{chef.ordersHandled}</p>
                              <p className="text-sm text-gray-600">órdenes completadas</p>
                            </div>
                          </div>
                          
                          {chefOrders.length > 0 ? (
                            <div className="space-y-3">
                              {chefOrders.map((order) => (
                                <div 
                                  key={order.id}
                                  className={`p-4 rounded-lg border-2 ${
                                    order.status === 'preparando' ? 'bg-blue-100 border-blue-300' :
                                    'bg-green-100 border-green-300'
                                  }`}
                                >
                                  <div className="flex items-center justify-between">
                                    <div>
                                      <div className="flex items-center space-x-3">
                                        <Badge className="bg-white text-blue-900">Mesa #{order.tableNumber}</Badge>
                                        <Badge className={
                                          order.priority === 'urgente' ? 'bg-red-100 text-red-800' :
                                          order.priority === 'alta' ? 'bg-orange-100 text-orange-800' :
                                          'bg-gray-100 text-gray-800'
                                        }>
                                          {order.priority}
                                        </Badge>
                                        <Badge className={
                                          order.status === 'preparando' ? 'bg-blue-100 text-blue-800' :
                                          'bg-green-100 text-green-800'
                                        }>
                                          {order.status}
                                        </Badge>
                                      </div>
                                      <p className="text-sm text-gray-700 mt-2">{order.items.join(", ")}</p>
                                    </div>
                                    <div className="text-right">
                                      <p className="font-bold text-lg">
                                        {order.prepTime}/{order.estimatedTime} min
                                      </p>
                                      {order.prepTime > order.estimatedTime && (
                                        <Badge className="bg-red-100 text-red-800 text-xs">
                                          <AlertTriangle className="h-3 w-3 mr-1" />
                                          Retrasado
                                        </Badge>
                                      )}
                                    </div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <div className="text-center py-4">
                              <CheckCircle className="h-8 w-8 text-green-500 mx-auto mb-2" />
                              <p className="text-green-700">Sin órdenes pendientes</p>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </>
          )}
        </TabsContent>

        <TabsContent value="staff" className="space-y-8">
          {/* Información detallada del personal */}
          <Card className="border-0 shadow-lg">
            <CardHeader className="border-b border-gray-100">
              <CardTitle className="text-xl text-blue-900">Personal Activo - Detalles</CardTitle>
              <CardDescription>
                Información completa de rendimiento y estado actual
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {activeStaff.map((staff) => (
                  <Card key={staff.id} className="border border-gray-200">
                    <CardContent className="p-6">
                      <div className="flex items-center space-x-4 mb-4">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                          staff.role === 'mesero' ? 'bg-gradient-to-br from-blue-500 to-purple-500' :
                          staff.role === 'cocinero' ? 'bg-gradient-to-br from-orange-500 to-yellow-500' :
                          'bg-gradient-to-br from-green-500 to-emerald-500'
                        }`}>
                          {staff.role === 'mesero' ? <Users className="h-6 w-6 text-white" /> :
                           staff.role === 'cocinero' ? <ChefHat className="h-6 w-6 text-white" /> :
                           <CreditCard className="h-6 w-6 text-white" />}
                        </div>
                        <div>
                          <h3 className="font-bold text-blue-900">{staff.name}</h3>
                          <p className="text-sm text-gray-600 capitalize">{staff.role}</p>
                        </div>
                      </div>
                      
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">Estado:</span>
                          <Badge className={
                            staff.status === 'activo' ? 'bg-green-100 text-green-800' :
                            staff.status === 'ocupado' ? 'bg-blue-100 text-blue-800' :
                            'bg-yellow-100 text-yellow-800'
                          }>
                            {staff.status}
                          </Badge>
                        </div>
                        
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">Rendimiento:</span>
                          <span className="font-bold text-blue-900">{staff.performance}%</span>
                        </div>
                        
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">Órdenes:</span>
                          <span className="font-bold text-green-600">{staff.ordersHandled}</span>
                        </div>
                        
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">Turno desde:</span>
                          <span className="font-medium text-gray-700">{staff.shiftStart}</span>
                        </div>
                        
                        {staff.assignedTables && (
                          <div>
                            <span className="text-sm text-gray-600">Mesas asignadas:</span>
                            <div className="flex flex-wrap gap-1 mt-1">
                              {staff.assignedTables.map((table) => (
                                <Badge key={table} variant="outline" className="text-xs">
                                  #{table}
                                </Badge>
                              ))}
                            </div>
                          </div>
                        )}
                        
                        {staff.earnings && (
                          <div className="flex justify-between items-center">
                            <span className="text-sm text-gray-600">Ventas generadas:</span>
                            <span className="font-bold text-green-600">${staff.earnings.toLocaleString()}</span>
                          </div>
                        )}
                      </div>
                      
                      <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                        <p className="text-sm text-gray-700">{staff.currentTask}</p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="performance" className="space-y-8">
          {/* Métricas de rendimiento */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card className="border-0 shadow-lg">
              <CardHeader className="border-b border-gray-100">
                <CardTitle className="text-xl text-blue-900">Rendimiento por Empleado</CardTitle>
                <CardDescription>
                  Comparativo de eficiencia del equipo
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="space-y-4">
                  {activeStaff.map((staff) => (
                    <div key={staff.id} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-medium text-blue-900">{staff.name}</span>
                        <Badge className={
                          staff.performance >= 90 ? 'bg-green-100 text-green-800' :
                          staff.performance >= 80 ? 'bg-yellow-100 text-yellow-800' :
                          'bg-red-100 text-red-800'
                        }>
                          {staff.performance}%
                        </Badge>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="h-2 rounded-full transition-all duration-500"
                          style={{ 
                            width: `${staff.performance}%`,
                            backgroundColor: staff.performance >= 90 ? '#10B981' :
                                           staff.performance >= 80 ? '#F59E0B' : '#EF4444'
                          }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg">
              <CardHeader className="border-b border-gray-100">
                <CardTitle className="text-xl text-blue-900">Ganancias por Área</CardTitle>
                <CardDescription>
                  Contribución económica por departamento
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6">
                <div className="space-y-6">
                  <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <Utensils className="h-8 w-8 text-blue-600" />
                      <div>
                        <p className="font-medium text-blue-900">Servicio de Mesas</p>
                        <p className="text-sm text-blue-600">
                          {tableAssignments.reduce((sum, t) => sum + (t.orderValue / 100), 0).toLocaleString()} total
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-blue-600">
                        ${(tableAssignments.reduce((sum, t) => sum + t.orderValue, 0) / 100).toLocaleString()}
                      </p>
                      <p className="text-sm text-green-600">+12% vs ayer</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <CreditCard className="h-8 w-8 text-green-600" />
                      <div>
                        <p className="font-medium text-green-900">Punto de Venta</p>
                        <p className="text-sm text-green-600">
                          {cashierActivity.reduce((sum, c) => sum + c.transactionsToday, 0)} transacciones
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-green-600">
                        ${cashierActivity.reduce((sum, c) => sum + c.totalProcessed, 0).toLocaleString()}
                      </p>
                      <p className="text-sm text-green-600">+8% vs ayer</p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-orange-50 rounded-lg">
                    <div className="flex items-center space-x-3">
                      <ChefHat className="h-8 w-8 text-orange-600" />
                      <div>
                        <p className="font-medium text-orange-900">Cocina</p>
                        <p className="text-sm text-orange-600">
                          {getStaffByRole("cocinero").reduce((sum, c) => sum + c.ordersHandled, 0)} órdenes completadas
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-orange-600">
                        {Math.round(getStaffByRole("cocinero").reduce((sum, c) => sum + c.performance, 0) / getStaffByRole("cocinero").length)}%
                      </p>
                      <p className="text-sm text-green-600">eficiencia</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}