import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  PieChart, 
  Pie, 
  Cell,
  Area,
  AreaChart
} from "recharts";
import { 
  DollarSign, 
  TrendingUp, 
  Users,
  Clock,
  Calendar,
  Download,
  Filter,
  BarChart3,
  PieChart as PieChartIcon,
  Target,
  Award,
  AlertTriangle,
  CheckCircle,
  Utensils,
  Star
} from "lucide-react";

// Datos de ventas diarias
const dailySalesData = [
  { date: "Nov 10", ventas: 1200, pedidos: 45, promedio: 26.67 },
  { date: "Nov 11", ventas: 1580, pedidos: 52, promedio: 30.38 },
  { date: "Nov 12", ventas: 890, pedidos: 31, promedio: 28.71 },
  { date: "Nov 13", ventas: 2100, pedidos: 67, promedio: 31.34 },
  { date: "Nov 14", ventas: 1890, pedidos: 58, promedio: 32.59 },
  { date: "Nov 15", ventas: 2450, pedidos: 78, promedio: 31.41 },
  { date: "Nov 16", ventas: 2200, pedidos: 71, promedio: 30.99 }
];

// Datos de ventas por hora
const hourlySalesData = [
  { hora: "11:00", ventas: 150, pedidos: 5 },
  { hora: "12:00", ventas: 320, pedidos: 12 },
  { hora: "13:00", ventas: 450, pedidos: 18 },
  { hora: "14:00", ventas: 380, pedidos: 15 },
  { hora: "15:00", ventas: 200, pedidos: 8 },
  { hora: "16:00", ventas: 180, pedidos: 7 },
  { hora: "17:00", ventas: 220, pedidos: 9 },
  { hora: "18:00", ventas: 390, pedidos: 16 },
  { hora: "19:00", ventas: 520, pedidos: 22 },
  { hora: "20:00", ventas: 480, pedidos: 19 },
  { hora: "21:00", ventas: 350, pedidos: 14 },
  { hora: "22:00", ventas: 180, pedidos: 7 }
];

// Productos más vendidos
const topProductsData = [
  { name: "Hamburguesa Gourmet", cantidad: 156, ingresos: 2964.44, color: "#DC3545" },
  { name: "Pizza Quattro Stagioni", cantidad: 134, ingresos: 3015.00, color: "#28A745" },
  { name: "Risotto de Hongos", cantidad: 98, ingresos: 1940.40, color: "#FFC107" },
  { name: "Tacos de Pescado", cantidad: 87, ingresos: 1435.50, color: "#17A2B8" },
  { name: "Ensalada Mediterránea", cantidad: 76, ingresos: 1139.24, color: "#6F42C1" }
];

// Métodos de pago
const paymentMethodsData = [
  { name: "Tarjeta", value: 45, color: "#DC3545" },
  { name: "Efectivo", value: 30, color: "#28A745" },
  { name: "Transferencia", value: 20, color: "#FFC107" },
  { name: "Mixto", value: 5, color: "#17A2B8" }
];

// Satisfacción del cliente
const customerSatisfactionData = [
  { categoria: "Calidad de Comida", puntuacion: 4.8, maximo: 5 },
  { categoria: "Servicio al Cliente", puntuacion: 4.6, maximo: 5 },
  { categoria: "Tiempo de Entrega", puntuacion: 4.2, maximo: 5 },
  { categoria: "Ambiente", puntuacion: 4.7, maximo: 5 },
  { categoria: "Relación Precio-Calidad", puntuacion: 4.4, maximo: 5 }
];

// Datos del personal
const staffPerformanceData = [
  { name: "Ana M.", ventas: 12500, pedidos: 89, propinas: 450, rating: 4.8 },
  { name: "Luis T.", ventas: 10200, pedidos: 76, propinas: 380, rating: 4.6 },
  { name: "María S.", ventas: 8900, pedidos: 65, propinas: 320, rating: 4.5 },
  { name: "Carlos R.", pedidos_completados: 156, tiempo_promedio: 22, rating: 4.7 },
  { name: "Diego L.", pedidos_completados: 134, tiempo_promedio: 25, rating: 4.4 }
];

export function ReportsAndAnalytics() {
  const [selectedPeriod, setSelectedPeriod] = useState("7days");
  const [selectedCategory, setSelectedCategory] = useState("ventas");

  const getTotalSales = () => {
    return dailySalesData.reduce((sum, day) => sum + day.ventas, 0);
  };

  const getTotalOrders = () => {
    return dailySalesData.reduce((sum, day) => sum + day.pedidos, 0);
  };

  const getAverageTicket = () => {
    const total = getTotalSales();
    const orders = getTotalOrders();
    return orders > 0 ? total / orders : 0;
  };

  const getBestSellingProduct = () => {
    return topProductsData[0];
  };

  const getGrowthRate = () => {
    if (dailySalesData.length < 2) return 0;
    const lastWeek = dailySalesData.slice(0, 3).reduce((sum, day) => sum + day.ventas, 0);
    const thisWeek = dailySalesData.slice(-3).reduce((sum, day) => sum + day.ventas, 0);
    return ((thisWeek - lastWeek) / lastWeek) * 100;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-3xl font-bold">Reportes y Análisis</h1>
          <p className="text-gray-600 mt-1">
            Dashboard de métricas y rendimiento del restaurante
          </p>
        </div>
        <div className="flex items-center space-x-2 mt-4 lg:mt-0">
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Período" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="today">Hoy</SelectItem>
              <SelectItem value="7days">Últimos 7 días</SelectItem>
              <SelectItem value="30days">Últimos 30 días</SelectItem>
              <SelectItem value="quarter">Este trimestre</SelectItem>
              <SelectItem value="year">Este año</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Download className="h-4 w-4 mr-2" />
            Exportar
          </Button>
          <Button variant="outline">
            <Filter className="h-4 w-4 mr-2" />
            Filtros
          </Button>
        </div>
      </div>

      {/* KPIs principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ventas Totales</CardTitle>
            <DollarSign className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${getTotalSales().toLocaleString()}</div>
            <div className="flex items-center space-x-1 text-xs text-gray-600">
              <TrendingUp className="h-3 w-3 text-green-600" />
              <span className="text-green-600">+{getGrowthRate().toFixed(1)}%</span>
              <span>vs período anterior</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pedidos Totales</CardTitle>
            <Utensils className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{getTotalOrders()}</div>
            <div className="text-xs text-gray-600">
              Promedio: {(getTotalOrders() / 7).toFixed(1)} por día
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Ticket Promedio</CardTitle>
            <Target className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${getAverageTicket().toFixed(2)}</div>
            <div className="text-xs text-gray-600">
              Meta: $35.00
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Satisfacción</CardTitle>
            <Star className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4.6/5</div>
            <div className="text-xs text-gray-600">
              Basado en 247 reseñas
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="sales" className="space-y-6">
        <TabsList className="grid w-full max-w-2xl grid-cols-4">
          <TabsTrigger value="sales">Ventas</TabsTrigger>
          <TabsTrigger value="products">Productos</TabsTrigger>
          <TabsTrigger value="customers">Clientes</TabsTrigger>
          <TabsTrigger value="staff">Personal</TabsTrigger>
        </TabsList>

        <TabsContent value="sales" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Ventas por día */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Tendencia de Ventas</CardTitle>
                <CardDescription>
                  Ventas diarias de los últimos 7 días
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <AreaChart data={dailySalesData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="date" />
                    <YAxis />
                    <Tooltip 
                      formatter={(value, name) => [
                        name === 'ventas' ? `$${value}` : value,
                        name === 'ventas' ? 'Ventas' : 'Pedidos'
                      ]}
                    />
                    <Area 
                      type="monotone" 
                      dataKey="ventas" 
                      stroke="#DC3545" 
                      fill="#DC3545" 
                      fillOpacity={0.1} 
                    />
                    <Area 
                      type="monotone" 
                      dataKey="pedidos" 
                      stroke="#28A745" 
                      fill="#28A745" 
                      fillOpacity={0.1} 
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Ventas por hora */}
            <Card>
              <CardHeader>
                <CardTitle>Ventas por Hora</CardTitle>
                <CardDescription>
                  Distribución de ventas durante el día
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={hourlySalesData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="hora" />
                    <YAxis />
                    <Tooltip formatter={(value) => [`$${value}`, 'Ventas']} />
                    <Bar dataKey="ventas" fill="#DC3545" radius={4} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Métodos de pago */}
            <Card>
              <CardHeader>
                <CardTitle>Métodos de Pago</CardTitle>
                <CardDescription>
                  Distribución de métodos de pago
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={paymentMethodsData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={100}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {paymentMethodsData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value) => [`${value}%`, 'Porcentaje']} />
                  </PieChart>
                </ResponsiveContainer>
                <div className="grid grid-cols-2 gap-2 mt-4">
                  {paymentMethodsData.map((method, index) => (
                    <div key={index} className="flex items-center space-x-2 text-sm">
                      <div 
                        className="w-3 h-3 rounded-full" 
                        style={{ backgroundColor: method.color }}
                      ></div>
                      <span>{method.name}: {method.value}%</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Métricas adicionales */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="p-6 text-center">
                <Clock className="h-8 w-8 text-blue-500 mx-auto mb-2" />
                <div className="text-2xl font-bold">18 min</div>
                <p className="text-sm text-gray-600">Tiempo promedio de preparación</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <Users className="h-8 w-8 text-green-500 mx-auto mb-2" />
                <div className="text-2xl font-bold">127</div>
                <p className="text-sm text-gray-600">Clientes únicos esta semana</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <TrendingUp className="h-8 w-8 text-purple-500 mx-auto mb-2" />
                <div className="text-2xl font-bold">23%</div>
                <p className="text-sm text-gray-600">Clientes que repiten</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="products" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Productos más vendidos */}
            <Card className="lg:col-span-2">
              <CardHeader>
                <CardTitle>Productos Más Vendidos</CardTitle>
                <CardDescription>
                  Top 5 productos por cantidad e ingresos
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Producto</TableHead>
                      <TableHead>Cantidad</TableHead>
                      <TableHead>Ingresos</TableHead>
                      <TableHead>Promedio</TableHead>
                      <TableHead>Tendencia</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {topProductsData.map((product, index) => (
                      <TableRow key={index}>
                        <TableCell>
                          <div className="flex items-center space-x-2">
                            <div 
                              className="w-3 h-3 rounded-full" 
                              style={{ backgroundColor: product.color }}
                            ></div>
                            <span className="font-medium">{product.name}</span>
                          </div>
                        </TableCell>
                        <TableCell>{product.cantidad}</TableCell>
                        <TableCell>${product.ingresos.toFixed(2)}</TableCell>
                        <TableCell>${(product.ingresos / product.cantidad).toFixed(2)}</TableCell>
                        <TableCell>
                          <Badge variant="secondary" className="bg-green-100 text-green-800">
                            <TrendingUp className="h-3 w-3 mr-1" />
                            +12%
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            {/* Gráfico de productos */}
            <Card>
              <CardHeader>
                <CardTitle>Distribución de Ventas</CardTitle>
                <CardDescription>
                  Por categoría de producto
                </CardDescription>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie
                      data={topProductsData}
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      dataKey="cantidad"
                    >
                      {topProductsData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Análisis de inventario */}
            <Card>
              <CardHeader>
                <CardTitle>Estado del Inventario</CardTitle>
                <CardDescription>
                  Productos críticos y alertas
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-red-50 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <AlertTriangle className="h-4 w-4 text-red-600" />
                    <span className="text-sm font-medium">Stock crítico</span>
                  </div>
                  <Badge variant="destructive">3 productos</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-yellow-50 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4 text-yellow-600" />
                    <span className="text-sm font-medium">Por vencer</span>
                  </div>
                  <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">2 productos</Badge>
                </div>
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4 text-green-600" />
                    <span className="text-sm font-medium">Stock normal</span>
                  </div>
                  <Badge variant="secondary" className="bg-green-100 text-green-800">45 productos</Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="customers" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Satisfacción del cliente */}
            <Card>
              <CardHeader>
                <CardTitle>Satisfacción del Cliente</CardTitle>
                <CardDescription>
                  Puntuación promedio por categoría
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {customerSatisfactionData.map((item, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>{item.categoria}</span>
                        <span className="font-medium">{item.puntuacion}/5</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full" 
                          style={{ width: `${(item.puntuacion / item.maximo) * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Métricas de clientes */}
            <Card>
              <CardHeader>
                <CardTitle>Métricas de Clientes</CardTitle>
                <CardDescription>
                  Análisis de comportamiento
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">4.6</div>
                  <p className="text-sm text-gray-600">Puntuación general</p>
                  <div className="flex justify-center mt-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star 
                        key={star} 
                        className={`h-4 w-4 ${star <= 4.6 ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
                      />
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold">127</div>
                    <p className="text-sm text-gray-600">Clientes únicos</p>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">23%</div>
                    <p className="text-sm text-gray-600">Tasa de retorno</p>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">$32.50</div>
                    <p className="text-sm text-gray-600">Gasto promedio</p>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">247</div>
                    <p className="text-sm text-gray-600">Reseñas totales</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Análisis demográfico */}
          <Card>
            <CardHeader>
              <CardTitle>Análisis Demográfico</CardTitle>
              <CardDescription>
                Distribución de clientes por características
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <h4 className="font-medium mb-3">Por Edad</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>18-25</span>
                      <span>25%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>26-35</span>
                      <span>35%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>36-50</span>
                      <span>30%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>50+</span>
                      <span>10%</span>
                    </div>
                  </div>
                </div>
                
                <div>
                  <h4 className="font-medium mb-3">Frecuencia de Visita</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Primera vez</span>
                      <span>45%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Ocasional</span>
                      <span>32%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Regular</span>
                      <span>18%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Frecuente</span>
                      <span>5%</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-medium mb-3">Horario Preferido</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Almuerzo</span>
                      <span>40%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Cena</span>
                      <span>45%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Fin de semana</span>
                      <span>15%</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="staff" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Rendimiento del Personal</CardTitle>
              <CardDescription>
                Métricas de desempeño por empleado
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Empleado</TableHead>
                    <TableHead>Ventas</TableHead>
                    <TableHead>Pedidos</TableHead>
                    <TableHead>Propinas</TableHead>
                    <TableHead>Calificación</TableHead>
                    <TableHead>Estado</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {staffPerformanceData.map((staff, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{staff.name}</TableCell>
                      <TableCell>
                        {staff.ventas ? `$${staff.ventas.toLocaleString()}` : '-'}
                      </TableCell>
                      <TableCell>
                        {staff.pedidos || staff.pedidos_completados || '-'}
                      </TableCell>
                      <TableCell>
                        {staff.propinas ? `$${staff.propinas}` : 
                         staff.tiempo_promedio ? `${staff.tiempo_promedio} min` : '-'}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-1">
                          <Star className="h-3 w-3 text-yellow-400 fill-current" />
                          <span>{staff.rating}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="secondary" className="bg-green-100 text-green-800">
                          <CheckCircle className="h-3 w-3 mr-1" />
                          Activo
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Métricas de eficiencia */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="p-6 text-center">
                <Award className="h-8 w-8 text-yellow-500 mx-auto mb-2" />
                <div className="text-2xl font-bold">Ana M.</div>
                <p className="text-sm text-gray-600">Empleado del mes</p>
                <Badge variant="secondary" className="mt-2 bg-yellow-100 text-yellow-800">
                  $12,500 en ventas
                </Badge>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <Clock className="h-8 w-8 text-blue-500 mx-auto mb-2" />
                <div className="text-2xl font-bold">18 min</div>
                <p className="text-sm text-gray-600">Tiempo promedio cocina</p>
                <p className="text-xs text-green-600 mt-1">2 min menos que la meta</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <TrendingUp className="h-8 w-8 text-green-500 mx-auto mb-2" />
                <div className="text-2xl font-bold">94%</div>
                <p className="text-sm text-gray-600">Eficiencia del equipo</p>
                <p className="text-xs text-green-600 mt-1">+3% vs mes anterior</p>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}