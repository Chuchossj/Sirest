import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { Textarea } from "../ui/textarea";
import { 
  Users, 
  Plus, 
  Clock, 
  CheckCircle, 
  AlertCircle,
  Utensils,
  Coffee,
  Pizza,
  Salad,
  Search,
  ShoppingCart,
  Minus,
  Edit,
  Eye,
  X,
  Send,
  Bell,
  ChefHat,
  ArrowRight,
  MapPin
} from "lucide-react";

interface TableStatus {
  id: number;
  number: string;
  status: "libre" | "ocupada" | "reservada" | "pagando";
  guests: number;
  waiter: string;
  time?: string;
  orderTotal?: number;
  order?: OrderItem[];
}

interface MenuItem {
  id: number;
  name: string;
  category: string;
  price: number;
  description: string;
  available: boolean;
  preparationTime: number;
}

interface OrderItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  notes?: string;
  status: "pendiente" | "preparando" | "listo" | "servido";
}

interface ReadyOrder {
  id: string;
  tableNumber: string;
  waiter: string;
  items: OrderItem[];
  total: number;
  readyTime: string;
  estimatedWaitTime: number; // minutos desde que está listo
}

const tables: TableStatus[] = [
  { id: 1, number: "01", status: "libre", guests: 0, waiter: "" },
  { 
    id: 2, 
    number: "02", 
    status: "ocupada", 
    guests: 4, 
    waiter: "Ana M.", 
    time: "12:30", 
    orderTotal: 85.50,
    order: [
      { id: 1, name: "Hamburguesa Premium", price: 18.99, quantity: 2, status: "preparando" },
      { id: 2, name: "Pizza Margherita", price: 22.50, quantity: 1, status: "listo" }
    ]
  },
  { id: 3, number: "03", status: "reservada", guests: 2, waiter: "", time: "13:00" },
  { 
    id: 4, 
    number: "04", 
    status: "ocupada", 
    guests: 6, 
    waiter: "Ana M.", 
    time: "12:15", 
    orderTotal: 125.80,
    order: [
      { id: 3, name: "Pasta Carbonara", price: 16.80, quantity: 3, status: "servido" },
      { id: 4, name: "Ensalada César", price: 12.99, quantity: 2, status: "servido" }
    ]
  },
  { id: 5, number: "05", status: "libre", guests: 0, waiter: "" },
  { 
    id: 6, 
    number: "06", 
    status: "pagando", 
    guests: 3, 
    waiter: "Ana M.", 
    time: "11:45", 
    orderTotal: 67.20,
    order: [
      { id: 5, name: "Salmón a la Plancha", price: 28.50, quantity: 1, status: "servido" },
      { id: 6, name: "Vino Blanco", price: 15.99, quantity: 2, status: "servido" }
    ]
  },
  { id: 7, number: "07", status: "libre", guests: 0, waiter: "" },
  { 
    id: 8, 
    number: "08", 
    status: "ocupada", 
    guests: 2, 
    waiter: "Ana M.", 
    time: "12:45", 
    orderTotal: 42.30,
    order: [
      { id: 7, name: "Pollo Teriyaki", price: 19.99, quantity: 1, status: "pendiente" },
      { id: 8, name: "Arroz Frito", price: 8.50, quantity: 2, status: "pendiente" }
    ]
  }
];

// Pedidos listos para recoger de cocina
const readyOrders: ReadyOrder[] = [
  {
    id: "ORD-001",
    tableNumber: "12",
    waiter: "Ana M.",
    items: [
      { id: 1, name: "Lasaña Boloñesa", price: 24.99, quantity: 1, status: "listo" },
      { id: 2, name: "Ensalada Mixta", price: 12.50, quantity: 2, status: "listo" }
    ],
    total: 49.99,
    readyTime: "14:25",
    estimatedWaitTime: 3
  },
  {
    id: "ORD-002",
    tableNumber: "08",
    waiter: "Ana M.",
    items: [
      { id: 3, name: "Paella Valenciana", price: 32.00, quantity: 1, status: "listo" },
      { id: 4, name: "Sangría", price: 8.50, quantity: 2, status: "listo" }
    ],
    total: 49.00,
    readyTime: "14:28",
    estimatedWaitTime: 5
  },
  {
    id: "ORD-003",
    tableNumber: "15",
    waiter: "Ana M.",
    items: [
      { id: 5, name: "Risotto de Mariscos", price: 26.00, quantity: 1, status: "listo" }
    ],
    total: 26.00,
    readyTime: "14:30",
    estimatedWaitTime: 2
  }
];

const menuItems: MenuItem[] = [
  { id: 1, name: "Hamburguesa Premium", category: "principales", price: 18.99, description: "Carne Angus, queso brie, cebolla caramelizada", available: true, preparationTime: 15 },
  { id: 2, name: "Pizza Margherita", category: "principales", price: 22.50, description: "Tomate, mozzarella, albahaca fresca", available: true, preparationTime: 20 },
  { id: 3, name: "Ensalada César", category: "ensaladas", price: 12.99, description: "Lechuga romana, aderezo césar, crutones", available: true, preparationTime: 8 },
  { id: 4, name: "Pasta Carbonara", category: "principales", price: 16.80, description: "Pasta con panceta, huevo, queso", available: true, preparationTime: 18 },
  { id: 5, name: "Café Americano", category: "bebidas", price: 3.50, description: "Café negro tradicional", available: true, preparationTime: 3 },
  { id: 6, name: "Limonada Natural", category: "bebidas", price: 4.25, description: "Limón fresco, agua, azúcar", available: true, preparationTime: 5 },
  { id: 7, name: "Cheesecake", category: "postres", price: 8.99, description: "Tarta de queso con frutos rojos", available: true, preparationTime: 5 },
  { id: 8, name: "Salmón a la Plancha", category: "principales", price: 28.50, description: "Salmón fresco con verduras", available: false, preparationTime: 25 }
];

const statusColors = {
  libre: "bg-green-100 text-green-800 border-green-200",
  ocupada: "bg-blue-100 text-blue-800 border-blue-200", 
  reservada: "bg-yellow-100 text-yellow-800 border-yellow-200",
  pagando: "bg-purple-100 text-purple-800 border-purple-200"
};

const statusIcons = {
  libre: CheckCircle,
  ocupada: Users,
  reservada: Clock,
  pagando: AlertCircle
};

const orderStatusColors = {
  pendiente: "bg-yellow-100 text-yellow-800",
  preparando: "bg-blue-100 text-blue-800",
  listo: "bg-green-100 text-green-800",
  servido: "bg-gray-100 text-gray-800"
};

interface WaiterModuleProps {
  activeTab?: string;
}

export function WaiterModule({ activeTab }: WaiterModuleProps) {
  const [selectedTable, setSelectedTable] = useState<TableStatus | null>(null);
  const [currentOrder, setCurrentOrder] = useState<OrderItem[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("todos");
  const [isNewOrderOpen, setIsNewOrderOpen] = useState(false);
  const [readyOrdersList, setReadyOrdersList] = useState<ReadyOrder[]>(readyOrders);
  
  // Mapear activeTab a las pestañas internas
  const getDefaultTab = () => {
    switch (activeTab) {
      case "tables":
        return "mesas";
      case "new-order":
        return "menu";
      case "active-orders":
        return "ready"; // Mostrar pedidos listos para active-orders
      default:
        return "mesas";
    }
  };
  
  const [activeInternalTab, setActiveInternalTab] = useState(getDefaultTab());

  const myTables = tables.filter(table => table.waiter === "Ana M.");
  const filteredMenuItems = menuItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "todos" || item.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const addToOrder = (item: MenuItem) => {
    const existing = currentOrder.find(orderItem => orderItem.id === item.id);
    if (existing) {
      setCurrentOrder(currentOrder.map(orderItem => 
        orderItem.id === item.id 
          ? { ...orderItem, quantity: orderItem.quantity + 1 }
          : orderItem
      ));
    } else {
      setCurrentOrder([...currentOrder, { 
        id: item.id, 
        name: item.name, 
        price: item.price, 
        quantity: 1,
        status: "pendiente"
      }]);
    }
  };

  const removeFromOrder = (itemId: number) => {
    setCurrentOrder(currentOrder.filter(item => item.id !== itemId));
  };

  const updateQuantity = (itemId: number, newQuantity: number) => {
    if (newQuantity === 0) {
      removeFromOrder(itemId);
    } else {
      setCurrentOrder(currentOrder.map(item => 
        item.id === itemId ? { ...item, quantity: newQuantity } : item
      ));
    }
  };

  const getOrderTotal = () => {
    return currentOrder.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const sendOrderToKitchen = () => {
    if (selectedTable && currentOrder.length > 0) {
      // Aquí se enviaría el pedido a cocina
      console.log("Enviando pedido a cocina:", { table: selectedTable.number, order: currentOrder });
      setCurrentOrder([]);
      setIsNewOrderOpen(false);
      setSelectedTable(null);
    }
  };

  const markOrderAsServed = (orderId: string) => {
    setReadyOrdersList(readyOrdersList.filter(order => order.id !== orderId));
    console.log("Pedido marcado como servido:", orderId);
  };

  const getMyReadyOrders = () => {
    return readyOrdersList.filter(order => order.waiter === "Ana M.");
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-900 to-purple-900 bg-clip-text text-transparent">
            Panel de Mesero
          </h1>
          <p className="text-gray-600 mt-2 text-lg">
            Gestión de mesas y pedidos - Ana Martínez
          </p>
        </div>
        <div className="flex items-center space-x-3 mt-4 lg:mt-0">
          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200 px-3 py-1">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
            En Servicio
          </Badge>
          <Badge className="bg-blue-100 text-blue-800 border-blue-300">
            Mesas asignadas: {myTables.length}
          </Badge>
          {getMyReadyOrders().length > 0 && (
            <Badge className="bg-orange-100 text-orange-800 border-orange-300 animate-pulse">
              <Bell className="h-3 w-3 mr-1" />
              {getMyReadyOrders().length} pedido{getMyReadyOrders().length > 1 ? 's' : ''} listo{getMyReadyOrders().length > 1 ? 's' : ''}
            </Badge>
          )}
        </div>
      </div>

      <Tabs value={activeInternalTab} onValueChange={setActiveInternalTab} className="space-y-8">
        <TabsList className="grid w-full max-w-2xl grid-cols-3 bg-white border shadow-sm">
          <TabsTrigger value="mesas" className="data-[state=active]:bg-blue-100 data-[state=active]:text-blue-900">
            Mis Mesas
          </TabsTrigger>
          <TabsTrigger value="menu" className="data-[state=active]:bg-purple-100 data-[state=active]:text-purple-900">
            Nuevo Pedido
          </TabsTrigger>
          <TabsTrigger value="ready" className="data-[state=active]:bg-orange-100 data-[state=active]:text-orange-900 relative">
            Pedidos Listos
            {getMyReadyOrders().length > 0 && (
              <Badge className="absolute -top-2 -right-2 bg-orange-500 text-white text-xs px-1.5 py-0.5 min-w-[20px] h-5 flex items-center justify-center rounded-full">
                {getMyReadyOrders().length}
              </Badge>
            )}
          </TabsTrigger>
        </TabsList>

        <TabsContent value="mesas" className="space-y-8">
          {/* Resumen de mesas */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="border-0 shadow-lg bg-gradient-to-br from-green-500 to-green-600 text-white">
              <CardContent className="p-6 text-center">
                <CheckCircle className="h-10 w-10 mx-auto mb-3 opacity-90" />
                <div className="text-3xl font-bold">{tables.filter(t => t.status === 'libre').length}</div>
                <p className="text-sm opacity-90">Mesas Libres</p>
              </CardContent>
            </Card>
            
            <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-500 to-blue-600 text-white">
              <CardContent className="p-6 text-center">
                <Users className="h-10 w-10 mx-auto mb-3 opacity-90" />
                <div className="text-3xl font-bold">{myTables.filter(t => t.status === 'ocupada').length}</div>
                <p className="text-sm opacity-90">Mis Mesas Activas</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg bg-gradient-to-br from-yellow-500 to-yellow-600 text-white">
              <CardContent className="p-6 text-center">
                <Clock className="h-10 w-10 mx-auto mb-3 opacity-90" />
                <div className="text-3xl font-bold">{tables.filter(t => t.status === 'reservada').length}</div>
                <p className="text-sm opacity-90">Reservadas</p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg bg-gradient-to-br from-purple-500 to-purple-600 text-white">
              <CardContent className="p-6 text-center">
                <AlertCircle className="h-10 w-10 mx-auto mb-3 opacity-90" />
                <div className="text-3xl font-bold">${myTables.reduce((sum, t) => sum + (t.orderTotal || 0), 0).toFixed(0)}</div>
                <p className="text-sm opacity-90">Total en Proceso</p>
              </CardContent>
            </Card>
          </div>

          {/* Vista general de mesas */}
          <Card className="border-0 shadow-lg">
            <CardHeader className="border-b border-gray-100">
              <CardTitle className="text-xl text-blue-900">Estado General de Mesas</CardTitle>
              <CardDescription>Vista completa del restaurante</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
                {tables.map((table) => {
                  const Icon = statusIcons[table.status];
                  const isMyTable = table.waiter === "Ana M.";
                  
                  return (
                    <Card 
                      key={table.id} 
                      className={`cursor-pointer transition-all hover:shadow-lg border-2 ${
                        isMyTable ? "border-blue-300 bg-blue-50" : "border-gray-200"
                      } ${selectedTable?.id === table.id ? "ring-2 ring-blue-500" : ""}`}
                      onClick={() => setSelectedTable(table)}
                    >
                      <CardContent className="p-4 text-center space-y-2">
                        <div className="flex justify-between items-start mb-2">
                          <span className="font-bold text-lg">#{table.number}</span>
                          <Icon className="h-4 w-4" />
                        </div>
                        <Badge className={`text-xs ${statusColors[table.status]}`}>
                          {table.status}
                        </Badge>
                        {table.guests > 0 && (
                          <p className="text-xs text-gray-600">{table.guests} personas</p>
                        )}
                        {table.time && (
                          <p className="text-xs text-gray-500">{table.time}</p>
                        )}
                        {table.orderTotal && (
                          <p className="text-xs font-medium text-blue-600">${table.orderTotal.toFixed(2)}</p>
                        )}
                        {isMyTable && (
                          <Badge variant="outline" className="text-xs bg-blue-100 text-blue-800 border-blue-300">
                            Mi mesa
                          </Badge>
                        )}
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Mis mesas activas */}
          <Card className="border-0 shadow-lg">
            <CardHeader className="border-b border-gray-100">
              <CardTitle className="text-xl text-blue-900">Mis Mesas Activas</CardTitle>
              <CardDescription>Mesas bajo tu responsabilidad</CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <div className="space-y-4">
                {myTables.filter(table => table.status !== 'libre').map((table) => (
                  <div key={table.id} className="flex items-center justify-between p-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl border border-blue-200">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
                        <span className="text-white font-bold">#{table.number}</span>
                      </div>
                      <div>
                        <p className="font-medium text-blue-900">Mesa {table.number}</p>
                        <p className="text-sm text-gray-600">
                          {table.guests} personas • Desde {table.time}
                        </p>
                        {table.order && (
                          <p className="text-xs text-gray-500 mt-1">
                            {table.order.length} productos en el pedido
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-right">
                        <p className="font-bold text-xl text-blue-900">${table.orderTotal?.toFixed(2)}</p>
                        <Badge className={`text-xs ${statusColors[table.status]}`}>
                          {table.status}
                        </Badge>
                      </div>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline" className="border-blue-300 text-blue-700 hover:bg-blue-100">
                          <Eye className="h-4 w-4 mr-2" />
                          Ver Pedido
                        </Button>
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                              <Plus className="h-4 w-4 mr-2" />
                              Agregar
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-md">
                            <DialogHeader>
                              <DialogTitle>Agregar al Pedido - Mesa {table.number}</DialogTitle>
                              <DialogDescription>
                                Selecciona productos para agregar al pedido actual
                              </DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4 max-h-96 overflow-y-auto">
                              {menuItems.filter(item => item.available).slice(0, 5).map((item) => (
                                <div key={item.id} className="flex items-center justify-between p-3 border rounded-lg">
                                  <div className="flex-1">
                                    <p className="font-medium">{item.name}</p>
                                    <p className="text-sm text-gray-600">${item.price.toFixed(2)}</p>
                                  </div>
                                  <Button size="sm" onClick={() => addToOrder(item)}>
                                    <Plus className="h-3 w-3" />
                                  </Button>
                                </div>
                              ))}
                            </div>
                          </DialogContent>
                        </Dialog>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="menu" className="space-y-8">
          {/* Búsqueda y filtros */}
          <Card className="border-0 shadow-lg">
            <CardContent className="p-6">
              <div className="flex flex-col lg:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Buscar platos en el menú..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10 border-gray-300 focus:border-blue-500 focus:ring-blue-500"
                    />
                  </div>
                </div>
                <div className="flex space-x-2">
                  <Button 
                    variant={selectedCategory === "todos" ? "default" : "outline"}
                    onClick={() => setSelectedCategory("todos")}
                    size="sm"
                    className={selectedCategory === "todos" ? "bg-blue-600 hover:bg-blue-700" : "border-gray-300"}
                  >
                    Todos
                  </Button>
                  <Button 
                    variant={selectedCategory === "principales" ? "default" : "outline"}
                    onClick={() => setSelectedCategory("principales")}
                    size="sm"
                    className={selectedCategory === "principales" ? "bg-purple-600 hover:bg-purple-700" : "border-gray-300"}
                  >
                    <Utensils className="h-4 w-4 mr-2" />
                    Principales
                  </Button>
                  <Button 
                    variant={selectedCategory === "bebidas" ? "default" : "outline"}
                    onClick={() => setSelectedCategory("bebidas")}
                    size="sm"
                    className={selectedCategory === "bebidas" ? "bg-orange-600 hover:bg-orange-700" : "border-gray-300"}
                  >
                    <Coffee className="h-4 w-4 mr-2" />
                    Bebidas
                  </Button>
                  <Button 
                    variant={selectedCategory === "postres" ? "default" : "outline"}
                    onClick={() => setSelectedCategory("postres")}
                    size="sm"
                    className={selectedCategory === "postres" ? "bg-yellow-600 hover:bg-yellow-700" : "border-gray-300"}
                  >
                    <Pizza className="h-4 w-4 mr-2" />
                    Postres
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Menú de productos */}
            <div className="lg:col-span-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredMenuItems.map((item) => (
                  <Card key={item.id} className={`border-0 shadow-lg transition-all hover:shadow-xl ${!item.available ? 'opacity-50' : ''}`}>
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start mb-3">
                        <h3 className="font-semibold text-blue-900 text-lg">{item.name}</h3>
                        <span className="font-bold text-xl text-orange-600">${item.price.toFixed(2)}</span>
                      </div>
                      <p className="text-sm text-gray-600 mb-4">{item.description}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex flex-col space-y-1">
                          <Badge variant={item.available ? "default" : "destructive"} className="w-fit">
                            {item.available ? "Disponible" : "Agotado"}
                          </Badge>
                          <span className="text-xs text-gray-500">{item.preparationTime} min</span>
                        </div>
                        <Button 
                          size="sm" 
                          onClick={() => addToOrder(item)}
                          disabled={!item.available}
                          className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white"
                        >
                          <Plus className="h-4 w-4 mr-2" />
                          Agregar
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Carrito de pedido */}
            <Card className="h-fit sticky top-6 border-0 shadow-lg">
              <CardHeader className="border-b border-gray-100">
                <CardTitle className="flex items-center space-x-2 text-xl text-blue-900">
                  <ShoppingCart className="h-5 w-5" />
                  <span>Nuevo Pedido</span>
                </CardTitle>
                <CardDescription>
                  {selectedTable ? `Mesa ${selectedTable.number}` : "Selecciona una mesa"}
                </CardDescription>
              </CardHeader>
              <CardContent className="pt-6 space-y-6">
                {!selectedTable && (
                  <div className="text-center py-4">
                    <Users className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                    <p className="text-gray-500 text-sm">
                      Selecciona una mesa desde la pestaña "Mis Mesas" para comenzar un pedido
                    </p>
                  </div>
                )}
                
                {currentOrder.length === 0 && selectedTable ? (
                  <div className="text-center py-8">
                    <ShoppingCart className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                    <p className="text-center text-gray-500">
                      No hay productos en el pedido
                    </p>
                  </div>
                ) : (
                  <>
                    <div className="space-y-3 max-h-64 overflow-y-auto">
                      {currentOrder.map((item) => (
                        <div key={item.id} className="flex items-center justify-between p-3 bg-blue-50 rounded-lg border border-blue-200">
                          <div className="flex-1">
                            <p className="font-medium text-blue-900">{item.name}</p>
                            <p className="text-sm text-gray-600">${item.price.toFixed(2)} c/u</p>
                          </div>
                          <div className="flex items-center space-x-2">
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                              className="w-8 h-8 p-0"
                            >
                              <Minus className="h-3 w-3" />
                            </Button>
                            <span className="w-8 text-center font-medium">{item.quantity}</span>
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                              className="w-8 h-8 p-0"
                            >
                              <Plus className="h-3 w-3" />
                            </Button>
                            <Button 
                              size="sm" 
                              variant="outline"
                              onClick={() => removeFromOrder(item.id)}
                              className="w-8 h-8 p-0 border-red-300 text-red-600 hover:bg-red-50"
                            >
                              <X className="h-3 w-3" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                    
                    {currentOrder.length > 0 && (
                      <>
                        <div className="border-t pt-4">
                          <div className="flex justify-between items-center mb-4">
                            <span className="font-bold text-blue-900">Total:</span>
                            <span className="font-bold text-2xl text-orange-600">${getOrderTotal().toFixed(2)}</span>
                          </div>
                          
                          <div className="space-y-3">
                            <Dialog>
                              <DialogTrigger asChild>
                                <Button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white" disabled={!selectedTable}>
                                  <Send className="h-4 w-4 mr-2" />
                                  Enviar a Cocina
                                </Button>
                              </DialogTrigger>
                              <DialogContent>
                                <DialogHeader>
                                  <DialogTitle>Confirmar Pedido</DialogTitle>
                                  <DialogDescription>
                                    ¿Enviar este pedido a cocina para la Mesa {selectedTable?.number}?
                                  </DialogDescription>
                                </DialogHeader>
                                <div className="space-y-4">
                                  <div className="space-y-2">
                                    <label className="text-sm font-medium">Notas especiales (opcional):</label>
                                    <Textarea placeholder="Ej: Sin cebolla, término medio, etc." />
                                  </div>
                                  <div className="flex justify-end space-x-2">
                                    <Button variant="outline">Cancelar</Button>
                                    <Button onClick={sendOrderToKitchen} className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white">
                                      Confirmar Pedido
                                    </Button>
                                  </div>
                                </div>
                              </DialogContent>
                            </Dialog>
                          </div>
                        </div>
                      </>
                    )}
                  </>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Nueva pestaña: Pedidos Listos */}
        <TabsContent value="ready" className="space-y-8">
          {/* Alertas importantes */}
          {getMyReadyOrders().length > 0 && (
            <Card className="border-0 shadow-lg bg-gradient-to-r from-orange-50 to-red-50 border-orange-200">
              <CardContent className="p-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-500 rounded-full flex items-center justify-center">
                    <Bell className="h-6 w-6 text-white animate-pulse" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-orange-900">¡Atención! Pedidos listos para servir</h3>
                    <p className="text-orange-700 text-sm">
                      Tienes {getMyReadyOrders().length} pedido{getMyReadyOrders().length > 1 ? 's' : ''} esperando ser recogido{getMyReadyOrders().length > 1 ? 's' : ''} de cocina.
                    </p>
                  </div>
                  <Badge className="bg-orange-100 text-orange-800 border-orange-300 px-3 py-1">
                    {getMyReadyOrders().length} pendiente{getMyReadyOrders().length > 1 ? 's' : ''}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Lista de pedidos listos */}
          {getMyReadyOrders().length === 0 ? (
            <Card className="border-0 shadow-lg">
              <CardContent className="p-12 text-center">
                <ChefHat className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-700 mb-2">No hay pedidos listos</h3>
                <p className="text-gray-500">
                  Cuando cocina termine de preparar tus pedidos, aparecerán aquí para que los recojas.
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-6">
              {getMyReadyOrders().map((order) => (
                <Card key={order.id} className="border-0 shadow-lg bg-gradient-to-r from-green-50 to-orange-50 border-green-200">
                  <CardHeader className="border-b border-green-100">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-orange-500 rounded-xl flex items-center justify-center">
                          <MapPin className="h-8 w-8 text-white" />
                        </div>
                        <div>
                          <CardTitle className="text-xl text-green-900">
                            Mesa {order.tableNumber} - Pedido {order.id}
                          </CardTitle>
                          <CardDescription className="text-green-700">
                            Listo desde las {order.readyTime} • Esperando {order.estimatedWaitTime} minutos
                          </CardDescription>
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-green-900">${order.total.toFixed(2)}</div>
                        <Badge className={`text-sm ${
                          order.estimatedWaitTime <= 3 ? "bg-green-100 text-green-800" :
                          order.estimatedWaitTime <= 6 ? "bg-yellow-100 text-yellow-800" :
                          "bg-red-100 text-red-800"
                        }`}>
                          {order.estimatedWaitTime <= 3 ? "Recién listo" :
                           order.estimatedWaitTime <= 6 ? "Recoger pronto" :
                           "¡Recoger YA!"}
                        </Badge>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="pt-6">
                    {/* Productos del pedido */}
                    <div className="space-y-3 mb-6">
                      <h4 className="font-semibold text-green-900">Productos en el pedido:</h4>
                      {order.items.map((item, index) => (
                        <div key={index} className="flex items-center justify-between p-3 bg-white rounded-lg border border-green-200">
                          <div className="flex items-center space-x-3">
                            <Badge className="bg-green-100 text-green-800">
                              <CheckCircle className="h-3 w-3 mr-1" />
                              Listo
                            </Badge>
                            <span className="font-medium text-green-900">
                              {item.quantity}x {item.name}
                            </span>
                          </div>
                          <span className="font-semibold text-green-800">${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                      ))}
                    </div>

                    {/* Información adicional */}
                    <div className="bg-white p-4 rounded-lg border border-green-200 mb-6">
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                        <div className="flex items-center space-x-2">
                          <Clock className="h-4 w-4 text-orange-600" />
                          <span className="text-gray-600">Listo hace: <strong>{order.estimatedWaitTime} min</strong></span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <MapPin className="h-4 w-4 text-blue-600" />
                          <span className="text-gray-600">Destino: <strong>Mesa {order.tableNumber}</strong></span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Users className="h-4 w-4 text-purple-600" />
                          <span className="text-gray-600">Productos: <strong>{order.items.length}</strong></span>
                        </div>
                      </div>
                    </div>

                    {/* Acciones */}
                    <div className="flex space-x-3">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button className="flex-1 bg-gradient-to-r from-green-600 to-orange-600 hover:from-green-700 hover:to-orange-700 text-white" size="lg">
                            <ArrowRight className="h-5 w-5 mr-2" />
                            Marcar como Servido
                          </Button>
                        </DialogTrigger>
                        <DialogContent>
                          <DialogHeader>
                            <DialogTitle>Confirmar Entrega</DialogTitle>
                            <DialogDescription>
                              ¿Confirmas que has entregado este pedido en la Mesa {order.tableNumber}?
                            </DialogDescription>
                          </DialogHeader>
                          <div className="space-y-4">
                            <div className="p-4 bg-gray-50 rounded-lg">
                              <h4 className="font-medium mb-2">Resumen del pedido:</h4>
                              <div className="space-y-1 text-sm">
                                {order.items.map((item, index) => (
                                  <div key={index} className="flex justify-between">
                                    <span>{item.quantity}x {item.name}</span>
                                    <span>${(item.price * item.quantity).toFixed(2)}</span>
                                  </div>
                                ))}
                                <div className="border-t pt-2 mt-2 font-semibold">
                                  <div className="flex justify-between">
                                    <span>Total:</span>
                                    <span>${order.total.toFixed(2)}</span>
                                  </div>
                                </div>
                              </div>
                            </div>
                            <div className="flex justify-end space-x-2">
                              <Button variant="outline">Cancelar</Button>
                              <Button 
                                onClick={() => markOrderAsServed(order.id)}
                                className="bg-gradient-to-r from-green-600 to-orange-600 hover:from-green-700 hover:to-orange-700 text-white"
                              >
                                <CheckCircle className="h-4 w-4 mr-2" />
                                Confirmar Entrega
                              </Button>
                            </div>
                          </div>
                        </DialogContent>
                      </Dialog>

                      <Button variant="outline" className="border-blue-300 text-blue-700 hover:bg-blue-50">
                        <Eye className="h-4 w-4 mr-2" />
                        Ver Detalles
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}