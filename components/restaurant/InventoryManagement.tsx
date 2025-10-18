import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "../ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { 
  Package, 
  AlertTriangle, 
  TrendingDown,
  TrendingUp,
  Plus,
  Edit,
  Trash2,
  Search,
  Filter,
  Download,
  Upload,
  Clock,
  DollarSign,
  BarChart3
} from "lucide-react";

interface InventoryItem {
  id: number;
  name: string;
  category: string;
  currentStock: number;
  minStock: number;
  maxStock: number;
  unit: string;
  costPerUnit: number;
  supplier: string;
  lastRestocked: string;
  expiryDate?: string;
  location: string;
  status: "normal" | "low" | "critical" | "overstock";
}

interface Movement {
  id: number;
  itemName: string;
  type: "entrada" | "salida" | "ajuste";
  quantity: number;
  reason: string;
  date: string;
  user: string;
  cost?: number;
}

const inventoryItems: InventoryItem[] = [
  {
    id: 1,
    name: "Carne de Res Premium",
    category: "Carnes",
    currentStock: 25,
    minStock: 20,
    maxStock: 100,
    unit: "kg",
    costPerUnit: 15.50,
    supplier: "Carnes del Norte",
    lastRestocked: "2024-11-15",
    expiryDate: "2024-11-20",
    location: "Refrigerador 1",
    status: "normal"
  },
  {
    id: 2,
    name: "Tomates Cherry",
    category: "Verduras",
    currentStock: 8,
    minStock: 15,
    maxStock: 50,
    unit: "kg",
    costPerUnit: 3.20,
    supplier: "Frutas y Verduras La Plaza",
    lastRestocked: "2024-11-14",
    expiryDate: "2024-11-18",
    location: "Refrigerador 2",
    status: "low"
  },
  {
    id: 3,
    name: "Queso Mozzarella",
    category: "Lácteos",
    currentStock: 5,
    minStock: 10,
    maxStock: 30,
    unit: "kg",
    costPerUnit: 8.75,
    supplier: "Lácteos San José",
    lastRestocked: "2024-11-13",
    expiryDate: "2024-11-25",
    location: "Refrigerador 3",
    status: "critical"
  },
  {
    id: 4,
    name: "Aceite de Oliva",
    category: "Aceites",
    currentStock: 45,
    minStock: 10,
    maxStock: 25,
    unit: "L",
    costPerUnit: 12.00,
    supplier: "Importadora Mediterránea",
    lastRestocked: "2024-11-10",
    location: "Despensa A",
    status: "overstock"
  },
  {
    id: 5,
    name: "Harina de Trigo",
    category: "Granos",
    currentStock: 35,
    minStock: 20,
    maxStock: 80,
    unit: "kg",
    costPerUnit: 2.50,
    supplier: "Molinos del Valle",
    lastRestocked: "2024-11-12",
    location: "Despensa B",
    status: "normal"
  },
  {
    id: 6,
    name: "Salmón Fresco",
    category: "Pescados",
    currentStock: 3,
    minStock: 8,
    maxStock: 20,
    unit: "kg",
    costPerUnit: 22.00,
    supplier: "Pescados del Mar",
    lastRestocked: "2024-11-16",
    expiryDate: "2024-11-18",
    location: "Refrigerador 1",
    status: "critical"
  }
];

const recentMovements: Movement[] = [
  {
    id: 1,
    itemName: "Carne de Res Premium",
    type: "entrada",
    quantity: 20,
    reason: "Restock semanal",
    date: "2024-11-15 09:30",
    user: "Ana Martínez",
    cost: 310.00
  },
  {
    id: 2,
    itemName: "Tomates Cherry",
    type: "salida",
    quantity: 5,
    reason: "Preparación de ensaladas",
    date: "2024-11-15 14:20",
    user: "Carlos Rodríguez"
  },
  {
    id: 3,
    itemName: "Queso Mozzarella",
    type: "salida",
    quantity: 2,
    reason: "Pizzas del almuerzo",
    date: "2024-11-15 12:15",
    user: "María López"
  },
  {
    id: 4,
    itemName: "Aceite de Oliva",
    type: "ajuste",
    quantity: -3,
    reason: "Corrección de inventario",
    date: "2024-11-14 16:45",
    user: "Luis Pérez"
  }
];

const statusColors = {
  normal: "bg-green-100 text-green-800 border-green-200",
  low: "bg-yellow-100 text-yellow-800 border-yellow-200",
  critical: "bg-red-100 text-red-800 border-red-200",
  overstock: "bg-blue-100 text-blue-800 border-blue-200"
};

const statusLabels = {
  normal: "Normal",
  low: "Stock Bajo",
  critical: "Crítico",
  overstock: "Sobrestock"
};

const movementTypeColors = {
  entrada: "bg-green-100 text-green-800",
  salida: "bg-red-100 text-red-800",
  ajuste: "bg-blue-100 text-blue-800"
};

export function InventoryManagement() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("todas");
  const [selectedStatus, setSelectedStatus] = useState("todos");
  const [isAddItemOpen, setIsAddItemOpen] = useState(false);
  const [isMovementOpen, setIsMovementOpen] = useState(false);

  const filteredItems = inventoryItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.supplier.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "todas" || item.category === selectedCategory;
    const matchesStatus = selectedStatus === "todos" || item.status === selectedStatus;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const categories = [...new Set(inventoryItems.map(item => item.category))];
  
  const getCriticalItems = () => inventoryItems.filter(item => item.status === "critical").length;
  const getLowStockItems = () => inventoryItems.filter(item => item.status === "low").length;
  const getTotalValue = () => inventoryItems.reduce((sum, item) => sum + (item.currentStock * item.costPerUnit), 0);
  const getExpiringItems = () => {
    const today = new Date();
    const threeDaysFromNow = new Date(today.getTime() + (3 * 24 * 60 * 60 * 1000));
    return inventoryItems.filter(item => 
      item.expiryDate && new Date(item.expiryDate) <= threeDaysFromNow
    ).length;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-3xl font-bold">Gestión de Inventario</h1>
          <p className="text-gray-600 mt-1">
            Control de stock y movimientos de productos
          </p>
        </div>
        <div className="flex items-center space-x-2 mt-4 lg:mt-0">
          <Dialog open={isAddItemOpen} onOpenChange={setIsAddItemOpen}>
            <DialogTrigger asChild>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Nuevo Producto
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Agregar Nuevo Producto</DialogTitle>
                <DialogDescription>
                  Registra un nuevo producto en el inventario
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nombre del Producto</Label>
                    <Input id="name" placeholder="Ej: Pollo a la plancha" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="category">Categoría</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Seleccionar" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="carnes">Carnes</SelectItem>
                        <SelectItem value="verduras">Verduras</SelectItem>
                        <SelectItem value="lacteos">Lácteos</SelectItem>
                        <SelectItem value="granos">Granos</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="stock">Stock Inicial</Label>
                    <Input id="stock" type="number" placeholder="0" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="min">Stock Mín.</Label>
                    <Input id="min" type="number" placeholder="0" />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="max">Stock Máx.</Label>
                    <Input id="max" type="number" placeholder="0" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="unit">Unidad</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Seleccionar" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="kg">Kilogramos (kg)</SelectItem>
                        <SelectItem value="g">Gramos (g)</SelectItem>
                        <SelectItem value="l">Litros (L)</SelectItem>
                        <SelectItem value="ml">Mililitros (ml)</SelectItem>
                        <SelectItem value="unidades">Unidades</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="cost">Costo por Unidad</Label>
                    <Input id="cost" type="number" placeholder="0.00" />
                  </div>
                </div>
                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => setIsAddItemOpen(false)}>
                    Cancelar
                  </Button>
                  <Button onClick={() => setIsAddItemOpen(false)}>
                    Agregar Producto
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
          
          <Dialog open={isMovementOpen} onOpenChange={setIsMovementOpen}>
            <DialogTrigger asChild>
              <Button variant="outline">
                <Upload className="h-4 w-4 mr-2" />
                Registrar Movimiento
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Registrar Movimiento</DialogTitle>
                <DialogDescription>
                  Registra entrada, salida o ajuste de inventario
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="product">Producto</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Seleccionar producto" />
                    </SelectTrigger>
                    <SelectContent>
                      {inventoryItems.map(item => (
                        <SelectItem key={item.id} value={item.id.toString()}>
                          {item.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="type">Tipo de Movimiento</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Seleccionar" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="entrada">Entrada</SelectItem>
                        <SelectItem value="salida">Salida</SelectItem>
                        <SelectItem value="ajuste">Ajuste</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="quantity">Cantidad</Label>
                    <Input id="quantity" type="number" placeholder="0" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="reason">Motivo</Label>
                  <Input id="reason" placeholder="Ej: Restock semanal" />
                </div>
                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => setIsMovementOpen(false)}>
                    Cancelar
                  </Button>
                  <Button onClick={() => setIsMovementOpen(false)}>
                    Registrar
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Estadísticas generales */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Productos Totales</CardTitle>
            <Package className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{inventoryItems.length}</div>
            <div className="text-xs text-gray-600">
              En {categories.length} categorías
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Alertas Críticas</CardTitle>
            <AlertTriangle className="h-4 w-4 text-red-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{getCriticalItems()}</div>
            <div className="text-xs text-gray-600">
              {getLowStockItems()} en stock bajo
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Valor Total</CardTitle>
            <DollarSign className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${getTotalValue().toFixed(2)}</div>
            <div className="text-xs text-gray-600">
              Inventario actual
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Por Vencer</CardTitle>
            <Clock className="h-4 w-4 text-orange-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">{getExpiringItems()}</div>
            <div className="text-xs text-gray-600">
              Próximos 3 días
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="inventory" className="space-y-6">
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="inventory">Inventario</TabsTrigger>
          <TabsTrigger value="movements">Movimientos</TabsTrigger>
        </TabsList>

        <TabsContent value="inventory" className="space-y-6">
          {/* Filtros de búsqueda */}
          <Card>
            <CardContent className="p-4">
              <div className="flex flex-col lg:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      placeholder="Buscar productos..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <div className="flex space-x-2">
                  <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="Categoría" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="todas">Todas</SelectItem>
                      {categories.map(category => (
                        <SelectItem key={category} value={category}>{category}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  
                  <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="Estado" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="todos">Todos</SelectItem>
                      <SelectItem value="critical">Crítico</SelectItem>
                      <SelectItem value="low">Stock Bajo</SelectItem>
                      <SelectItem value="normal">Normal</SelectItem>
                      <SelectItem value="overstock">Sobrestock</SelectItem>
                    </SelectContent>
                  </Select>
                  
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    Exportar
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Tabla de inventario */}
          <Card>
            <CardHeader>
              <CardTitle>Productos en Inventario</CardTitle>
              <CardDescription>
                Lista completa de productos con estado actual
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Producto</TableHead>
                    <TableHead>Categoría</TableHead>
                    <TableHead>Stock Actual</TableHead>
                    <TableHead>Stock Mín/Máx</TableHead>
                    <TableHead>Costo Unitario</TableHead>
                    <TableHead>Valor Total</TableHead>
                    <TableHead>Estado</TableHead>
                    <TableHead>Vencimiento</TableHead>
                    <TableHead>Acciones</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredItems.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{item.name}</p>
                          <p className="text-sm text-gray-600">{item.supplier}</p>
                        </div>
                      </TableCell>
                      <TableCell>{item.category}</TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <span className="font-medium">{item.currentStock}</span>
                          <span className="text-gray-500">{item.unit}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="text-sm">
                          <span className="text-red-600">{item.minStock}</span>
                          <span className="text-gray-400 mx-1">/</span>
                          <span className="text-green-600">{item.maxStock}</span>
                          <span className="text-gray-500 ml-1">{item.unit}</span>
                        </div>
                      </TableCell>
                      <TableCell>${item.costPerUnit.toFixed(2)}</TableCell>
                      <TableCell className="font-medium">
                        ${(item.currentStock * item.costPerUnit).toFixed(2)}
                      </TableCell>
                      <TableCell>
                        <Badge className={statusColors[item.status]}>
                          {statusLabels[item.status]}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        {item.expiryDate ? (
                          <span className={`text-sm ${
                            new Date(item.expiryDate) <= new Date(Date.now() + 3 * 24 * 60 * 60 * 1000) 
                              ? 'text-red-600 font-medium' 
                              : 'text-gray-600'
                          }`}>
                            {new Date(item.expiryDate).toLocaleDateString('es-ES')}
                          </span>
                        ) : (
                          <span className="text-gray-400">N/A</span>
                        )}
                      </TableCell>
                      <TableCell>
                        <div className="flex space-x-1">
                          <Button variant="ghost" size="sm">
                            <Edit className="h-4 w-4" />
                          </Button>
                          <Button variant="ghost" size="sm">
                            <Trash2 className="h-4 w-4 text-red-600" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="movements" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Movimientos Recientes</CardTitle>
              <CardDescription>
                Historial de entradas, salidas y ajustes de inventario
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Fecha</TableHead>
                    <TableHead>Producto</TableHead>
                    <TableHead>Tipo</TableHead>
                    <TableHead>Cantidad</TableHead>
                    <TableHead>Motivo</TableHead>
                    <TableHead>Usuario</TableHead>
                    <TableHead>Costo</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentMovements.map((movement) => (
                    <TableRow key={movement.id}>
                      <TableCell>
                        <div className="text-sm">
                          {new Date(movement.date).toLocaleDateString('es-ES')}
                          <br />
                          <span className="text-gray-500">
                            {new Date(movement.date).toLocaleTimeString('es-ES', { 
                              hour: '2-digit', 
                              minute: '2-digit' 
                            })}
                          </span>
                        </div>
                      </TableCell>
                      <TableCell className="font-medium">{movement.itemName}</TableCell>
                      <TableCell>
                        <Badge className={movementTypeColors[movement.type]}>
                          {movement.type === "entrada" ? (
                            <><TrendingUp className="h-3 w-3 mr-1" /> Entrada</>
                          ) : movement.type === "salida" ? (
                            <><TrendingDown className="h-3 w-3 mr-1" /> Salida</>
                          ) : (
                            <><BarChart3 className="h-3 w-3 mr-1" /> Ajuste</>
                          )}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <span className={`font-medium ${
                          movement.type === "entrada" ? "text-green-600" : 
                          movement.type === "salida" ? "text-red-600" : "text-blue-600"
                        }`}>
                          {movement.type === "entrada" ? "+" : movement.type === "salida" ? "-" : ""}
                          {movement.quantity}
                        </span>
                      </TableCell>
                      <TableCell>{movement.reason}</TableCell>
                      <TableCell>{movement.user}</TableCell>
                      <TableCell>
                        {movement.cost ? `$${movement.cost.toFixed(2)}` : "-"}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}