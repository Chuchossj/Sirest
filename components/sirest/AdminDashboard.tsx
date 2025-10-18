import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { 
  TrendingUp, 
  Users, 
  DollarSign, 
  Package, 
  Clock, 
  ChefHat,
  AlertTriangle,
  BarChart3,
  Calendar,
  Star,
  Activity,
  Target,
  TrendingDown,
  CheckCircle,
  Building2
} from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from "recharts";

const salesData = [
  { name: "Lun", ventas: 2400, pedidos: 24, meta: 2200 },
  { name: "Mar", ventas: 1398, pedidos: 18, meta: 2200 },
  { name: "Mié", ventas: 9800, pedidos: 45, meta: 2200 },
  { name: "Jue", ventas: 3908, pedidos: 32, meta: 2200 },
  { name: "Vie", ventas: 4800, pedidos: 38, meta: 2200 },
  { name: "Sáb", ventas: 12800, pedidos: 67, meta: 2200 },
  { name: "Dom", ventas: 14900, pedidos: 72, meta: 2200 }
];

const topProducts = [
  { name: "Hamburguesa Premium", color: "#0B2240", value: 35 },
  { name: "Pizza Margherita", color: "#5B2C90", value: 25 },
  { name: "Pasta Carbonara", color: "#F28C1B", value: 20 },
  { name: "Ensalada César", color: "#FFD23F", value: 12 },
  { name: "Otros", color: "#6C757D", value: 8 }
];

const performanceData = [
  { categoria: "Ventas", actual: 87, meta: 100, color: "#0B2240" },
  { categoria: "Satisfacción", actual: 92, meta: 90, color: "#5B2C90" },
  { categoria: "Eficiencia", actual: 78, meta: 85, color: "#F28C1B" },
  { categoria: "Calidad", actual: 95, meta: 90, color: "#FFD23F" }
];

export function AdminDashboard() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-900 to-purple-900 bg-clip-text text-transparent">
            Panel de Administración
          </h1>
          <p className="text-gray-600 mt-2 text-lg">
            Dashboard ejecutivo - {new Date().toLocaleDateString('es-ES', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </p>
        </div>
        <div className="flex items-center space-x-3 mt-4 lg:mt-0">
          <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200 px-3 py-1">
            <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
            Restaurante Operativo
          </Badge>
          <Button variant="outline" className="border-blue-200 text-blue-700 hover:bg-blue-50">
            <Calendar className="h-4 w-4 mr-2" />
            Configurar Horarios
          </Button>
        </div>
      </div>

      {/* KPIs principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-900 to-blue-800 text-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium opacity-90">Ventas Hoy</CardTitle>
            <DollarSign className="h-5 w-5 opacity-90" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">$47,250</div>
            <div className="flex items-center space-x-1 text-xs opacity-90 mt-1">
              <TrendingUp className="h-3 w-3" />
              <span>+12% vs ayer</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-gradient-to-br from-purple-900 to-purple-800 text-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium opacity-90">Pedidos Activos</CardTitle>
            <Clock className="h-5 w-5 opacity-90" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">23</div>
            <div className="text-xs opacity-90 mt-1">
              Tiempo promedio: <span className="font-medium">18 min</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-gradient-to-br from-orange-600 to-orange-500 text-white">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium opacity-90">Ocupación Mesas</CardTitle>
            <Users className="h-5 w-5 opacity-90" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">18/25</div>
            <div className="text-xs opacity-90 mt-1">
              <span className="font-medium">72% ocupación</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg bg-gradient-to-br from-yellow-500 to-yellow-400 text-blue-900">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Stock Cr��tico</CardTitle>
            <AlertTriangle className="h-5 w-5" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">8</div>
            <div className="text-xs mt-1">
              <span className="font-medium">Requiere atención</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Gráficos principales */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Ventas semanales */}
        <Card className="lg:col-span-2 border-0 shadow-lg">
          <CardHeader className="border-b border-gray-100">
            <CardTitle className="text-xl text-blue-900">Análisis de Ventas Semanal</CardTitle>
            <CardDescription>
              Ingresos y pedidos por día vs. meta establecida
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip 
                  formatter={(value, name) => [
                    name === 'ventas' ? `$${value}` : value,
                    name === 'ventas' ? 'Ventas' : 'Pedidos'
                  ]}
                  contentStyle={{
                    backgroundColor: 'white',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'
                  }}
                />
                <Bar dataKey="ventas" fill="#0B2240" radius={[4, 4, 0, 0]} />
                <Bar dataKey="meta" fill="#FFD23F" radius={[4, 4, 0, 0]} opacity={0.6} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Productos populares */}
        <Card className="border-0 shadow-lg">
          <CardHeader className="border-b border-gray-100">
            <CardTitle className="text-xl text-blue-900">Productos Más Vendidos</CardTitle>
            <CardDescription>
              Distribución de ventas hoy
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie
                  data={topProducts}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {topProducts.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => [`${value}%`, 'Participación']} />
              </PieChart>
            </ResponsiveContainer>
            <div className="space-y-2 mt-4">
              {topProducts.map((product, index) => (
                <div key={index} className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-3">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: product.color }}
                    ></div>
                    <span className="truncate font-medium">{product.name}</span>
                  </div>
                  <span className="font-bold text-blue-900">{product.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Métricas de rendimiento */}
      <Card className="border-0 shadow-lg">
        <CardHeader className="border-b border-gray-100">
          <CardTitle className="text-xl text-blue-900">Indicadores de Rendimiento</CardTitle>
          <CardDescription>
            Métricas clave vs. objetivos establecidos
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {performanceData.map((metric, index) => (
              <div key={index} className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-blue-900">{metric.categoria}</span>
                  <Badge variant={metric.actual >= metric.meta ? "default" : "secondary"} 
                         className={metric.actual >= metric.meta ? "bg-green-100 text-green-800" : "bg-yellow-100 text-yellow-800"}>
                    {metric.actual >= metric.meta ? (
                      <TrendingUp className="h-3 w-3 mr-1" />
                    ) : (
                      <TrendingDown className="h-3 w-3 mr-1" />
                    )}
                    {metric.actual}%
                  </Badge>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm text-gray-600">
                    <span>Actual</span>
                    <span>Meta: {metric.meta}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="h-2 rounded-full transition-all duration-500"
                      style={{ 
                        width: `${Math.min(metric.actual, 100)}%`,
                        backgroundColor: metric.color
                      }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Alertas y acciones rápidas */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Alertas del sistema */}
        <Card className="border-0 shadow-lg">
          <CardHeader className="border-b border-gray-100">
            <CardTitle className="flex items-center space-x-2 text-xl text-blue-900">
              <AlertTriangle className="h-5 w-5 text-orange-500" />
              <span>Alertas del Sistema</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6 space-y-4">
            <div className="flex items-start justify-between p-4 bg-red-50 rounded-xl border border-red-200">
              <div className="flex-1">
                <p className="font-medium text-red-800">Stock crítico detectado</p>
                <p className="text-sm text-red-600 mt-1">8 productos requieren reposición inmediata</p>
                <p className="text-xs text-red-500 mt-1">Última actualización: hace 5 minutos</p>
              </div>
              <Button size="sm" className="bg-red-600 hover:bg-red-700 text-white">
                Revisar
              </Button>
            </div>
            
            <div className="flex items-start justify-between p-4 bg-yellow-50 rounded-xl border border-yellow-200">
              <div className="flex-1">
                <p className="font-medium text-yellow-800">Mesa 12 - Tiempo de espera elevado</p>
                <p className="text-sm text-yellow-600 mt-1">Pedido pendiente por 35 minutos</p>
                <p className="text-xs text-yellow-500 mt-1">Mesero: Ana González</p>
              </div>
              <Button size="sm" variant="outline" className="border-yellow-300 text-yellow-700 hover:bg-yellow-100">
                Verificar
              </Button>
            </div>

            <div className="flex items-start justify-between p-4 bg-blue-50 rounded-xl border border-blue-200">
              <div className="flex-1">
                <p className="font-medium text-blue-800">Nuevo empleado pendiente</p>
                <p className="text-sm text-blue-600 mt-1">Configurar accesos para María González</p>
                <p className="text-xs text-blue-500 mt-1">Tipo: Mesero • Fecha ingreso: Hoy</p>
              </div>
              <Button size="sm" variant="outline" className="border-blue-300 text-blue-700 hover:bg-blue-100">
                Configurar
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Estado del personal */}
        <Card className="border-0 shadow-lg">
          <CardHeader className="border-b border-gray-100">
            <CardTitle className="flex items-center space-x-2 text-xl text-blue-900">
              <Users className="h-5 w-5 text-purple-600" />
              <span>Estado del Personal</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-6 space-y-4">
            <div className="flex items-center justify-between p-4 bg-green-50 rounded-xl border border-green-200">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center">
                  <ChefHat className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="font-medium text-green-800">Carlos Rodríguez</p>
                  <p className="text-sm text-green-600">Chef Principal • Turno Activo</p>
                  <p className="text-xs text-green-500">15 pedidos completados hoy</p>
                </div>
              </div>
              <Badge className="bg-green-100 text-green-800 border-green-300">
                <Activity className="h-3 w-3 mr-1" />
                Activo
              </Badge>
            </div>

            <div className="flex items-center justify-between p-4 bg-purple-50 rounded-xl border border-purple-200">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center">
                  <Users className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="font-medium text-purple-800">Ana Martínez</p>
                  <p className="text-sm text-purple-600">Mesera Senior • Zona A</p>
                  <p className="text-xs text-purple-500">6 mesas asignadas</p>
                </div>
              </div>
              <Badge className="bg-purple-100 text-purple-800 border-purple-300">
                <Activity className="h-3 w-3 mr-1" />
                Activo
              </Badge>
            </div>

            <div className="flex items-center justify-between p-4 bg-orange-50 rounded-xl border border-orange-200">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center">
                  <DollarSign className="h-5 w-5 text-white" />
                </div>
                <div>
                  <p className="font-medium text-orange-800">Luis Pérez</p>
                  <p className="text-sm text-orange-600">Cajero • Caja 1</p>
                  <p className="text-xs text-orange-500">$12,450 procesados</p>
                </div>
              </div>
              <Badge className="bg-yellow-100 text-yellow-800 border-yellow-300">
                <Clock className="h-3 w-3 mr-1" />
                Descanso
              </Badge>
            </div>

            <Button variant="outline" className="w-full mt-4 border-blue-200 text-blue-700 hover:bg-blue-50">
              <BarChart3 className="h-4 w-4 mr-2" />
              Ver Todos los Empleados
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Acciones rápidas */}
      <Card className="border-0 shadow-lg">
        <CardHeader className="border-b border-gray-100">
          <CardTitle className="text-xl text-blue-900">Acciones Rápidas</CardTitle>
          <CardDescription>
            Funciones frecuentemente utilizadas por administradores
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button variant="outline" className="h-24 flex-col space-y-2 border-blue-200 text-blue-700 hover:bg-blue-50">
              <Package className="h-8 w-8" />
              <span className="text-sm font-medium">Gestionar Inventario</span>
            </Button>
            <Button variant="outline" className="h-24 flex-col space-y-2 border-purple-200 text-purple-700 hover:bg-purple-50">
              <Users className="h-8 w-8" />
              <span className="text-sm font-medium">Gestionar Personal</span>
            </Button>
            <Button variant="outline" className="h-24 flex-col space-y-2 border-orange-200 text-orange-700 hover:bg-orange-50">
              <BarChart3 className="h-8 w-8" />
              <span className="text-sm font-medium">Reportes Avanzados</span>
            </Button>
            <Button variant="outline" className="h-24 flex-col space-y-2 border-yellow-200 text-yellow-700 hover:bg-yellow-50">
              <Star className="h-8 w-8" />
              <span className="text-sm font-medium">Configurar Menú</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Estado del sistema */}
      <Card className="border-0 shadow-lg">
        <CardHeader className="border-b border-gray-100">
          <CardTitle className="text-xl text-blue-900">Estado del Sistema</CardTitle>
          <CardDescription>
            Monitoreo en tiempo real de SIREST
          </CardDescription>
        </CardHeader>
        <CardContent className="pt-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="flex items-center space-x-3 p-4 bg-green-50 rounded-lg">
              <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
              <div>
                <p className="font-medium text-green-800">Sistema Operativo</p>
                <p className="text-sm text-green-600">Todos los módulos funcionando</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3 p-4 bg-blue-50 rounded-lg">
              <CheckCircle className="h-5 w-5 text-blue-600" />
              <div>
                <p className="font-medium text-blue-800">Base de Datos</p>
                <p className="text-sm text-blue-600">Conexión estable</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3 p-4 bg-purple-50 rounded-lg">
              <Activity className="h-5 w-5 text-purple-600" />
              <div>
                <p className="font-medium text-purple-800">API REST</p>
                <p className="text-sm text-purple-600">Respuesta: 45ms</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3 p-4 bg-orange-50 rounded-lg">
              <Building2 className="h-5 w-5 text-orange-600" />
              <div>
                <p className="font-medium text-orange-800">Globatech S.A.S</p>
                <p className="text-sm text-orange-600">Licencia activa</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Footer */}
      <div className="text-center py-6">
        <Badge variant="outline" className="bg-white/80 border-gray-300">
          <Building2 className="h-3 w-3 mr-2" />
          SIREST • Powered by Globatech S.A.S
        </Badge>
      </div>
    </div>
  );
}